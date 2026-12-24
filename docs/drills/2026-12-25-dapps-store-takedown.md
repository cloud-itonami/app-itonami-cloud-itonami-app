# Tabletop drill: DApps Store takedown, 2026-12-25

First drill of the [runbook](../dapps-store-takedown-runbook.md) (AWAI-448).
Run by an agent with synthetic listings; no real listing, person or money was
involved, and the two human roles were played, not held, by the agent.

**Scenario.** `drill/fake-bank` (L1) imitates a bank. Its publisher also lists
`drill/other` (L2). A second publisher lists `drill/copy` (L3) with the same
file digests. `drill/honest` (L4) is unrelated.

| Step | Actor | Result | Tiers after it (L1, L2, L3, L4) |
|---|---|---|---|
| 1 Report | reporter | recorded, nothing changes | human-verified ×4 |
| 2 Triage | bot | recorded, nothing changes | human-verified ×4 |
| 3 Quarantine | investigator | L1, L2 and L3 hidden at once | quarantined ×3, human-verified |
| 4–5 Remove | approver | evidence required; publisher's credential revoked; bond `none-posted` | removed ×3, human-verified |
| 6 Appeal upheld | approver | listings and credential restored | human-verified ×4 |

The audit ledger holds four entries (triage, quarantine, remove, overturn),
each linked to the one before it. A changed, dropped or reordered entry is
noticed. A bot that tries to quarantine or relist is refused, and so is an
investigator that tries to remove.

**Found and fixed in the same change**

1. No code could perform steps 2–6, and nothing wrote an audit entry.
2. A quarantined listing lost its label but kept `tier: human-verified` in the
   published record.
3. A malformed report crashed with an arity error instead of a typed refusal.

**Still open.** No route or role assignment for the human steps; the bond
contract (JUN-423). The response times (72 h, 14 days) were not exercised.

Replay: `cloud.itonami.app.dapp-takedown-test`.
