(ns cloud.itonami.app.authority.kinds-test
  "An approval is for one operation of one authority. It names that operation
  in full on the wire, and no other authority may use it (AWAI-4168)."
  (:require [kotoba.bytes :as kbytes]
            [kotoba.json :as json]
            [kotoba.lang.error :as kerror]
            [kotoba.test :refer [deftest is testing]]
            [cloud.itonami.app.authority :as authority]
            [cloud.itonami.app.authority.api :as api]
            [cloud.itonami.app.authority.card :as card]
            [cloud.itonami.app.authority.domain :as domain]
            [cloud.itonami.app.authority.esim :as esim]
            [cloud.itonami.app.authority.number :as number]
            [cloud.itonami.app.authority.payment :as payment]
            [cloud.itonami.app.authority.transport :as transport]
            [cloud.itonami.app.authority.voice :as voice]
            [cloud.itonami.app.http-client :as http]
            [cloud.itonami.app.passkey :as passkey]
            [cloud.itonami.app.payment-settlement-actor :as actor]
            [cloud.itonami.app.store :as store])
  (:import [com.sun.net.httpserver HttpServer]
           [java.net InetSocketAddress]))

(def ops {:card card/ops :domain domain/ops :esim esim/ops
          :number number/ops :payment payment/ops :voice voice/ops})
(def session {:user-id "user-1" :organization-id "org-1"})
(def config {:authorities
             (into {} (for [k (keys ops)]
                        [k {:enabled? true :endpoint "http://127.0.0.1:9"}]))})

(defn- wire [proposal]
  (json/read-str (json/write-str (transport/proposal-envelope proposal))
                 :key-fn keyword))
(defn- refusal [f]
  (try (f) nil (catch kerror/ExceptionInfo e (:type (ex-data e)))))

(defn- put! [kind op status]
  (let [value {:op op :funding-account-id "a" :amount-minor 1 :reference "R"}
        material (get {:card card/material :esim esim/material :number number/material
                       :payment payment/material :voice voice/material}
                      kind (constantly "domain"))
        p {:id "p" :authority kind :op op :value value :status status
           :digest (authority/digest (material value))
           :user-id "user-1" :organization-id "org-1" :approved-at (store/now)
           :passkey-credential-id "cred" :authority-reference "ref"
           :created-at (store/now)}]
    (store/transact! #(assoc % :authority {:proposals {"p" p}}
                             :funding {:accounts {"a" {:id "a" :status :active
                                                       :organization-id "org-1"}}
                                       :balances {"a" {:amount-minor 1}}}))
    p))

(deftest every-operation-has-one-full-name-on-the-wire
  (is (= (set (keys api/adapters)) (set (keys ops))) "no authority is left out here")
  (let [names (for [[kind table] ops op (keys table)]
                (let [{:keys [proposal]} (wire {:authority kind :op op :value {:op op}})]
                  (is (= (subs (str op) 1) (:op proposal) (get-in proposal [:value :op])))
                  (is (= (name kind) (:authority proposal)))
                  (:op proposal)))]
    (is (apply distinct? names))
    (is (every? #(re-find #"^[a-z]+/[a-z-]+$" %) names))))

(deftest a-value-without-an-operation-gets-none
  (is (= {:x 1} (get-in (wire {:authority :card :op :card/issue :value {:x 1}})
                        [:proposal :value]))))

(deftest an-approval-of-one-kind-is-refused-for-every-other-kind
  (let [asked (atom 0)]
    (with-redefs [http/request (fn [_] (swap! asked inc) {:status 200 :body "{}"})
                  passkey/finish-authorization!
                  (fn [& _] {:user-id "user-1" :authorization-context {}})]
      (doseq [[kind table] ops other (keys ops) :when (not= kind other)
              [status step] [[:awaiting-passkey #(api/start-approval! config session other "p" "rp" "o")]
                             [:awaiting-passkey #(api/finish-approval! config session other "p" "t" {})]
                             [:awaiting-passkey #(api/reject! config session other "p")]
                             [:approved #(api/commit! config session other "p")]
                             [:authority-pending #(api/refresh! config session other "p")]]]
        (let [p (put! kind (first (keys table)) status)]
          (is (= :authority/kind-mismatch (refusal step)) (str kind " as " other " " status))
          (is (= p (authority/proposal "p")) "and the proposal is untouched")))
      (is (zero? @asked)))))

(deftest its-own-authority-receives-it
  (doseq [kind [:card :esim :number :payment :voice] op (keys (get ops kind))]
    (let [sent (atom nil)]
      (put! kind op :approved)
      (with-redefs [http/request (fn [r]
                                   (reset! sent (:proposal (json/read-str (:body r) :key-fn keyword)))
                                   {:status 200 :body "{\"status\":\"held\"}"})]
        (is (= :authority-refused (:status (api/commit! config session kind "p"))))
        (is (= [(name kind) (subs (str op) 1)] ((juxt :authority :op) @sent)))))))

(deftest only-the-approved-content-is-handed-over
  (doseq [change [#(assoc-in % [:value :amount-minor] 2)
                  #(assoc % :op :payment/other)
                  #(assoc % :digest nil)]]
    (put! :payment :payment/settle :approved)
    (store/transact! update-in [:authority :proposals "p"] change)
    (with-redefs [http/request (fn [_] (throw (ex-info "must not be asked" {:type :asked})))]
      (is (= :authority/approval-mismatch (refusal #(api/commit! config session :payment "p"))))
      (is (= :approved (:status (authority/proposal "p")))))))

(deftest records-of-older-versions-stay-readable
  (store/transact! assoc :authority
                   {:proposals {"old" {:id "old" :authority :card :op :card/issue
                                       :value {} :status :authority-refused
                                       :user-id "user-1" :created-at "2026-08-01T00:00:00Z"
                                       :authority-refusal {:rule :op-unsupported}}}})
  (is (= ["old"] (map :id (:proposals (api/proposals config session :card)))))
  (is (= ["old"] (map :id (get-in (api/overview config session)
                                  [:authorities :card :proposals])))))

(deftest the-settlement-actor-takes-only-payments
  (let [payment-value {:amount-minor 1 :currency "JPY" :reference "R" :funding-account-id "a"
                       :payee {:name "n" :number-digest "d"}}
        ask (fn [kind op]
              (:proposal (wire {:id "p" :organization-id "o" :authority kind :op op
                                :value payment-value :digest "d" :status :approved
                                :approved-at "t" :passkey-credential-id "c"})))]
    (is (empty? (actor/proposal-issues (ask :payment :payment/settle))))
    (doseq [[kind table] (dissoc ops :payment) op (keys table)]
      (is (= [:authority-mismatch :op-mismatch]
             (map first (actor/proposal-issues (ask kind op))))))))

(deftest the-settlement-actor-knows-the-header-the-app-sends
  (let [server (HttpServer/create (InetSocketAddress. "127.0.0.1" 0) 0)
        post (fn [header token]
               (let [c (doto ^java.net.HttpURLConnection
                        (.openConnection (java.net.URL. (str "http://127.0.0.1:"
                                                             (.getPort (.getAddress server))
                                                             "/commit")))
                         (.setRequestMethod "POST")
                         (.setDoOutput true)
                         (.setRequestProperty header token))]
                 (with-open [out (.getOutputStream c)]
                   (.write out (kbytes/utf8-bytes "{\"proposal\":{}}")))
                 (.getResponseCode c)))]
    (.createContext server "/" (#'actor/handler "right"))
    (.start server)
    (try
      (is (= 200 (post "X-PAYMENT-CONSENT-TOKEN" "right")) "accepted, then held as empty")
      (is (= 200 (post "X-Cloud-Itonami-Actor-Token" "right")))
      (is (= 401 (post "X-PAYMENT-CONSENT-TOKEN" "wrong")))
      (is (= 401 (post "X-Other" "right")))
      (finally (.stop server 0)))))
