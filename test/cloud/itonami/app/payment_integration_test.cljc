(ns cloud.itonami.app.payment-integration-test
  "One payment through all three modules: the agent tools, the settlement
  adapter and the settlement actor (AWAI-4168, b23-neg-28).

  Only two things are replaced. The HTTP call hands its JSON to the actor in
  this process, and the approval is written by the test, because an agent
  cannot make a Passkey assertion. The payment rail is the account's currency;
  the limit is what the account holds."
  (:require [kotoba.json :as json]
            [kotoba.lang.error :as kerror]
            [kotoba.test :refer [deftest is testing]]
            [cloud.itonami.app.funding :as funding]
            [cloud.itonami.app.http-client :as http]
            [cloud.itonami.app.payment-settlement-actor :as actor]
            [cloud.itonami.app.payment-tools :as tools]
            [cloud.itonami.app.store :as store]))

(def config {:authorities {:payment {:enabled? true
                                     :endpoint "http://127.0.0.1:1340"}}})
(def session {:user-id "user-1" :organization-id "org-1"})
(def asked (atom 0))

(defn- to-actor [request]
  (swap! asked inc)
  {:status 200
   :body (json/write-str (actor/commit! (:proposal (json/read-str (:body request)
                                                                  :key-fn keyword))))})

(defn- with-account
  "Run `f` with the id of a JPY account that holds `amount-minor`."
  [amount-minor f]
  (store/transact! #(assoc % :authority {:proposals {}}
                           :funding {:accounts {} :balances {}}))
  (reset! actor/state (actor/initial-state))
  (reset! asked 0)
  (let [{:keys [id]} (funding/link-account!
                      session {:institution "PayPay銀行" :account-type :current
                               :holder "JK株式会社" :number "1234567" :currency "JPY"})]
    (funding/record-balance! session id {:amount-minor amount-minor :currency "JPY"
                                         :as-of (store/now) :source :owner-attested})
    (with-redefs [http/request to-actor] (f id))))

(defn- review [account-id overrides]
  (tools/call-tool config session "payment_review"
                   (merge {:funding-account-id account-id :amount-minor 38500
                           :currency "JPY" :reference "INV-1"
                           :payee {"name" "税理士法人TOTAL" "number" "7654321"}}
                          overrides)))
(defn- approve! [{:keys [id]}]
  (store/transact! update-in [:authority :proposals id] merge
                   {:status :approved :approved-at (store/now)
                    :passkey-credential-id "cred-1"}))
(defn- commit [{:keys [id]}]
  (tools/call-tool config session "payment_commit" {:proposal-id id}))
(defn- refusal [f]
  (try (f) nil (catch kerror/ExceptionInfo e (:type (ex-data e)))))
(defn- nothing-recorded? []
  (and (empty? (get-in (store/snapshot) [:authority :proposals]))
       (empty? (:records @actor/state)) (zero? @asked)))

(deftest a-payment-on-another-rail-stops-before-a-human-is-asked
  (with-account 100000
    (fn [account]
      (doseq [currency ["USD" "EUR" "XXX"]]
        (is (= :payment/currency-mismatch
               (refusal #(review account {:currency currency})))))
      (is (nothing-recorded?)))))

(deftest a-payment-over-the-limit-stops-before-a-human-is-asked
  (with-account 38499
    (fn [account]
      (is (= :payment/insufficient-funds (refusal #(review account {}))))
      (testing "and the caller cannot raise the limit by naming its own balance"
        (is (= :payment/insufficient-funds
               (refusal #(review account {:balance {:amount-minor 9999999
                                                    :currency "JPY"
                                                    :as-of (store/now)}})))))
      (is (nothing-recorded?)))))

(deftest what-was-approved-is-what-is-recorded
  (with-account 38500
    (fn [account]
      (let [p (review account {})]
        (is (= :authority/proposal-not-found (refusal #(commit p)))
            "not before a human approved it")
        (is (zero? @asked))
        (approve! p)
        (is (= :committed (:status (commit p))))
        (let [record (get-in @actor/state [:records (:id p)])]
          (is (= {:amount-minor 38500 :currency "JPY" :reference "INV-1"
                  :funding-account-id account :organization-id "org-1"
                  :proposal-digest (:digest p) :money-moved? false}
                 (select-keys record [:amount-minor :currency :reference
                                      :funding-account-id :organization-id
                                      :proposal-digest :money-moved?])))
          (is (not (re-find #"7654321" (pr-str record)))))
        (testing "a committed payment cannot be sent again"
          (is (= :authority/proposal-not-found (refusal #(commit p))))
          (is (= :payment/duplicate-settlement (refusal #(review account {}))))
          (is (= 1 @asked)))))))

(deftest two-approvals-for-one-invoice-record-it-once
  (with-account 100000
    (fn [account]
      (let [a (review account {}) b (review account {:amount-minor 40000})]
        (approve! a)
        (approve! b)
        (is (= :committed (:status (commit a))))
        (let [refused (commit b)]
          (is (= :authority-refused (:status refused)))
          (is (nil? (:authority-record refused))))
        (is (= [38500] (map :amount-minor (vals (:records @actor/state)))))))))
