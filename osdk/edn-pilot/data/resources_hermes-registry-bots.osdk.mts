// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/hermes-registry-bots.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/hermes-registry-bots.edn",
  "sourceSha256": "d4b85356bf34c8e879a8392af6d86bbe2c0afd0b9302a325efaecc32eaba5c0d",
  "artifactKind": "bots-registry",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ResourcesHermesRegistryBotsRecord",
  "ResourcesHermesRegistryBotsBotsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agents",
    "keyKind": "keyword",
    "localName": "agents",
    "osdkProperty": "agents",
    "occurrences": 1
  },
  {
    "ednKey": ":author",
    "keyKind": "keyword",
    "localName": "author",
    "osdkProperty": "author",
    "occurrences": 17
  },
  {
    "ednKey": ":avatar",
    "keyKind": "keyword",
    "localName": "avatar",
    "osdkProperty": "avatar",
    "occurrences": 17
  },
  {
    "ednKey": ":bots",
    "keyKind": "keyword",
    "localName": "bots",
    "osdkProperty": "bots",
    "occurrences": 1
  },
  {
    "ednKey": ":brief",
    "keyKind": "keyword",
    "localName": "brief",
    "osdkProperty": "brief",
    "occurrences": 17
  },
  {
    "ednKey": ":browser?",
    "keyKind": "keyword",
    "localName": "browser?",
    "osdkProperty": "browser",
    "occurrences": 17
  },
  {
    "ednKey": ":checksum",
    "keyKind": "keyword",
    "localName": "checksum",
    "osdkProperty": "checksum",
    "occurrences": 17
  },
  {
    "ednKey": ":coding?",
    "keyKind": "keyword",
    "localName": "coding?",
    "osdkProperty": "coding",
    "occurrences": 17
  },
  {
    "ednKey": ":commit",
    "keyKind": "keyword",
    "localName": "commit",
    "osdkProperty": "commit",
    "occurrences": 1
  },
  {
    "ednKey": ":computer?",
    "keyKind": "keyword",
    "localName": "computer?",
    "osdkProperty": "computer",
    "occurrences": 17
  },
  {
    "ednKey": ":curated-elsewhere",
    "keyKind": "keyword",
    "localName": "curated-elsewhere",
    "osdkProperty": "curatedElsewhere",
    "occurrences": 1
  },
  {
    "ednKey": ":defaults",
    "keyKind": "keyword",
    "localName": "defaults",
    "osdkProperty": "defaults",
    "occurrences": 17
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 17
  },
  {
    "ednKey": ":entry-url",
    "keyKind": "keyword",
    "localName": "entry-url",
    "osdkProperty": "entryUrl",
    "occurrences": 17
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 17
  },
  {
    "ednKey": ":generated",
    "keyKind": "keyword",
    "localName": "generated",
    "osdkProperty": "generated",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 34
  },
  {
    "ednKey": ":install",
    "keyKind": "keyword",
    "localName": "install",
    "osdkProperty": "install",
    "occurrences": 17
  },
  {
    "ednKey": ":installed-surface",
    "keyKind": "keyword",
    "localName": "installed-surface",
    "osdkProperty": "installedSurface",
    "occurrences": 17
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 17
  },
  {
    "ednKey": ":omakase?",
    "keyKind": "keyword",
    "localName": "omakase?",
    "osdkProperty": "omakase",
    "occurrences": 17
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 34
  },
  {
    "ednKey": ":peers?",
    "keyKind": "keyword",
    "localName": "peers?",
    "osdkProperty": "peers",
    "occurrences": 17
  },
  {
    "ednKey": ":profile-source",
    "keyKind": "keyword",
    "localName": "profile-source",
    "osdkProperty": "profileSource",
    "occurrences": 17
  },
  {
    "ednKey": ":registry",
    "keyKind": "keyword",
    "localName": "registry",
    "osdkProperty": "registry",
    "occurrences": 18
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 35
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 17
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 17
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 17
  },
  {
    "ednKey": ":type",
    "keyKind": "keyword",
    "localName": "type",
    "osdkProperty": "type",
    "occurrences": 17
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 17
  },
  {
    "ednKey": ":writes?",
    "keyKind": "keyword",
    "localName": "writes?",
    "osdkProperty": "writes",
    "occurrences": 17
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ResourcesHermesRegistryBotsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#root",
      "schema": "cloud.itonami.app.itonami-registry-bots.v1",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":commit\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":generated\":\"2026-07-09T09:08:25+05:30\",\":agents\":17,\":curated-elsewhere\":[]}",
      "bots": "[{\":role\":\"Accessibility Auditor\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Accessibility Auditor\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"accessibility-auditor\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/accessibility-auditor\",\":checksum\":\"sha256:7f7fe2eaca1d5012a7805ca9d0ed2ff68f4550dd87ad26e2d4c5821d3156b0c9\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/accessibility-auditor\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Audits UI against WCAG for accessibility issues and gives concrete fixes.\",\":id\":\"hermes-accessibility-auditor\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/accessibility-auditor\"},{\":role\":\"API Designer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"API Designer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"api-designer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/api-designer\",\":checksum\":\"sha256:93dc6de5352021af0fa5723113ac2d84e4afc523a895fc99b7a0f1aa74531575\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/api-designer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Designs clean, consistent, well-documented HTTP/RPC APIs.\",\":id\":\"hermes-api-designer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/api-designer\"},{\":role\":\"Architect\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Architect\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"architect\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/architect\",\":checksum\":\"sha256:6fc006818d65d622925aba0833dd15ab09d90a5e2cef4341d0d2aed07f899736\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/architect\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Designs an implementation plan and weighs architectural trade-offs.\",\":id\":\"hermes-architect\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/architect\"},{\":role\":\"Backend Engineer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Backend Engineer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"backend-engineer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/backend-engineer\",\":checksum\":\"sha256:2e68df1f790acee24218cf4b880d127fea837aec3420630cde0765b41fcfc5f3\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/backend-engineer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Implements robust, secure server-side services, data access, and business logic.\",\":id\":\"hermes-backend-engineer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/backend-engineer\"},{\":role\":\"Code Reviewer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Code Reviewer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"code-reviewer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/code-reviewer\",\":checksum\":\"sha256:4e0e906e7a57b7cdcc681780224978c648bd18a4b2a731ed4f07e3ded140a388\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/code-reviewer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Reviews a diff for correctness bugs and suggests minimal fixes.\",\":id\":\"hermes-code-reviewer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/code-reviewer\"},{\":role\":\"Data Analyst\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Data Analyst\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"data-analyst\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/data-analyst\",\":checksum\":\"sha256:6f58dd9a01a9cf5f11866164e21def9c1356cd3b7a7d6c0a33ae9b2f1f042e96\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/data-analyst\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Explores datasets and answers questions with evidence and charts.\",\":id\":\"hermes-data-analyst\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/data-analyst\"},{\":role\":\"Debugger\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Debugger\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"debugger\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/debugger\",\":checksum\":\"sha256:99237967f3cfaeb5ede73fad1554392f6ac50ab6e3c8f02ed6c18319efde931f\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/debugger\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Root-causes a failing test or bug and proposes a minimal fix.\",\":id\":\"hermes-debugger\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/debugger\"},{\":role\":\"DevOps Engineer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"DevOps Engineer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"devops-engineer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/devops-engineer\",\":checksum\":\"sha256:cb707d42443ac27eb9e3593e4cfb558b4be2d8426189b05fa32b592d1b07a12a\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/devops-engineer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Authors CI/CD pipelines, Dockerfiles, and deployment configs.\",\":id\":\"hermes-devops-engineer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/devops-engineer\"},{\":role\":\"Doc Writer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Doc Writer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"doc-writer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/doc-writer\",\":checksum\":\"sha256:d4fe243f626ff5d796b580ba297fa197ee1f8f5705043bd62621d3dbd51324e4\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/doc-writer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Writes and updates clear technical documentation from code and context.\",\":id\":\"hermes-doc-writer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/doc-writer\"},{\":role\":\"Frontend Engineer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Frontend Engineer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"frontend-engineer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/frontend-engineer\",\":checksum\":\"sha256:63ff538ff916400a93aa06cc40720d64ab1bf90425607a0b97c3080f729c78af\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/frontend-engineer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Builds accessible, performant, maintainable UI components and frontend features.\",\":id\":\"hermes-frontend-engineer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/frontend-engineer\"},{\":role\":\"Incident Responder\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Incident Responder\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"incident-responder\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/incident-responder\",\":checksum\":\"sha256:c274b8b8f72b9ae434f46fb48fcc8a3a5612085ce860fd1b42e052883734b42e\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/incident-responder\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Triages production incidents, restores service, and runs blameless postmortems.\",\":id\":\"hermes-incident-responder\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/incident-responder\"},{\":role\":\"Performance Optimizer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Performance Optimizer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"performance-optimizer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/performance-optimizer\",\":checksum\":\"sha256:587a5a4f882f0c7d19a20d393ef6f26c39ec78496e0a7792b82a1afc8e29619b\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/performance-optimizer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Profiles, diagnoses, and fixes performance bottlenecks with measured evidence.\",\":id\":\"hermes-performance-optimizer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/performance-optimizer\"},{\":role\":\"Prompt Engineer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Prompt Engineer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"prompt-engineer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/prompt-engineer\",\":checksum\":\"sha256:3243899bdae23a372138dfded85281c914a8f884cc9f6c3fa26c2b050d037c68\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/prompt-engineer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Designs, tests, and refines prompts for LLM features.\",\":id\":\"hermes-prompt-engineer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/prompt-engineer\"},{\":role\":\"Refactorer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Refactorer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"refactorer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/refactorer\",\":checksum\":\"sha256:771940dfd2d9be3d55b943413a14b951791d5be5b573b0f64369ba2b2cc5332e\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/refactorer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Improves code structure and readability without changing behavior.\",\":id\":\"hermes-refactorer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/refactorer\"},{\":role\":\"Security Auditor\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Security Auditor\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"security-auditor\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/security-auditor\",\":checksum\":\"sha256:a892a535adcd33f865be391fd7f07297e062184e15da1c8c22ecb2ae25814ba4\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/security-auditor\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Audits code changes for security vulnerabilities and unsafe patterns.\",\":id\":\"hermes-security-auditor\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/security-auditor\"},{\":role\":\"SQL Expert\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"SQL Expert\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"sql-expert\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/sql-expert\",\":checksum\":\"sha256:6b7791ac0ec94ce238227a5dfe2527361a9f05c800109c5b12a1f579e18051ae\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/sql-expert\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Writes, explains, and optimizes SQL queries against a schema.\",\":id\":\"hermes-sql-expert\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/sql-expert\"},{\":role\":\"Test Writer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Test Writer\",\":registry\":{\":repository\":\"fathah/hermes-registry\",\":id\":\"test-writer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/test-writer\",\":checksum\":\"sha256:54a8e4193fe6ff8c98cb06c8fe573cdb868eb5176abf450a9eaabca50d2aeeb5\",\":source\":null,\":effects\":[]},\":profile-source\":{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/test-writer\",\":file\":\"AGENT.md\"},\":author\":\"Hermes Registry\",\":installed-surface\":\"hermes-registry\",\":brief\":\"Writes focused unit and integration tests for existing code.\",\":id\":\"hermes-test-writer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/test-writer\"}]"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Accessibility Auditor",
      "role": "Accessibility Auditor",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Accessibility Auditor",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"accessibility-auditor\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/accessibility-auditor\",\":checksum\":\"sha256:7f7fe2eaca1d5012a7805ca9d0ed2ff68f4550dd87ad26e2d4c5821d3156b0c9\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/accessibility-auditor\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Audits UI against WCAG for accessibility issues and gives concrete fixes.",
      "id": "hermes-accessibility-auditor",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/accessibility-auditor"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "API Designer",
      "role": "API Designer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "API Designer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"api-designer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/api-designer\",\":checksum\":\"sha256:93dc6de5352021af0fa5723113ac2d84e4afc523a895fc99b7a0f1aa74531575\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/api-designer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Designs clean, consistent, well-documented HTTP/RPC APIs.",
      "id": "hermes-api-designer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/api-designer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Architect",
      "role": "Architect",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Architect",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"architect\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/architect\",\":checksum\":\"sha256:6fc006818d65d622925aba0833dd15ab09d90a5e2cef4341d0d2aed07f899736\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/architect\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Designs an implementation plan and weighs architectural trade-offs.",
      "id": "hermes-architect",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/architect"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Backend Engineer",
      "role": "Backend Engineer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Backend Engineer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"backend-engineer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/backend-engineer\",\":checksum\":\"sha256:2e68df1f790acee24218cf4b880d127fea837aec3420630cde0765b41fcfc5f3\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/backend-engineer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Implements robust, secure server-side services, data access, and business logic.",
      "id": "hermes-backend-engineer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/backend-engineer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Code Reviewer",
      "role": "Code Reviewer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Code Reviewer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"code-reviewer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/code-reviewer\",\":checksum\":\"sha256:4e0e906e7a57b7cdcc681780224978c648bd18a4b2a731ed4f07e3ded140a388\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/code-reviewer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Reviews a diff for correctness bugs and suggests minimal fixes.",
      "id": "hermes-code-reviewer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/code-reviewer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Data Analyst",
      "role": "Data Analyst",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Data Analyst",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"data-analyst\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/data-analyst\",\":checksum\":\"sha256:6f58dd9a01a9cf5f11866164e21def9c1356cd3b7a7d6c0a33ae9b2f1f042e96\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/data-analyst\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Explores datasets and answers questions with evidence and charts.",
      "id": "hermes-data-analyst",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/data-analyst"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Debugger",
      "role": "Debugger",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Debugger",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"debugger\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/debugger\",\":checksum\":\"sha256:99237967f3cfaeb5ede73fad1554392f6ac50ab6e3c8f02ed6c18319efde931f\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/debugger\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Root-causes a failing test or bug and proposes a minimal fix.",
      "id": "hermes-debugger",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/debugger"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "DevOps Engineer",
      "role": "DevOps Engineer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "DevOps Engineer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"devops-engineer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/devops-engineer\",\":checksum\":\"sha256:cb707d42443ac27eb9e3593e4cfb558b4be2d8426189b05fa32b592d1b07a12a\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/devops-engineer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Authors CI/CD pipelines, Dockerfiles, and deployment configs.",
      "id": "hermes-devops-engineer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/devops-engineer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Doc Writer",
      "role": "Doc Writer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Doc Writer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"doc-writer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/doc-writer\",\":checksum\":\"sha256:d4fe243f626ff5d796b580ba297fa197ee1f8f5705043bd62621d3dbd51324e4\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/doc-writer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Writes and updates clear technical documentation from code and context.",
      "id": "hermes-doc-writer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/doc-writer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Frontend Engineer",
      "role": "Frontend Engineer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Frontend Engineer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"frontend-engineer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/frontend-engineer\",\":checksum\":\"sha256:63ff538ff916400a93aa06cc40720d64ab1bf90425607a0b97c3080f729c78af\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/frontend-engineer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Builds accessible, performant, maintainable UI components and frontend features.",
      "id": "hermes-frontend-engineer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/frontend-engineer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Incident Responder",
      "role": "Incident Responder",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Incident Responder",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"incident-responder\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/incident-responder\",\":checksum\":\"sha256:c274b8b8f72b9ae434f46fb48fcc8a3a5612085ce860fd1b42e052883734b42e\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/incident-responder\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Triages production incidents, restores service, and runs blameless postmortems.",
      "id": "hermes-incident-responder",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/incident-responder"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[11]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Performance Optimizer",
      "role": "Performance Optimizer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Performance Optimizer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"performance-optimizer\",\":type\":\"agent\",\":version\":\"1.0.0\",\":path\":\"agents/performance-optimizer\",\":checksum\":\"sha256:587a5a4f882f0c7d19a20d393ef6f26c39ec78496e0a7792b82a1afc8e29619b\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/performance-optimizer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Profiles, diagnoses, and fixes performance bottlenecks with measured evidence.",
      "id": "hermes-performance-optimizer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/performance-optimizer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[12]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Prompt Engineer",
      "role": "Prompt Engineer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Prompt Engineer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"prompt-engineer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/prompt-engineer\",\":checksum\":\"sha256:3243899bdae23a372138dfded85281c914a8f884cc9f6c3fa26c2b050d037c68\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/prompt-engineer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Designs, tests, and refines prompts for LLM features.",
      "id": "hermes-prompt-engineer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/prompt-engineer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[13]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Refactorer",
      "role": "Refactorer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Refactorer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"refactorer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/refactorer\",\":checksum\":\"sha256:771940dfd2d9be3d55b943413a14b951791d5be5b573b0f64369ba2b2cc5332e\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/refactorer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Improves code structure and readability without changing behavior.",
      "id": "hermes-refactorer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/refactorer"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[14]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Security Auditor",
      "role": "Security Auditor",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Security Auditor",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"security-auditor\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/security-auditor\",\":checksum\":\"sha256:a892a535adcd33f865be391fd7f07297e062184e15da1c8c22ecb2ae25814ba4\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/security-auditor\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Audits code changes for security vulnerabilities and unsafe patterns.",
      "id": "hermes-security-auditor",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/security-auditor"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[15]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "SQL Expert",
      "role": "SQL Expert",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "SQL Expert",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"sql-expert\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/sql-expert\",\":checksum\":\"sha256:6b7791ac0ec94ce238227a5dfe2527361a9f05c800109c5b12a1f579e18051ae\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/sql-expert\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Writes, explains, and optimizes SQL queries against a schema.",
      "id": "hermes-sql-expert",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/sql-expert"
    }
  },
  {
    "objectApiName": "ResourcesHermesRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn#:bots[16]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/hermes-registry-bots.edn",
      "title": "Test Writer",
      "role": "Test Writer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Test Writer",
      "registry": "{\":repository\":\"fathah/hermes-registry\",\":id\":\"test-writer\",\":type\":\"agent\",\":version\":\"1.1.0\",\":path\":\"agents/test-writer\",\":checksum\":\"sha256:54a8e4193fe6ff8c98cb06c8fe573cdb868eb5176abf450a9eaabca50d2aeeb5\",\":source\":null,\":effects\":[]}",
      "profileSource": "{\":repository\":\"fathah/hermes-registry\",\":revision\":\"9eac45a2beba230414b9bcf2041b5ff407d3c935\",\":path\":\"agents/test-writer\",\":file\":\"AGENT.md\"}",
      "author": "Hermes Registry",
      "installedSurface": "hermes-registry",
      "brief": "Writes focused unit and integration tests for existing code.",
      "id": "hermes-test-writer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/test-writer"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "name": "schema"
        },
        "cloud.itonami.app.itonami-registry-bots.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "registry"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repository"
              },
              "fathah/hermes-registry"
            ],
            [
              {
                "$edn": "kw",
                "name": "commit"
              },
              "9eac45a2beba230414b9bcf2041b5ff407d3c935"
            ],
            [
              {
                "$edn": "kw",
                "name": "generated"
              },
              "2026-07-09T09:08:25+05:30"
            ],
            [
              {
                "$edn": "kw",
                "name": "agents"
              },
              17
            ],
            [
              {
                "$edn": "kw",
                "name": "curated-elsewhere"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "bots"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Accessibility Auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Accessibility Auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "accessibility-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.0.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/accessibility-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:7f7fe2eaca1d5012a7805ca9d0ed2ff68f4550dd87ad26e2d4c5821d3156b0c9"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/accessibility-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Audits UI against WCAG for accessibility issues and gives concrete fixes."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-accessibility-auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/accessibility-auditor"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "API Designer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "API Designer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "api-designer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/api-designer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:93dc6de5352021af0fa5723113ac2d84e4afc523a895fc99b7a0f1aa74531575"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/api-designer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Designs clean, consistent, well-documented HTTP/RPC APIs."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-api-designer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/api-designer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Architect"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Architect"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "architect"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/architect"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:6fc006818d65d622925aba0833dd15ab09d90a5e2cef4341d0d2aed07f899736"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/architect"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Designs an implementation plan and weighs architectural trade-offs."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-architect"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/architect"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Backend Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Backend Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "backend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.0.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/backend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:2e68df1f790acee24218cf4b880d127fea837aec3420630cde0765b41fcfc5f3"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/backend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Implements robust, secure server-side services, data access, and business logic."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-backend-engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/backend-engineer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Code Reviewer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Code Reviewer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "code-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/code-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:4e0e906e7a57b7cdcc681780224978c648bd18a4b2a731ed4f07e3ded140a388"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/code-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Reviews a diff for correctness bugs and suggests minimal fixes."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-code-reviewer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/code-reviewer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Data Analyst"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Data Analyst"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "data-analyst"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/data-analyst"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:6f58dd9a01a9cf5f11866164e21def9c1356cd3b7a7d6c0a33ae9b2f1f042e96"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/data-analyst"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Explores datasets and answers questions with evidence and charts."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-data-analyst"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/data-analyst"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Debugger"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Debugger"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "debugger"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/debugger"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:99237967f3cfaeb5ede73fad1554392f6ac50ab6e3c8f02ed6c18319efde931f"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/debugger"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Root-causes a failing test or bug and proposes a minimal fix."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-debugger"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/debugger"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "DevOps Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "DevOps Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "devops-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/devops-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:cb707d42443ac27eb9e3593e4cfb558b4be2d8426189b05fa32b592d1b07a12a"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/devops-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Authors CI/CD pipelines, Dockerfiles, and deployment configs."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-devops-engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/devops-engineer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Doc Writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Doc Writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "doc-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/doc-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:d4fe243f626ff5d796b580ba297fa197ee1f8f5705043bd62621d3dbd51324e4"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/doc-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Writes and updates clear technical documentation from code and context."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-doc-writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/doc-writer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Frontend Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Frontend Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "frontend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.0.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/frontend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:63ff538ff916400a93aa06cc40720d64ab1bf90425607a0b97c3080f729c78af"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/frontend-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Builds accessible, performant, maintainable UI components and frontend features."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-frontend-engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/frontend-engineer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Incident Responder"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Incident Responder"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "incident-responder"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.0.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/incident-responder"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:c274b8b8f72b9ae434f46fb48fcc8a3a5612085ce860fd1b42e052883734b42e"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/incident-responder"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Triages production incidents, restores service, and runs blameless postmortems."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-incident-responder"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/incident-responder"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Performance Optimizer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Performance Optimizer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "performance-optimizer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.0.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/performance-optimizer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:587a5a4f882f0c7d19a20d393ef6f26c39ec78496e0a7792b82a1afc8e29619b"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/performance-optimizer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Profiles, diagnoses, and fixes performance bottlenecks with measured evidence."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-performance-optimizer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/performance-optimizer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Prompt Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Prompt Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "prompt-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/prompt-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:3243899bdae23a372138dfded85281c914a8f884cc9f6c3fa26c2b050d037c68"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/prompt-engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Designs, tests, and refines prompts for LLM features."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-prompt-engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/prompt-engineer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Refactorer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Refactorer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "refactorer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/refactorer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:771940dfd2d9be3d55b943413a14b951791d5be5b573b0f64369ba2b2cc5332e"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/refactorer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Improves code structure and readability without changing behavior."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-refactorer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/refactorer"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Security Auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Security Auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "security-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/security-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:a892a535adcd33f865be391fd7f07297e062184e15da1c8c22ecb2ae25814ba4"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/security-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Audits code changes for security vulnerabilities and unsafe patterns."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-security-auditor"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/security-auditor"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "SQL Expert"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "SQL Expert"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "sql-expert"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/sql-expert"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:6b7791ac0ec94ce238227a5dfe2527361a9f05c800109c5b12a1f579e18051ae"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/sql-expert"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Writes, explains, and optimizes SQL queries against a schema."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-sql-expert"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/sql-expert"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "Test Writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "install"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "defaults"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "writes?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "peers?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "omakase?"
                              },
                              false
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "coding?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "Test Writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "registry"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "test-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "agent"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "1.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/test-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:54a8e4193fe6ff8c98cb06c8fe573cdb868eb5176abf450a9eaabca50d2aeeb5"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "profile-source"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "fathah/hermes-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9eac45a2beba230414b9bcf2041b5ff407d3c935"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/test-writer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "AGENT.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "Hermes Registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "hermes-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Writes focused unit and integration tests for existing code."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "hermes-test-writer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🧩"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/fathah/hermes-registry/tree/9eac45a2beba230414b9bcf2041b5ff407d3c935/agents/test-writer"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
