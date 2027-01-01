;; The one address check and every place that asks it, on a shared list of hosts:
;;
;;     bb  -cp src test/private_host_portable.cljc
;;     KBB_NO_STDLIB=1 kbb --backend sci --config /dev/null --classpath src test/private_host_portable.cljc
;;
;; The places that run on the JVM are asked by Babashka, those on Node by kbb.
;; Only the named definitions of a place are loaded, so this needs no dependency.
(ns private-host-portable
  (:require [clojure.string :as str]
            [cloud.itonami.app.private-host :as private-host]
            #?@(:clj [[cheshire.core :as json] [clojure.java.io :as io]]
                :cljs [["node:fs" :as fs] [nbb.core :as nbb] [promesa.core :as p]])))

(defn- read-file [path] #?(:clj (slurp path) :cljs (fs/readFileSync path "utf8")))

(def hosts
  #?(:clj (json/parse-string (read-file "test/fixtures/private-hosts.json") true)
     :cljs (js->clj (js/JSON.parse (read-file "test/fixtures/private-hosts.json")) :keywordize-keys true)))
(def refused (into (:private hosts) (:translated hosts)))
(def names (remove #(re-find #"^[\[0-9.]+$|:" %) (:public hosts)))

(def failures (atom 0))
(defn- check! [label ok?]
  (when-not ok? (swap! failures inc) (println "FAIL" label)))

(defn- form-text
  "The text of the top-level definition of DEF-NAME in SOURCE."
  [source def-name]
  (or (some #(when (re-find (re-pattern (str "^\\(def[a-z]*-? (?:\\^:private )?" (str/replace def-name "?" "\\?") "[\\s\\[]")) %)
              (str/replace % #"\n;;[^\n]*(?=\n|$)" ""))
            (str/split source #"\n(?=\()"))
      (throw (ex-info (str "no definition of " def-name) {}))))

;; :ask says of H whether the place would go there. :ip marks a place that is
;; asked about addresses; the others take domain names only.
(def dir "src/cloud/itonami/app/")
(def places
  [{:file "credential_trust.cljk" :on :clj :defs ["internal-address?"] :ip true
    ;; A literal address needs no DNS answer.
    :ask "(not (internal-address? h))"}
   {:file "awai_registry.cljk" :on :clj :defs ["public-peer-host?" "endpoint-uri"]
    :ask "(some? (endpoint-uri (str \"https://\" h \"/v2/app-registry\")))"}
   {:file "awai_registry_node.cljk" :on :cljs :defs ["public-peer-host?" "endpoint-url"]
    :ask "(some? (endpoint-url (str \"https://\" h \"/v2/app-registry\")))"}
   {:file "awai_amano_node.cljk" :on :cljs :defs ["public-endpoint?"]
    :ask "(boolean (public-endpoint? (str \"https://\" h)))"}
   {:file "awai_content_policy.cljc" :on :both
    :defs ["blocked-hosts" "blocked-host-suffixes" "cloudflare-host?" "blocked-origin-host?" "valid-host?"]
    :ask "(boolean (valid-host? h))"}])

(defn- program [index {:keys [file defs ask]}]
  (let [source (read-file (str dir file))]
    (str "(ns place-" index " (:require [clojure.string :as str] [clojure.string :as cstr]"
         " [cloud.itonami.app.private-host :as private-host])"
         #?(:clj " (:import [java.net InetAddress URI])" :cljs "") ")\n"
         (str/join "\n" (map #(form-text source %) defs))
         "\n(fn [h] " ask ")")))

(defn- check-place! [{:keys [file ip]} goes?]
  (doseq [h refused] (check! (str file " goes to " h) (false? (goes? h))))
  (doseq [h (if ip (remove (set names) (:public hosts)) names)]
    (check! (str file " refuses " h) (true? (goes? h)))))

;; A new copy of the check shows by the ranges it has to spell out.
(def copy-of-the-check
  #"isSiteLocalAddress|isLinkLocalAddress|169[\\.\s,]+254|192[\\.\s,]+168|\"\.internal\"|\"\.localhost\"|(?i:0xfe80|0xfc00)")
(def definition (str dir "private_host.cljc"))
(defn- source-files [root]
  #?(:clj (->> (file-seq (io/file root)) (filter #(.isFile ^java.io.File %)) (map str))
     :cljs (->> (fs/readdirSync root #js {:recursive true}) (map #(str root "/" %)))))

(defn- check-definition! []
  (doseq [h refused] (check! (str "definition lets " h " pass") (private-host/private-host? h)))
  (doseq [h (:public hosts)] (check! (str "definition refuses " h) (not (private-host/private-host? h))))
  (doseq [h ["" nil "." "a b" "10.1.2.3/8" "fe80::1%en0" "::ffff:a01:203" "172.16.9" "017700000001" "[1::2::3]" "1.2.3.4.5" "224.0.0.1" "100::1"]]
    (check! (str "definition lets " (pr-str h) " pass") (private-host/private-host? h)))
  (doseq [f (source-files "src")
          :when (and (re-find #"\.clj[ksc]?$|\.kotoba$" f) (not= f definition))]
    (check! (str f " spells out private addresses: require cloud.itonami.app.private-host")
            (not (re-find copy-of-the-check (read-file f))))))

(defn- finish! []
  (println (if (zero? @failures) "private-host: ok" (str "private-host: " @failures " failed")))
  #?(:clj (System/exit (min 1 @failures)) :cljs (js/process.exit (min 1 @failures))))

(check-definition!)
(let [mine (keep-indexed #(when (#{:both #?(:clj :clj :cljs :cljs)} (:on %2)) [%1 %2]) places)]
  #?(:clj (do (doseq [[i place] mine] (check-place! place (load-string (program i place))))
              (finish!))
     :cljs (-> (p/all (map (fn [[i place]] (p/then (nbb/load-string (program i place)) #(check-place! place %))) mine))
               (p/then finish!)
               (p/catch (fn [e] (println "FAIL" (ex-message e)) (js/process.exit 1))))))
