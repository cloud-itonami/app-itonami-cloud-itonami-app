# Cloud Itonami App EDN pilot

Kanji #655 Phase 2 ports the 12 artifacts selected by the Phase 1 pilot from
115 eligible tracked EDN artifacts. The other 103 are outside this pilot.
The checked-in `.osdk.mts` data modules and `ontology.mts` are the canonical
pilot definitions. The existing EDN files are retained byte-for-byte for
parity and for their existing consumers. The application continues to use
its existing runtime ontology.

Use Node 24 and pnpm. Run the same parity check as CI from the repository
root with full Git SHAs and the head's pilot definitions checked out.

```sh
pnpm exec node osdk/edn-pilot/check.mts "$BASE_SHA" "$HEAD_SHA"
pnpm --dir osdk install --frozen-lockfile
pnpm --dir osdk exec maker -i edn-pilot/ontology.mts -o edn-pilot/ontology.json
```

The PR check compares each generated module to its EDN blob in both the
event's base and head revisions. It checks the source hash, canonical
forms, key mappings, and tagged metadata. It classifies repository-relative
paths before opening any input blob. The pilot snapshots contain three
sensitive paths, including non-EDN entries. The checker reports their
count and never reads their contents. On main, both comparisons use the push
SHA. A future change to a selected EDN input requires an explicit change
to the dual-maintenance policy because the PR gate requires parity with
both revisions.

Generation used the Phase 1 generator with SHA-256
`00e342a75345da024858c794280aba19e26fd8bfbfe10f4bab62debc566872fb`.
