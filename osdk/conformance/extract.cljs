(ns extract
  "Read what the implementation actually does, for the OSDK conformance gate.

  Routes come from `cloud.itonami.app.route-scan` — the same scanner that
  `commands-test` and `dev/gen_commands.cljk` use — loaded from its source so
  there is one scanner, not a second copy that could disagree with it.

  Literal facts (a status set, a transition table, the fields a validator
  requires) are read as data from the source forms that define them. Nothing
  here evaluates application code.

    cd osdk/conformance && nbb extract.cljs '<request json>'

  It runs from this directory on purpose: the repository root's nbb.edn would
  make nbb resolve the whole app's git dependencies through babashka, which
  this pure reader does not need. File paths in the request are relative to
  `:root`.

  Prints one JSON document on stdout."
  (:require ["fs" :as fs]
            [cljs.reader :as reader]
            [clojure.string :as s]))

(def argv (vec (js->clj js/process.argv)))
(def request (js->clj (js/JSON.parse (peek argv)) :keywordize-keys true))

(defn- source [file] (fs/readFileSync (str (:root request) "/" file) "utf8"))

(load-string (fs/readFileSync "kotoba_lang_text.cljs" "utf8"))
(load-string (source "src/cloud/itonami/app/route_scan.cljk"))
(def form-end (resolve 'cloud.itonami.app.route-scan/form-end))
(def scan-routes (resolve 'cloud.itonami.app.route-scan/routes))

(defn- escape-re [x] (s/replace x #"[.*+?^${}()|\[\]\\]" "\\$&"))

(defn- form-at
  "The whole form whose opening matches `head` (e.g. `(defn work-item`) followed
  by whitespace. Fails loudly: a renamed definition must break the gate, not
  quietly drop a fact."
  [text head]
  (let [m (.exec (js/RegExp. (str (escape-re head) "\\s")) text)]
    (when-not m
      (throw (ex-info (str "not found: " head) {:head head})))
    (subs text (.-index m) (form-end text (.-index m)))))

(defn- edn->json [value]
  (cond
    (keyword? value) (subs (str value) 1)
    (map? value) (into {} (map (fn [[k v]] [(edn->json k) (edn->json v)])) value)
    (set? value) (vec (sort (map edn->json value)))
    (sequential? value) (mapv edn->json value)
    :else value))

(defn- fact [{:keys [kind file name]}]
  (let [text (source file)]
    (case kind
      ;; (def name <literal>)
      "def"
      (let [form (form-at text (str "(def " name))
            [_ _ value] (reader/read-string form)]
        (edn->json value))
      ;; (defn name ... (doseq [field [<keywords>]] ...))
      "required"
      (let [form (form-at text (str "(defn " name))
            body (form-at form "(doseq [field")
            [_ [_ fields]] (reader/read-string body)]
        (edn->json fields))
      ;; every :keyword literal in the file
      "keywords"
      (vec (sort (set (map #(subs % 1) (re-seq #":[a-z][\w.\-]*/[\w.\-?!]+" text))))))))

(let [routes (->> (scan-routes (source (:server request)))
                  (mapv #(-> (select-keys % [:method :template :gate])
                             (update :gate name)
                             (assoc :params (mapv :name (:params %))))))
      facts (into {} (map (fn [f] [(:id f) (fact f)])) (:facts request))]
  (println (js/JSON.stringify (clj->js {:routes routes :facts facts}) nil 2)))
