<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-app — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-app-v1`
- **Display Name**: Itonami Cloud Agent Workspace
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCloudAgentWorkspaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCloudAgentWorkspaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 200 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ItonamiSession` (PK: `sessionId`) — A security-first authenticated session on the Itonami agent-work plane, bound to a DID identity and device.
- `ItonamiApproval` (PK: `approvalId`) — An explicit authority-bound approval gate for a sensitive operation within a session.
- `DurableRun` (PK: `runId`) — A resumable agent run tracked by the durable-goal orchestrator, with journal-based incremental snapshots.
- `BotPool` (PK: `poolId`) — A rotating pool of bots pinned to specific models, managed by the Murakumo execution plane.
- `ProviderConnection` (PK: `connectionId`) — A reviewed connection to an external provider (Murakumo, Kotobase, OpenRouter, etc.) with explicit authority boundaries.
- `ManimaniRecording` (PK: `recordingId`) — A credential-redacted session recording for audit and security review purposes.
