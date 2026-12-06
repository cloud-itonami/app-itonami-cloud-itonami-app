(ns kotoba.lang.text
  "Loaded by extract.cljs (load-string): the subset of kotoba.lang.text that
  route_scan.cljk calls, mapped to clojure.string so stock nbb can run the
  app's own scanner without the kbb engine."
  (:require [clojure.string :as s]))

(def blank? s/blank?)
(def ends-with? s/ends-with?)
(def includes? s/includes?)
(def index-of s/index-of)
(def join s/join)
(def replace s/replace)
(def split s/split)
(def starts-with? s/starts-with?)
