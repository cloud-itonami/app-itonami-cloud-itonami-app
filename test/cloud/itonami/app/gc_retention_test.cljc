(ns cloud.itonami.app.gc-retention-test
  "Retention of ended sessions and of archived mail, in both directions: what
  must go goes, and what must stay stays (AWAI-4168, b23-neg-20)."
  (:require [clojure.java.io :as io]
            [kotoba.test :refer [deftest is testing]]
            [cloud.itonami.app.gc :as gc]))

(def day-ms 86400000)
(def now-ms 1787000000000)
(defn- at [days-ago]
  (str (java.time.Instant/ofEpochMilli (- now-ms (* days-ago day-ms)))))

(defn- session [id expired-days-ago & [revoked-days-ago]]
  [id (cond-> {:id id :user-id "u" :token-digest "d" :csrf "c"
               :expires-at (at expired-days-ago) :revoked? false}
        revoked-days-ago (assoc :revoked? true :revoked-at (at revoked-days-ago)))])

(deftest ended-sessions-leave-the-store
  (let [sessions (into {} [(session "live" -5)
                           (session "expired-recently" 29)
                           (session "expired-long-ago" 31)
                           (session "revoked-recently" -300 29)
                           (session "revoked-long-ago" -300 31)
                           ["no-dates" {:id "no-dates" :revoked? true}]
                           ["bad-date" {:id "bad-date" :expires-at "soon"}]])
        {:keys [sessions dropped]} (gc/plan-sessions sessions now-ms gc/defaults)]
    (is (= #{"live" "expired-recently" "revoked-recently" "no-dates" "bad-date"}
           (set (keys sessions))))
    (is (= 2 dropped))))

(deftest a-sweep-removes-ended-sessions-and-nothing-else-of-the-identity
  (let [identity-state {:users {"u" {:id "u"}} :passkeys {"p" {:id "p"}}
                        :sessions (into {} [(session "live" -5) (session "old" 90)])}
        {:keys [state receipt]} (gc/plan {:identity identity-state} now-ms
                                         gc/defaults (constantly true))]
    (is (= (update identity-state :sessions dissoc "old") (:identity state)))
    (is (= 1 (:sessions-dropped receipt))))
  (testing "a store without an identity does not get one"
    (is (not (contains? (:state (gc/plan {} now-ms gc/defaults (constantly true)))
                        :identity)))))

(def orphan-policy (assoc gc/defaults :mail-archive-orphan-days 30))
(defn- file [path days-old] {:path path :modified-ms (- now-ms (* days-old day-ms))})

(deftest archived-mail-is-kept-unless-the-deployment-chose-to-delete
  (is (nil? (:mail-archive-orphan-days gc/defaults)))
  (doseq [days [nil 0 -1 "30"]]
    (is (= [] (gc/plan-mail-archive [(file "/r/acc/gone.json" 9999)] {} now-ms
                                    (assoc gc/defaults :mail-archive-orphan-days days))))))

(deftest only-old-archived-mail-without-a-message-is-deleted
  (let [messages {"m" {:id "m" :archive-path "/r/acc/kept.json"}
                  "n" {:id "n"}}
        files [(file "/r/acc/kept.json" 90)
               (file "/r/other/kept.json" 90)
               (file "/r/acc/gone.json" 31)
               (file "/r/acc/fresh.json" 29)
               {:path "/r/acc/undated.json" :modified-ms 0}]]
    (is (= ["/r/other/kept.json" "/r/acc/gone.json"]
           (mapv :path (gc/plan-mail-archive files messages now-ms orphan-policy))))
    (testing "a data directory that moved does not make every message an orphan"
      (is (= [] (gc/plan-mail-archive [(file "/new/place/acc/kept.json" 90)]
                                      messages now-ms orphan-policy))))))

(deftest the-sweep-deletes-inside-the-archive-only
  (let [tmp (.toFile (java.nio.file.Files/createTempDirectory
                      "gc-retention" (make-array java.nio.file.attribute.FileAttribute 0)))
        write! (fn [& path]
                 (let [f (apply io/file tmp path)]
                   (io/make-parents f)
                   (spit f "{}")
                   (.setLastModified f (- now-ms (* 90 day-ms)))
                   f))
        root (io/file tmp "mail-archive")
        gone (write! "mail-archive" "acc" "gone.json")
        kept (write! "mail-archive" "acc" "kept.json")
        note (write! "mail-archive" "acc" "note.txt")
        top (write! "mail-archive" "top.json")
        outside (write! "outside" "acc" "precious.json")
        link! (fn [from to]
                (java.nio.file.Files/createSymbolicLink
                 (.toPath (io/file root from)) (.toPath to)
                 (make-array java.nio.file.attribute.FileAttribute 0)))
        messages {"m" {:archive-path (.getPath kept)}}]
    (try
      (link! "linked" (.getParentFile outside))
      (link! "acc/linked.json" outside)
      (is (= 0 (gc/sweep-mail-archive! root messages now-ms gc/defaults)))
      (is (.exists gone) "off by default")
      (is (= 1 (gc/sweep-mail-archive! root messages now-ms orphan-policy)))
      (is (not (.exists gone)))
      (is (every? #(.exists ^java.io.File %) [kept note top outside]))
      (is (= 0 (gc/sweep-mail-archive! (io/file tmp "missing") {} now-ms orphan-policy)))
      (finally
        (doseq [f (reverse (file-seq tmp))] (.delete ^java.io.File f))))))
