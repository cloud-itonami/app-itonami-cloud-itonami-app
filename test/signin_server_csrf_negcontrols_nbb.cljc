;; ca-neg-02 (AWAI-4168): CSRF controls of the passkey and sign-out routes.
;;
;; Run by `.github/workflows/ci.yml` (`signin-server-tests`), or locally:
;;     node <kbb engine>/cli.js --config /dev/null --classpath <as in ci.yml> test/signin_server_csrf_negcontrols_nbb.cljc
;;
;;   0  all checks passed     1  a check failed
;;
;; Real loopback HTTP against `signin-server/handle-request` on a scratch app
;; dir. A finish that passes the gate meets an unknown transaction and answers
;; 400, so 403 (the gate) and 400 (past the gate) tell the cases apart.
(ns signin-server-csrf-negcontrols-nbb
  #?(:cljs
     (:require ["node:crypto" :as crypto]
               ["node:fs" :as fs]
               ["node:http" :as http]
               ["node:os" :as os]
               ["node:path" :as path]
               [kotoba.lang.edn :as edn])))

#?(:cljs
   (do
(def dir (fs/mkdtempSync (path/join (os/tmpdir) "signin-csrf-")))
(fs/mkdirSync (path/join dir "data") #js {:recursive true})
(def far "2099-01-01T00:00:00.000Z")
(defn- sha256-hex [s] (.. crypto (createHash "sha256") (update s) (digest "hex")))
(defn- session [id token csrf]
  (cond-> {:id id :user-id "u1" :membership-id "m1" :organization-id "o1"
           :token-digest (sha256-hex token) :created-at "2026-01-01T00:00:00.000Z" :expires-at far}
    csrf (assoc :csrf csrf)))

(fs/writeFileSync
 (path/join dir "data" "state.edn")
 (pr-str
  {:identity
   {:users {"u1" {:id "u1" :account-id "owner@example.test" :display-name "Owner"
                  :default-membership-id "m1" :passkey-enrolled? true}}
    :memberships {"m1" {:id "m1" :user-id "u1" :organization-id "o1" :role :owner}}
    :login-identities {} :passkeys {} :webauthn-transactions {} :central-auth-transactions {} :handoffs {}
    :sessions {"s1" (session "s1" "test-token-1" "test-csrf-1")
               "s2" (session "s2" "test-token-2" "test-csrf-2")
               "s3" (session "s3" "test-token-3" nil)}}}))

(aset js/process.env "CLOUD_ITONAMI_APP_DIR" dir)
(aset js/process.env "CLOUD_ITONAMI_SIGNIN_NO_LISTEN" "1")
(aset js/process.env "CLOUD_ITONAMI_PORT" "0")
;; the file declares (ns signin-server)
(require 'cloud.itonami.app.signin-server)

(def total (atom 0))
(def failed (atom 0))
(defn- check! [label ok?]
  (swap! total inc)
  (println (if ok? "PASS" "FAIL") label)
  (when-not ok? (swap! failed inc)))

(defn- post
  "POST with raw headers, so that a header can be sent twice."
  [port p headers]
  (js/Promise.
   (fn [resolve reject]
     (let [req (.request http
                         (clj->js {:host "127.0.0.1" :port port :path p :method "POST"
                                   :headers (merge {"content-type" "application/json"} headers)})
                         (fn [res]
                           (let [acc (atom "")]
                             (.on res "data" (fn [c] (swap! acc str c)))
                             (.on res "end" (fn []
                                              (resolve {:status (.-statusCode res)
                                                        :set-cookie (aget (.-headers res) "set-cookie")
                                                        :type (try (get-in (js->clj (js/JSON.parse @acc)) ["error" "type"])
                                                                   (catch :default _ :unreadable))}))))))]
       (.setTimeout req 5000 (fn [] (.destroy req (js/Error. (str "no answer from " p)))))
       (.on req "error" reject)
       (.end req "{\"transaction-id\":\"unknown\",\"credential\":{}}")))))

(defn- cookie [token] {"cookie" (str "cloud_itonami_identity=" token)})
(def csrf "x-cloud-itonami-csrf")
(def finish "/api/passkeys/authenticate/finish")

(def refused-headers
  [["missing" (cookie "test-token-1")]
   ["empty" (merge (cookie "test-token-1") {csrf ""})]
   ["wrong" (merge (cookie "test-token-1") {csrf "test-csrf-x"})]
   ["of another session" (merge (cookie "test-token-1") {csrf "test-csrf-2"})]
   ["sent twice" (merge (cookie "test-token-1") {csrf ["test-csrf-1" "test-csrf-1"]})]
   ["missing, session without a token" (cookie "test-token-3")]])

;; [label path headers expected-status expected-type]
(def cases
  (concat
   (for [p [finish "/api/passkeys/register/start" "/api/passkeys/register/finish" "/api/auth/signout"]
         [label headers] refused-headers]
     [(str p ": CSRF header " label) p headers 403 "invalid-csrf"])
   (for [p ["/api/passkeys/register/start" "/api/passkeys/register/finish" "/api/auth/signout"]]
     [(str p ": no session") p {} 401 nil])
   [["finish: another site, no session" finish {"origin" "https://evil.example"} 403 nil]
    ["finish: another site, with cookie and token" finish
     (merge (cookie "test-token-1") {csrf "test-csrf-1" "origin" "https://evil.example"}) 403 nil]
    ["finish: right token goes on to the transaction check" finish
     (merge (cookie "test-token-1") {csrf "test-csrf-1"}) 400 nil]
    ["finish: signing in without a session needs no token" finish {} 400 nil]
    ["finish: a bearer session needs no token" finish {"authorization" "Bearer test-token-1"} 400 nil]
    ["signout: right token" "/api/auth/signout" (merge (cookie "test-token-1") {csrf "test-csrf-1"}) 200 nil]]))

(def server (.createServer http signin-server/handle-request))
(defn- revoked? []
  (get-in (edn/read-string (fs/readFileSync (path/join dir "data" "state.edn") "utf8"))
          [:identity :sessions "s1" :revoked?]))

(.listen
 server 0 "127.0.0.1"
 (fn []
   (let [port (.-port (.address server))]
     (-> (reduce (fn [chain [label p headers status type]]
                   (.then chain
                          (fn [_]
                            (-> (post port p headers)
                                (.then (fn [r]
                                         (when-not (= status 200)
                                           (check! (str label ": session untouched") (not (revoked?))))
                                         (check! (str label " -> " status)
                                                 (and (= status (:status r)) (= type (:type r))
                                                      (or (= status 200) (nil? (:set-cookie r)))))))
                                (.catch (fn [e] (check! (str label ": " (.-message e)) false)))))))
                 (js/Promise.resolve nil) cases)
         (.then (fn [_] (check! "signout: the session is revoked" (true? (revoked?)))))
         (.finally (fn []
                     (.close server)
                     (fs/rmSync dir #js {:recursive true :force true})
                     (println (str "CHECKS " @total " FAILED " @failed))
                     (js/process.exit (if (zero? @failed) 0 1))))))))
   ))
