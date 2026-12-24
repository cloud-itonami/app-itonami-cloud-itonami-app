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
            [cloud.itonami.app.authority :as authority]
            [cloud.itonami.app.authority.payment :as payment]
            [cloud.itonami.app.card-statement :as card-statement]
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

(defn- all-at-once
  "Run every thunk on its own thread. The due date of the card billing is read
  between the pre-check's look at the store and its write; holding everybody
  there makes them all decide on the same untouched balance."
  [thunks]
  (let [gate (java.util.concurrent.CyclicBarrier. (count thunks))]
    (with-redefs [card-statement/billing-cycles (fn [& _]
                                                  (.await gate 2 java.util.concurrent.TimeUnit/SECONDS)
                                                  [])]
      (mapv deref (mapv #(future (or (refusal %) :passed)) thunks)))))

(deftest two-invoices-that-together-exceed-the-balance
  (testing "one after the other: the second is refused at every stage of the first"
    (with-account 60000
      (fn [account]
        (let [second! #(refusal (fn [] (review account {:reference "INV-2"})))
              p (review account {})]
          (is (= :payment/funds-reserved (second!)) "proposed")
          (approve! p)
          (is (= :payment/funds-reserved (second!)) "approved")
          (commit p)
          (is (= :payment/funds-reserved (second!)) "settled")
          (is (nil? (refusal #(review account {:reference "INV-2" :amount-minor 21500})))
              "the rest of the balance is free")))))
  (testing "at the same moment"
    (with-account 60000
      (fn [account]
        (is (= {:passed 1 :payment/funds-reserved 3}
               (frequencies (all-at-once
                             (for [n (range 4)]
                               #(review account {:reference (str "INV-" n)})))))))))
  (testing "both approved before, as an older version allowed: only one is handed off"
    (with-account 100000
      (fn [account]
        (let [a (review account {}) b (review account {:reference "INV-2"})]
          (approve! a)
          (approve! b)
          (funding/record-balance! session account {:amount-minor 60000 :currency "JPY"
                                                    :as-of (store/now) :source :statement})
          (is (= {:passed 1 :payment/funds-reserved 1}
                 (frequencies (mapv deref (mapv #(future (or (refusal (fn [] (commit %))) :passed))
                                                [a b])))))
          (is (= 1 @asked)))))))

(deftest a-cancelled-payment-frees-its-money
  (doseq [before [identity approve!]]
    (with-account 60000
      (fn [account]
        (let [p (review account {})]
          (before p)
          (tools/call-tool config session "payment_reject" {:proposal-id (:id p)})
          (is (= :authority/proposal-not-found (refusal #(commit p))))
          (is (nil? (refusal #(review account {:reference "INV-2"}))))
          (is (zero? @asked)))))))

(deftest a-repeated-payment-counts-once
  (with-account 80000
    (fn [account]
      (let [p (review account {})]
        (is (nil? (refusal #(review account {}))) "the same invoice again")
        (is (nil? (refusal #(review account {:reference "INV-2"}))))
        (approve! p)
        (testing "a commit sent twice at once is handed off once"
          (let [reached (promise) gate (promise)]
            (with-redefs [http/request (fn [r]
                                         (deliver reached true)
                                         (deref gate 5000 nil)
                                         (to-actor r))]
              (let [first-one (future (commit p))]
                (is (deref reached 5000 nil))
                (is (= :authority/commit-in-progress (refusal #(commit p))))
                (is (= :authority/commit-in-progress
                       (refusal #(tools/call-tool config session "payment_reject"
                                                  {:proposal-id (:id p)}))))
                (deliver gate true)
                (is (= :committed (:status @first-one)))))))
        (is (= 1 @asked))))))

(deftest one-invoice-does-not-compete-with-itself
  (with-account 38500
    (fn [account]
      (review account {})
      (is (nil? (refusal #(review account {})))))))

(deftest only-payments-from-the-same-account-count
  (let [p {:id "p" :authority :payment :status :approved :organization-id "org-1"
           :value {:funding-account-id "a" :reference "INV-1" :amount-minor 5}}
        total (fn [organization account]
                (:funding/amount-minor
                 (funding/outgoing {:amount-minor 10} [p (assoc p :authority :card)]
                                   {:organization-id organization :account-id account
                                    :now (store/now)})))]
    (is (= [5 0 0] [(total "org-1" "a") (total "org-1" "b") (total "org-2" "a")]))))

(deftest a-payment-counts-until-the-bank-shows-it
  (with-account 60000
    (fn [account]
      (let [p (review account {:due-date "2999-01-31"})
            balance! #(funding/record-balance! session account
                                               {:amount-minor 60000 :currency "JPY"
                                                :as-of (store/now) :source :statement})
            other #(refusal (fn [] (review account {:reference "INV-2"})))
            due! #(store/transact! assoc-in [:authority :proposals (:id p) :value :due-date] %)]
        (approve! p)
        (commit p)
        (is (= 38500 (-> (tools/call-tool config session "funding_accounts" {})
                         :accounts first :outgoing-minor)))
        (balance!)
        (is (= :payment/funds-reserved (other)) "not due yet, so the bank cannot show it")
        (due! "2026-01-31")
        (is (nil? (other)) "due, settled, and the balance is newer")))))

(deftest a-hand-off-without-an-answer-still-counts
  (doseq [[answer expected] [[#(throw (ex-info "timeout" {})) :payment/funds-reserved]
                             [(constantly {:status 502 :body ""}) :payment/funds-reserved]
                             [(constantly {:status 401 :body ""}) nil]]]
    (with-account 60000
      (fn [account]
        (let [p (review account {})]
          (approve! p)
          (with-redefs [http/request (fn [_] (answer))]
            (is (= :authority-refused (:status (commit p)))))
          (is (= expected (refusal #(review account {:reference "INV-2"})))))))))

(deftest a-proposal-nobody-answered-lets-go-after-a-day
  (with-account 60000
    (fn [account]
      (let [p (review account {})]
        (store/transact! assoc-in [:authority :proposals (:id p) :created-at]
                         (str (.minusSeconds (java.time.Instant/now) 90000)))
        (is (nil? (refusal #(review account {:reference "INV-2"}))))
        (testing "and is checked again when somebody approves it after all"
          (is (= :payment/funds-reserved
                 (refusal #(payment/admit config (store/snapshot)
                                          (authority/proposal (:id p)) :approve
                                          (store/now))))))))))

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
