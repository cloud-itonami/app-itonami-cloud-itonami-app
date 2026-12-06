# OSDK spec ⇔ implementation conformance

The OSDK ontology in `../ontology.mts` (and the semantic catalog in
`../semantic-view.mts`) is this app's spec. The implementation is what
`src/` actually serves and validates. This directory keeps the two equal:
neither side can change without the other, or without a reviewed ledger entry.

```
npm ci                      # repository root: nbb, for the app's own route-scan
cd osdk && pnpm install
pnpm run check              # SDK determinism, types, OSDK tests, conformance
pnpm run ledger:sync        # after adding/removing a route: rewrite the ledger, review the diff
```

## What is compared

| Claim in the spec | Read from the implementation | Test |
| --- | --- | --- |
| each action is bound to routes, or is declared spec-only with a reason | — | 1 |
| catalog `nounVerb` / `authority` match the binding | — | 2 |
| bound routes exist; path params are carried; `authority` = route gate (`:human` ⇒ human-passkey, human only, card+reauth) | `route-scan` over `server.cljk` | 3 |
| every other route is in `route-ledger.json` with its gate | `route-scan` | 4 |
| every object property names an EDN key the source uses | keyword literals in the bound files | 5 |
| required parameters = the validator's required fields | `(doseq [field [...]])` in the validator | 6 |
| enums and the WorkItem lifecycle = the implementation's tables | `(def work-statuses …)`, `(def work-transitions …)`, `(def verification-kinds …)` | 7 |

`extract.cljs` reads; it never evaluates application code. Routes come from
`cloud.itonami.app.route-scan`, the same scanner `commands-test` uses, so there
is one scanner. A renamed definition makes extraction fail loudly rather than
drop a fact.

## Adding a domain

1. Model objects and actions in `../ontology.mts` from the implementation (the
   EDN keys, the validator, the handler's session check), then
   `pnpm run generate:sdk`.
2. Add the operations to `../semantic-view.mts` with the `authority` the route
   gate implies.
3. Bind them in `bindings.mts` (routes, EDN keys, required/enum facts).
4. `pnpm run ledger:sync`; the bound routes leave the ledger.

Spec ahead of the implementation goes in `SPEC_ONLY_ACTIONS`, never silently.
