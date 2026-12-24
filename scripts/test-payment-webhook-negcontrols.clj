;; Runs the x402 payment and GitHub webhook refusal tests on Babashka:
;;
;;     bb scripts/test-payment-webhook-negcontrols.clj <kotoba checkout>/lib
;;
;; The sources are the real ones. Only the state file (`store`) and the HTTP
;; client are replaced: state lives in an atom, and an HTTP call is an error.
(defn stub! [n vars]
  (create-ns n)
  (doseq [[k v] vars] (intern n k v))
  (dosync (commute @#'clojure.core/*loaded-libs* conj n)))
(def state (atom {}))
(stub! 'cloud.itonami.app.store
       {'state state
        'initial-state (fn [] {})
        'snapshot (fn [] @state)
        'transact! (fn [f & args] (apply swap! state f args))
        'new-id (fn [_] (throw (ex-info "bind *new-id*" {})))
        'now (fn [] "2026-09-01T00:00:00Z")})
(stub! 'cloud.itonami.app.http-client
       {'request (fn [& _] (throw (ex-info "no network in this test" {})))})

;; Babashka does not look for `.cljk` files, so follow the requires here.
(def roots
  (into ["src" "test"]
        (for [lib (.listFiles (java.io.File. ^String (first *command-line-args*)))] (str lib "/src"))))
(defn- source-file [n]
  (let [path (-> (name n) (.replace "-" "_") (.replace "." "/"))]
    (first (for [root roots ext [".cljk" ".cljc"]
                 :let [f (java.io.File. (str root "/" path ext))] :when (.exists f)]
             (str f)))))
(defn load! [n]
  (when-not (find-ns n)
    (when-let [f (source-file n)]
      (let [form (read-string {:read-cond :allow :features #{:clj}} (slurp f))]
        (doseq [clause (filter seq? form) :when (= :require (first clause)) spec (rest clause)]
          (load! (if (coll? spec) (first spec) spec))))
      (load-file f)
      (dosync (commute @#'clojure.core/*loaded-libs* conj n)))))

(def suites '[cloud.itonami.app.human-work-x402-test cloud.itonami.app.github-webhook-test])
(load! 'kotoba.test)
(run! load! suites)
(let [r (apply (resolve 'kotoba.test/run-tests) suites)]
  (System/exit (if (and (pos? (:test r)) (zero? (+ (:fail r) (:error r)))) 0 1)))
