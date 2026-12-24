# Entity verification for DApps Store publishers

When a publisher counts as existing, when that ends, and how a reviewer looks
for impersonation. The rules are code:
`src/cloud/itonami/app/dapp_entity_verification.cljk`. If this page and the
code differ, the code is right.

**Status**: the rules and the tier are implemented (AWAI-393). No lookup client
stores evidence yet, and the identity check (AWAI-390) is not connected, so no
listing has this tier today.

## When a publisher is verified

The evidence is read from `[:trust :entity-verification <principal-id>]` each
time a listing is shown. A publication request cannot supply it.

| Publisher | All of these must hold |
|---|---|
| Company | LEI with correct check digits, registration `ISSUED`, entity `ACTIVE`, renewal date not passed |
| | the registry entry is the one named in the LEI record, and is `active` |
| | the name matches in both; the address and the representative match the registry |
| Person | the existence record is active, and the identity check was made on that same record and is still valid |
| Both | one contact proof (DNS TXT or mail challenge) for a host the publisher declared |

Width, case, spaces and punctuation do not matter when names and addresses are
compared. A different spelling does: store it as a registered other name.

The tier `entity-verified` also needs everything `human-verified` needs.

## When it ends

No action is needed. The result is computed at each display, and the tier falls
back to `human-verified` with a warning.

| Cause | Reason in the result |
|---|---|
| LEI lapsed or its renewal date passed | `:lei/lapsed`, `:lei/renewal-overdue` |
| Company closed | `:lei/entity-inactive`, `:registry/closed` |
| Contact proof failed or too old | `:contact/challenge-failed`, `:contact/recheck-due` |
| Identity check expired | `:person/kyc-expired` |
| Withdrawn by the store | `:revoked` |

Lookups are repeated after 30 days (LEI, contact) or 90 days (registry). These
periods are chosen, not measured. They are in `policy`.

## Approval and record of each lookup

The module makes no request. Each stored lookup carries the approval it was made
under: id, service, operation, data categories and time. A lookup is refused
when its approval is missing, is later than the lookup, is more than 30 minutes
older, or was already used for another lookup.

For DNS, `domain_verification.cljk` already issues and reads a TXT challenge.

## Impersonation

Call this in the static review, before a human decides:

```clojure
(entity/impersonation-findings
  {:principal-id "…" :name "…" :hosts ["…"] :files {"path" "sha256"}}
  known-publishers)   ; the same shape
```

| Finding | Meaning | Reviewer's next step |
|---|---|---|
| `:host-of-other-publisher` | the host belongs to a known publisher | refuse unless that publisher confirms |
| `:lookalike-host` | looks the same: `rn` for `m`, `1` for `l`, a Cyrillic letter, punycode | treat as impersonation; open both sites |
| `:mixed-script-host` | Latin and Cyrillic or Greek letters in one label | ask for the reason |
| `:near-host` | one letter added, missing, changed or swapped | compare the owners |
| `:brand-in-foreign-host` | a known brand inside another domain (`brand-login.…`) | ask for the brand owner's permission |
| `:same-name` | the same display name | compare the registry entries |
| `:copied-files` | half or more of the files are identical to another publisher's | compare licence and origin; forks can be legitimate |

An empty list means only that none of these patterns matched the known
publishers. It does not cover brands outside that list, copied screenshots or
translated names. Confirmed impersonation follows the
[takedown runbook](dapps-store-takedown-runbook.md).
