(ns cloud.itonami.app.github-webhook-test
  "ca-neg-01 (AWAI-4168): what the GitHub webhook refuses."
  (:require [cloud.itonami.app.github-webhook :as webhook]
            [kotoba.test :refer [deftest is]]))

(defn- body [s] (.getBytes ^String s "UTF-8"))
(def on {:enabled? true :secret "It's a Secret to Everybody"})
;; GitHub's published example for this secret and body
(def hello "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17")

(defn- refusal [settings supplied s]
  (try (webhook/verify! settings supplied (body s)) nil
       (catch Exception e (:type (ex-data e)))))

(deftest github-example-is-accepted
  (is (= hello (webhook/signature (:secret on) (body "Hello, World!"))))
  (is (true? (webhook/verify! on [hello] (body "Hello, World!")))))

(deftest forged-signatures-are-refused
  (doseq [[label supplied s] [["none" [] "Hello, World!"]
                              ["no header list" nil "Hello, World!"]
                              ["empty" [""] "Hello, World!"]
                              ["null" [nil] "Hello, World!"]
                              ["changed body" [hello] "Hello, World?"]
                              ["empty body" [hello] ""]
                              ["other secret" [(webhook/signature "other" (body "Hello, World!"))] "Hello, World!"]
                              ["no prefix" [(subs hello 7)] "Hello, World!"]
                              ["SHA-1 name" [(str "sha1=" (subs hello 7))] "Hello, World!"]
                              ["cut short" [(subs hello 0 20)] "Hello, World!"]
                              ["sent twice" [hello hello] "Hello, World!"]]]
    (is (= :github-projects/webhook-signature-invalid (refusal on supplied s)) label)))

(deftest a-webhook-without-a-secret-refuses-everything
  (doseq [settings [{} {:enabled? true} {:enabled? true :secret ""} {:enabled? true :secret "  "}
                    (assoc on :enabled? false) (assoc on :enabled? "false")]]
    (is (= :github-projects/webhook-disabled (refusal settings [hello] "Hello, World!")) (pr-str (dissoc settings :secret)))))
