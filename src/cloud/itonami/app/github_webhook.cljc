(ns cloud.itonami.app.github-webhook
  "Signature check of the GitHub Projects webhook, apart from the HTTP server
  so that its refusals can be tested without one."
  #?(:clj (:import [java.security MessageDigest]
                   [javax.crypto Mac]
                   [javax.crypto.spec SecretKeySpec])))

#?(:clj
   (defn signature
     "The `X-Hub-Signature-256` value GitHub sends for these body bytes."
     [^String secret ^bytes body]
     (let [mac (Mac/getInstance "HmacSHA256")]
       (.init mac (SecretKeySpec. (.getBytes secret "UTF-8") "HmacSHA256"))
       (str "sha256=" (apply str (map #(format "%02x" (bit-and 0xff %)) (.doFinal mac body)))))))

#?(:clj
   (defn verify!
     "True, or throws. A webhook that is off, or has no secret, refuses
     everything. `supplied` holds every signature header of the request: one is
     required, so a second one cannot hide behind the first."
     [{:keys [enabled? secret]} supplied ^bytes body]
     (when-not (and (true? enabled?) (string? secret) (seq (.trim ^String secret)))
       (throw (ex-info "GitHub Projects webhook is disabled"
                       {:type :github-projects/webhook-disabled})))
     (when-not (and (= 1 (count supplied))
                    (string? (first supplied))
                    (MessageDigest/isEqual (.getBytes ^String (first supplied) "UTF-8")
                                           (.getBytes ^String (signature secret body) "UTF-8")))
       (throw (ex-info "GitHub webhook signature is invalid"
                       {:type :github-projects/webhook-signature-invalid})))
     true))
