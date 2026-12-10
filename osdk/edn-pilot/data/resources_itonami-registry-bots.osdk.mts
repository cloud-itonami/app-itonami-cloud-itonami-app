// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/itonami-registry-bots.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/itonami-registry-bots.edn",
  "sourceSha256": "c8e1b22dc39a3c0c4e24a112a2e643ba70e7910aa3f5fc1e3fd93825befa246a",
  "artifactKind": "bots-registry",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ResourcesItonamiRegistryBotsRecord",
  "ResourcesItonamiRegistryBotsBotsItem"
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
    "occurrences": 19
  },
  {
    "ednKey": ":avatar",
    "keyKind": "keyword",
    "localName": "avatar",
    "osdkProperty": "avatar",
    "occurrences": 19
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
    "occurrences": 19
  },
  {
    "ednKey": ":browser?",
    "keyKind": "keyword",
    "localName": "browser?",
    "osdkProperty": "browser",
    "occurrences": 19
  },
  {
    "ednKey": ":checksum",
    "keyKind": "keyword",
    "localName": "checksum",
    "osdkProperty": "checksum",
    "occurrences": 19
  },
  {
    "ednKey": ":coding?",
    "keyKind": "keyword",
    "localName": "coding?",
    "osdkProperty": "coding",
    "occurrences": 19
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
    "occurrences": 19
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
    "occurrences": 19
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 19
  },
  {
    "ednKey": ":entry-url",
    "keyKind": "keyword",
    "localName": "entry-url",
    "osdkProperty": "entryUrl",
    "occurrences": 19
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 19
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
    "occurrences": 38
  },
  {
    "ednKey": ":install",
    "keyKind": "keyword",
    "localName": "install",
    "osdkProperty": "install",
    "occurrences": 19
  },
  {
    "ednKey": ":installed-surface",
    "keyKind": "keyword",
    "localName": "installed-surface",
    "osdkProperty": "installedSurface",
    "occurrences": 19
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 19
  },
  {
    "ednKey": ":omakase?",
    "keyKind": "keyword",
    "localName": "omakase?",
    "osdkProperty": "omakase",
    "occurrences": 19
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 38
  },
  {
    "ednKey": ":peers?",
    "keyKind": "keyword",
    "localName": "peers?",
    "osdkProperty": "peers",
    "occurrences": 19
  },
  {
    "ednKey": ":profile-checksum",
    "keyKind": "keyword",
    "localName": "profile-checksum",
    "osdkProperty": "profileChecksum",
    "occurrences": 6
  },
  {
    "ednKey": ":profile-commit",
    "keyKind": "keyword",
    "localName": "profile-commit",
    "osdkProperty": "profileCommit",
    "occurrences": 6
  },
  {
    "ednKey": ":profile-source",
    "keyKind": "keyword",
    "localName": "profile-source",
    "osdkProperty": "profileSource",
    "occurrences": 19
  },
  {
    "ednKey": ":registry",
    "keyKind": "keyword",
    "localName": "registry",
    "osdkProperty": "registry",
    "occurrences": 20
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 39
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 19
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 19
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
    "occurrences": 19
  },
  {
    "ednKey": ":type",
    "keyKind": "keyword",
    "localName": "type",
    "osdkProperty": "type",
    "occurrences": 19
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 19
  },
  {
    "ednKey": ":writes?",
    "keyKind": "keyword",
    "localName": "writes?",
    "osdkProperty": "writes",
    "occurrences": 19
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ResourcesItonamiRegistryBotsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#root",
      "schema": "cloud.itonami.app.itonami-registry-bots.v1",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":commit\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":generated\":\"2026-10-14T13:00:29.901609Z\",\":agents\":20,\":curated-elsewhere\":[\"abaki\"]}",
      "bots": "[{\":role\":\"cloud-itonami-app kotoba-native/amu compile 責任 bot\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"compiler\",\":registry\":{\":path\":\"profiles/compiler\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:36546abdea3085fc257ef2dd246e4926e4ec7ada2f720530ded7b9e7b032f6bb\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:659de0890d53a4746816db3f97a9aa760cbb2a75f1f2c93f0b086d6768d45aa6\",\":id\":\"compiler\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/compiler\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"cloud-itonami-app kotoba-native/amu compile 責任 bot — KIR parity gate の維持\",\":id\":\"compiler\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/compiler\"},{\":role\":\"Compute Allocation Observer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Compute Allocation Observer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"compute-allocation-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/compute-allocation-observer\",\":checksum\":\"sha256:bb6824aead1a5380bba05f7f84d6bf7fc9fbd35bccae949335e36b8288325a49\",\":source\":\"https://github.com/kotoba-lang/zap-proxy/tree/f0c18361293ddde8203f63e5786e5bb033b6429b\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/compute-allocation-observer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Observe compute constraints and propose one measured workload pilot.\\n使う場面: Observe compute constraints and propose one measured workload pilot.\\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication\",\":id\":\"compute-allocation-observer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/compute-allocation-observer\"},{\":role\":\"Fleet Health Auditor\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Fleet Health Auditor\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"fleet-health-auditor\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/fleet-health-auditor\",\":checksum\":\"sha256:deac62222893a4807c011ceae34a71cc4131cc41ca9756555575adc87bdd652f\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/fleet-health-auditor/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Inspect measured bot and cron health; propose one evidenced finding without editing other profiles.\\n使う場面: Bot or cron fleet health audit\\n使わない場面: Repairing or reassigning jobs without owner authorization\",\":id\":\"fleet-health-auditor\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/fleet-health-auditor\"},{\":role\":\"Independent Evidence Reviewer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Independent Evidence Reviewer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"independent-evidence-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/independent-evidence-reviewer\",\":checksum\":\"sha256:bcc913769e7a0a5629dbe62dd4f26a18bed135cfeb82abd7092fa7cf2deddb52\",\":source\":\"https://github.com/cloud-itonami/ao-repo-steward/tree/f7a3d69f6dd2fb5a5b47d822e62c940d0496396c\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/independent-evidence-reviewer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Review an actual diff against contracts and callers and report actionable regressions.\\n使う場面: Review an actual diff against contracts and callers and report actionable regressions.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"independent-evidence-reviewer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/independent-evidence-reviewer\"},{\":role\":\"itonami-eng\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"itonami-eng\",\":registry\":{\":path\":\"profiles/itonami-eng\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:a3e343a80cc95a381d8db64c1d31416fadb8c4dd779892c72711598ed6872432\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:aa9b45e7064d531867c7cf8be64a1cb1b62cc944d5a6cfd0fe628bd3ce9a3e94\",\":id\":\"itonami-eng\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-eng\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"itonami-eng — engineer for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.\",\":id\":\"itonami-eng\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-eng\"},{\":role\":\"itonami-po\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"itonami-po\",\":registry\":{\":path\":\"profiles/itonami-po\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:132ec87a47b848ed6a23fd8adef9a52f227fbfc73232ad4edf65c813c5a266f9\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:9da8f925fb1ad3d3e661e68ffe0a641c9261975a7fe52c89746a6626cae8090a\",\":id\":\"itonami-po\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-po\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"itonami-po — product owner for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.\",\":id\":\"itonami-po\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-po\"},{\":role\":\"itonami-qa\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"itonami-qa\",\":registry\":{\":path\":\"profiles/itonami-qa\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:d8058d88db235d27d863a60028bafa6bf8ea7a685137420495aaa2fad3f90497\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:ac9af8a9468f9e6aff2d6f326987f75aa5fadcafecad5a7b029747e0aa1a8aa0\",\":id\":\"itonami-qa\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-qa\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"itonami-qa — QA for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.\",\":id\":\"itonami-qa\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-qa\"},{\":role\":\"itonami-support\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"itonami-support\",\":registry\":{\":path\":\"profiles/itonami-support\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:f6f9f6fb2cc121e7b0402f5f4c34800bdba9f6f21ccd3afea84ab5fa03324e78\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:11839f47947fb6ecc2dddd3813e104baf3f82e71e9d26e8291ce06f1dae33c49\",\":id\":\"itonami-support\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-support\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"itonami-support — support for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.\",\":id\":\"itonami-support\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-support\"},{\":role\":\"Learning Material Author\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Learning Material Author\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"learning-material-author\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/learning-material-author\",\":checksum\":\"sha256:084fe3f0386a99e9b7e71b54aa60986d58a3c3ef37c515281d1bf0590559551b\",\":source\":\"https://github.com/cloud-itonami/ao-hiraku/tree/14d0369ada65c56a32ddb591cfb267a896117145\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/learning-material-author/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Prepare one sourced educational draft for designated owner review.\\n使う場面: Prepare one sourced educational draft for designated owner review.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"learning-material-author\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/learning-material-author\"},{\":role\":\"Physical AI Evidence Bot\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Physical AI Evidence Bot\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"physical-ai-evidence-bot\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/physical-ai-evidence-bot\",\":checksum\":\"sha256:4129d8a68d65c8258f709ac4c6ba62809b659e3b9fb4eb40394f2096cbf4a47f\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-isic-7020/tree/d12eac4c2b7b2e717f81a62bdd49017ab0526981\",\":effects\":[\"process\",\"filesystem-read\",\"optional-owner-authorized-code-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/physical-ai-evidence-bot/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Measure declared domain simulation cases and propose one evidence-based repository improvement.\\n使う場面: Domain-specific physical simulation evidence and bounded improvement\\n使わない場面: Live actuation or claims of hardware qualification\",\":id\":\"physical-ai-evidence-bot\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/physical-ai-evidence-bot\"},{\":role\":\"Provider Capability Observer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Provider Capability Observer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"provider-capability-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/provider-capability-observer\",\":checksum\":\"sha256:76951077541b34ca2f9f4d064af559ed0595b385219f3b034c928c9f0c9967f6\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/provider-capability-observer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Observe model capability changes against actual serving and modality receipts.\\n使う場面: Observe model capability changes against actual serving and modality receipts.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"provider-capability-observer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/provider-capability-observer\"},{\":role\":\"refactor\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"refactor\",\":registry\":{\":path\":\"profiles/refactor\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:785cd7581d790d3ba52240de97237718e9bd65f61c7af00707ba7fda7d6c4b8c\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:b2a4f36e2ad181f7995d875468df206a805061a4a44362e5a2a6045f7b2b5fcc\",\":id\":\"refactor\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"},\":profile-source\":{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/refactor\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"refactor — clj, cljc を kotoba に refactor するよ. jvm 依存を外して, amu, kotoba cli compile にするよ.\",\":id\":\"refactor\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/refactor\"},{\":role\":\"Repo Maturity Steward\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Repo Maturity Steward\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"repo-maturity-steward\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/repo-maturity-steward\",\":checksum\":\"sha256:efb40d8c8fb1b54d188a9d5ba38c8ae7e6623b6fb254349e42f33865bdb8b937\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/repo-maturity-steward/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Find one repository maturity gap from owner-generated evidence.\\n使う場面: Find one repository maturity gap from owner-generated evidence.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"repo-maturity-steward\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/repo-maturity-steward\"},{\":role\":\"Research Corpus Curator\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Research Corpus Curator\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"research-corpus-curator\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/research-corpus-curator\",\":checksum\":\"sha256:9887610e43d66b5b8f6ce3f153ba42f20b1bf04c843cd992eb7b64e46de41c03\",\":source\":\"https://github.com/cloud-itonami/loop-data-source/tree/7468f6517514146ad10cb38e8cdc5131282b60b7\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/research-corpus-curator/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Reconcile research source provenance and measured access without manufacturing joins.\\n使う場面: Reconcile research source provenance and measured access without manufacturing joins.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"research-corpus-curator\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/research-corpus-curator\"},{\":role\":\"Resident Business Observer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Resident Business Observer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"resident-business-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/resident-business-observer\",\":checksum\":\"sha256:47360078e02426fbbc929aa3f3ab993480f718da76bba18d00f5484153cbff35\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-isic-8121/tree/7445d3ce7f01fa2cfe5198ada2e52aadfcdb251a\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/resident-business-observer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\\n使う場面: Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication\",\":id\":\"resident-business-observer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/resident-business-observer\"},{\":role\":\"Scheduled Report Reviewer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Scheduled Report Reviewer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"scheduled-report-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/scheduled-report-reviewer\",\":checksum\":\"sha256:9e5693e2b1b1beced6f05d70b93f731d892d3108f0db119372e758208240f64c\",\":source\":\"https://github.com/kotoba-lang/codec-primitives/tree/a1cef880461d869e4ae2289c43e5f4da8e3e0f5e\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/scheduled-report-reviewer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Review delivered report claims against actual persisted output and independent evidence.\\n使う場面: Review delivered report claims against actual persisted output and independent evidence.\\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication\",\":id\":\"scheduled-report-reviewer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/scheduled-report-reviewer\"},{\":role\":\"Sealed Inbox Observer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Sealed Inbox Observer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"sealed-inbox-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/sealed-inbox-observer\",\":checksum\":\"sha256:5993fd4100ce0449d1efcfa88dc9c05e25e569af5dfd59233e3e0774d55702cd\",\":source\":\"https://github.com/cloud-itonami/app-mail-relay/tree/9de19c3f320442a8851beffef5d8c543cd875434\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/sealed-inbox-observer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Observe sealed relay delivery metadata within caller-authorized scope.\\n使う場面: Observe sealed relay delivery metadata within caller-authorized scope.\\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile\",\":id\":\"sealed-inbox-observer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/sealed-inbox-observer\"},{\":role\":\"Simulation Pin Reviewer\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Simulation Pin Reviewer\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"simulation-pin-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/simulation-pin-reviewer\",\":checksum\":\"sha256:4892dccff529b314f2ed2e6b2ee07fe346cbfd4892413112087bfb344a0d6435\",\":source\":\"https://github.com/cloud-itonami/suji/tree/3cde24cd3837e9c9146cd80bb270388b62ba4fc4\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/simulation-pin-reviewer/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Review reproducible model measurements and selective regression-pin break evidence.\\n使う場面: Review reproducible model measurements and selective regression-pin break evidence.\\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication\",\":id\":\"simulation-pin-reviewer\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/simulation-pin-reviewer\"},{\":role\":\"Source Ledger Curator\",\":install\":{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}},\":name\":\"Source Ledger Curator\",\":registry\":{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"source-ledger-curator\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/source-ledger-curator\",\":checksum\":\"sha256:a55c595da1cb80a5497aba78b39e0e8a4e1ef04723ada01ed64cf96cba094a96\",\":source\":\"https://github.com/cloud-itonami/yabai-actor/tree/3b653cf863d3801d97b4620ed41a8e4084493442\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]},\":profile-source\":{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/source-ledger-curator/templates/hermes\",\":file\":\"SOUL.md\"},\":author\":\"cloud-itonami\",\":installed-surface\":\"itonami-registry\",\":brief\":\"Curate bounded, source-attributed ledger observations with parse and identity receipts.\\n使う場面: Curate bounded, source-attributed ledger observations with parse and identity receipts.\\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication\",\":id\":\"source-ledger-curator\",\":avatar\":\"🧩\",\":entry-url\":\"https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/source-ledger-curator\"}]"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "compiler",
      "role": "cloud-itonami-app kotoba-native/amu compile 責任 bot",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "compiler",
      "registry": "{\":path\":\"profiles/compiler\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:36546abdea3085fc257ef2dd246e4926e4ec7ada2f720530ded7b9e7b032f6bb\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:659de0890d53a4746816db3f97a9aa760cbb2a75f1f2c93f0b086d6768d45aa6\",\":id\":\"compiler\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/compiler\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "cloud-itonami-app kotoba-native/amu compile 責任 bot — KIR parity gate の維持",
      "id": "compiler",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/compiler"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Compute Allocation Observer",
      "role": "Compute Allocation Observer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Compute Allocation Observer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"compute-allocation-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/compute-allocation-observer\",\":checksum\":\"sha256:bb6824aead1a5380bba05f7f84d6bf7fc9fbd35bccae949335e36b8288325a49\",\":source\":\"https://github.com/kotoba-lang/zap-proxy/tree/f0c18361293ddde8203f63e5786e5bb033b6429b\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/compute-allocation-observer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Observe compute constraints and propose one measured workload pilot.\n使う場面: Observe compute constraints and propose one measured workload pilot.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication",
      "id": "compute-allocation-observer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/compute-allocation-observer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Fleet Health Auditor",
      "role": "Fleet Health Auditor",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Fleet Health Auditor",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"fleet-health-auditor\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/fleet-health-auditor\",\":checksum\":\"sha256:deac62222893a4807c011ceae34a71cc4131cc41ca9756555575adc87bdd652f\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/fleet-health-auditor/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Inspect measured bot and cron health; propose one evidenced finding without editing other profiles.\n使う場面: Bot or cron fleet health audit\n使わない場面: Repairing or reassigning jobs without owner authorization",
      "id": "fleet-health-auditor",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/fleet-health-auditor"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Independent Evidence Reviewer",
      "role": "Independent Evidence Reviewer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Independent Evidence Reviewer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"independent-evidence-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/independent-evidence-reviewer\",\":checksum\":\"sha256:bcc913769e7a0a5629dbe62dd4f26a18bed135cfeb82abd7092fa7cf2deddb52\",\":source\":\"https://github.com/cloud-itonami/ao-repo-steward/tree/f7a3d69f6dd2fb5a5b47d822e62c940d0496396c\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/independent-evidence-reviewer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Review an actual diff against contracts and callers and report actionable regressions.\n使う場面: Review an actual diff against contracts and callers and report actionable regressions.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "independent-evidence-reviewer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/independent-evidence-reviewer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "itonami-eng",
      "role": "itonami-eng",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "itonami-eng",
      "registry": "{\":path\":\"profiles/itonami-eng\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:a3e343a80cc95a381d8db64c1d31416fadb8c4dd779892c72711598ed6872432\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:aa9b45e7064d531867c7cf8be64a1cb1b62cc944d5a6cfd0fe628bd3ce9a3e94\",\":id\":\"itonami-eng\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-eng\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "itonami-eng — engineer for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.",
      "id": "itonami-eng",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-eng"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "itonami-po",
      "role": "itonami-po",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "itonami-po",
      "registry": "{\":path\":\"profiles/itonami-po\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:132ec87a47b848ed6a23fd8adef9a52f227fbfc73232ad4edf65c813c5a266f9\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:9da8f925fb1ad3d3e661e68ffe0a641c9261975a7fe52c89746a6626cae8090a\",\":id\":\"itonami-po\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-po\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "itonami-po — product owner for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.",
      "id": "itonami-po",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-po"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "itonami-qa",
      "role": "itonami-qa",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "itonami-qa",
      "registry": "{\":path\":\"profiles/itonami-qa\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:d8058d88db235d27d863a60028bafa6bf8ea7a685137420495aaa2fad3f90497\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:ac9af8a9468f9e6aff2d6f326987f75aa5fadcafecad5a7b029747e0aa1a8aa0\",\":id\":\"itonami-qa\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-qa\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "itonami-qa — QA for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.",
      "id": "itonami-qa",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-qa"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "itonami-support",
      "role": "itonami-support",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "itonami-support",
      "registry": "{\":path\":\"profiles/itonami-support\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:f6f9f6fb2cc121e7b0402f5f4c34800bdba9f6f21ccd3afea84ab5fa03324e78\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:11839f47947fb6ecc2dddd3813e104baf3f82e71e9d26e8291ce06f1dae33c49\",\":id\":\"itonami-support\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/itonami-support\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "itonami-support — support for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform.",
      "id": "itonami-support",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-support"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Learning Material Author",
      "role": "Learning Material Author",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Learning Material Author",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"learning-material-author\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/learning-material-author\",\":checksum\":\"sha256:084fe3f0386a99e9b7e71b54aa60986d58a3c3ef37c515281d1bf0590559551b\",\":source\":\"https://github.com/cloud-itonami/ao-hiraku/tree/14d0369ada65c56a32ddb591cfb267a896117145\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/learning-material-author/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Prepare one sourced educational draft for designated owner review.\n使う場面: Prepare one sourced educational draft for designated owner review.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "learning-material-author",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/learning-material-author"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Physical AI Evidence Bot",
      "role": "Physical AI Evidence Bot",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Physical AI Evidence Bot",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"physical-ai-evidence-bot\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/physical-ai-evidence-bot\",\":checksum\":\"sha256:4129d8a68d65c8258f709ac4c6ba62809b659e3b9fb4eb40394f2096cbf4a47f\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-isic-7020/tree/d12eac4c2b7b2e717f81a62bdd49017ab0526981\",\":effects\":[\"process\",\"filesystem-read\",\"optional-owner-authorized-code-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/physical-ai-evidence-bot/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Measure declared domain simulation cases and propose one evidence-based repository improvement.\n使う場面: Domain-specific physical simulation evidence and bounded improvement\n使わない場面: Live actuation or claims of hardware qualification",
      "id": "physical-ai-evidence-bot",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/physical-ai-evidence-bot"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Provider Capability Observer",
      "role": "Provider Capability Observer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Provider Capability Observer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"provider-capability-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/provider-capability-observer\",\":checksum\":\"sha256:76951077541b34ca2f9f4d064af559ed0595b385219f3b034c928c9f0c9967f6\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/provider-capability-observer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Observe model capability changes against actual serving and modality receipts.\n使う場面: Observe model capability changes against actual serving and modality receipts.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "provider-capability-observer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/provider-capability-observer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[11]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "refactor",
      "role": "refactor",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "refactor",
      "registry": "{\":path\":\"profiles/refactor\",\":repository\":\"cloud-itonami/itonami-registry\",\":profile-commit\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":profile-checksum\":\"sha256-tree:785cd7581d790d3ba52240de97237718e9bd65f61c7af00707ba7fda7d6c4b8c\",\":type\":\"profile\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":checksum\":\"sha256:b2a4f36e2ad181f7995d875468df206a805061a4a44362e5a2a6045f7b2b5fcc\",\":id\":\"refactor\",\":effects\":[\"profile-install\"],\":version\":\"0.1.0\"}",
      "profileSource": "{\":repository\":\"cloud-itonami/cloud-itonami-app\",\":revision\":\"a2c2f7b2154a85f47a3923ffc04320614680f0da\",\":path\":\"hermes/profiles/refactor\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "refactor — clj, cljc を kotoba に refactor するよ. jvm 依存を外して, amu, kotoba cli compile にするよ.",
      "id": "refactor",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/refactor"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[12]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Repo Maturity Steward",
      "role": "Repo Maturity Steward",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Repo Maturity Steward",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"repo-maturity-steward\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/repo-maturity-steward\",\":checksum\":\"sha256:efb40d8c8fb1b54d188a9d5ba38c8ae7e6623b6fb254349e42f33865bdb8b937\",\":source\":\"https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/repo-maturity-steward/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Find one repository maturity gap from owner-generated evidence.\n使う場面: Find one repository maturity gap from owner-generated evidence.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "repo-maturity-steward",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/repo-maturity-steward"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[13]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Research Corpus Curator",
      "role": "Research Corpus Curator",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Research Corpus Curator",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"research-corpus-curator\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/research-corpus-curator\",\":checksum\":\"sha256:9887610e43d66b5b8f6ce3f153ba42f20b1bf04c843cd992eb7b64e46de41c03\",\":source\":\"https://github.com/cloud-itonami/loop-data-source/tree/7468f6517514146ad10cb38e8cdc5131282b60b7\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/research-corpus-curator/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Reconcile research source provenance and measured access without manufacturing joins.\n使う場面: Reconcile research source provenance and measured access without manufacturing joins.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "research-corpus-curator",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/research-corpus-curator"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[14]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Resident Business Observer",
      "role": "Resident Business Observer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Resident Business Observer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"resident-business-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/resident-business-observer\",\":checksum\":\"sha256:47360078e02426fbbc929aa3f3ab993480f718da76bba18d00f5484153cbff35\",\":source\":\"https://github.com/cloud-itonami/cloud-itonami-isic-8121/tree/7445d3ce7f01fa2cfe5198ada2e52aadfcdb251a\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/resident-business-observer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\n使う場面: Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication",
      "id": "resident-business-observer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/resident-business-observer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[15]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Scheduled Report Reviewer",
      "role": "Scheduled Report Reviewer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Scheduled Report Reviewer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"scheduled-report-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/scheduled-report-reviewer\",\":checksum\":\"sha256:9e5693e2b1b1beced6f05d70b93f731d892d3108f0db119372e758208240f64c\",\":source\":\"https://github.com/kotoba-lang/codec-primitives/tree/a1cef880461d869e4ae2289c43e5f4da8e3e0f5e\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/scheduled-report-reviewer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Review delivered report claims against actual persisted output and independent evidence.\n使う場面: Review delivered report claims against actual persisted output and independent evidence.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication",
      "id": "scheduled-report-reviewer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/scheduled-report-reviewer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[16]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Sealed Inbox Observer",
      "role": "Sealed Inbox Observer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Sealed Inbox Observer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"sealed-inbox-observer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/sealed-inbox-observer\",\":checksum\":\"sha256:5993fd4100ce0449d1efcfa88dc9c05e25e569af5dfd59233e3e0774d55702cd\",\":source\":\"https://github.com/cloud-itonami/app-mail-relay/tree/9de19c3f320442a8851beffef5d8c543cd875434\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/sealed-inbox-observer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Observe sealed relay delivery metadata within caller-authorized scope.\n使う場面: Observe sealed relay delivery metadata within caller-authorized scope.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile",
      "id": "sealed-inbox-observer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/sealed-inbox-observer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[17]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Simulation Pin Reviewer",
      "role": "Simulation Pin Reviewer",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Simulation Pin Reviewer",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"simulation-pin-reviewer\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/simulation-pin-reviewer\",\":checksum\":\"sha256:4892dccff529b314f2ed2e6b2ee07fe346cbfd4892413112087bfb344a0d6435\",\":source\":\"https://github.com/cloud-itonami/suji/tree/3cde24cd3837e9c9146cd80bb270388b62ba4fc4\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/simulation-pin-reviewer/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Review reproducible model measurements and selective regression-pin break evidence.\n使う場面: Review reproducible model measurements and selective regression-pin break evidence.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication",
      "id": "simulation-pin-reviewer",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/simulation-pin-reviewer"
    }
  },
  {
    "objectApiName": "ResourcesItonamiRegistryBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn#:bots[18]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-registry-bots.edn",
      "title": "Source Ledger Curator",
      "role": "Source Ledger Curator",
      "install": "{\":defaults\":{\":writes?\":false,\":browser?\":false,\":computer?\":false,\":peers?\":false,\":omakase?\":false,\":coding?\":false}}",
      "name": "Source Ledger Curator",
      "registry": "{\":repository\":\"cloud-itonami/itonami-registry\",\":id\":\"source-ledger-curator\",\":type\":\"agent\",\":version\":\"0.1.0\",\":path\":\"agents/source-ledger-curator\",\":checksum\":\"sha256:a55c595da1cb80a5497aba78b39e0e8a4e1ef04723ada01ed64cf96cba094a96\",\":source\":\"https://github.com/cloud-itonami/yabai-actor/tree/3b653cf863d3801d97b4620ed41a8e4084493442\",\":effects\":[\"filesystem-read\",\"optional-authorized-artifact-write\"]}",
      "profileSource": "{\":repository\":\"cloud-itonami/itonami-registry\",\":revision\":\"e61933f890031ff8f535950a94a7a1adb7845812\",\":path\":\"agents/source-ledger-curator/templates/hermes\",\":file\":\"SOUL.md\"}",
      "author": "cloud-itonami",
      "installedSurface": "itonami-registry",
      "brief": "Curate bounded, source-attributed ledger observations with parse and identity receipts.\n使う場面: Curate bounded, source-attributed ledger observations with parse and identity receipts.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication",
      "id": "source-ledger-curator",
      "avatar": "🧩",
      "entryUrl": "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/source-ledger-curator"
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
              "cloud-itonami/itonami-registry"
            ],
            [
              {
                "$edn": "kw",
                "name": "commit"
              },
              "e61933f890031ff8f535950a94a7a1adb7845812"
            ],
            [
              {
                "$edn": "kw",
                "name": "generated"
              },
              "2026-10-14T13:00:29.901609Z"
            ],
            [
              {
                "$edn": "kw",
                "name": "agents"
              },
              20
            ],
            [
              {
                "$edn": "kw",
                "name": "curated-elsewhere"
              },
              {
                "$edn": "vec",
                "items": [
                  "abaki"
                ]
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
                  "cloud-itonami-app kotoba-native/amu compile 責任 bot"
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
                  "compiler"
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
                          "name": "path"
                        },
                        "profiles/compiler"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:36546abdea3085fc257ef2dd246e4926e4ec7ada2f720530ded7b9e7b032f6bb"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:659de0890d53a4746816db3f97a9aa760cbb2a75f1f2c93f0b086d6768d45aa6"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "compiler"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/compiler"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "cloud-itonami-app kotoba-native/amu compile 責任 bot — KIR parity gate の維持"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "compiler"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/compiler"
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
                  "Compute Allocation Observer"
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
                  "Compute Allocation Observer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "compute-allocation-observer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/compute-allocation-observer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:bb6824aead1a5380bba05f7f84d6bf7fc9fbd35bccae949335e36b8288325a49"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/kotoba-lang/zap-proxy/tree/f0c18361293ddde8203f63e5786e5bb033b6429b"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/compute-allocation-observer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Observe compute constraints and propose one measured workload pilot.\n使う場面: Observe compute constraints and propose one measured workload pilot.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "compute-allocation-observer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/compute-allocation-observer"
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
                  "Fleet Health Auditor"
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
                  "Fleet Health Auditor"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "fleet-health-auditor"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/fleet-health-auditor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:deac62222893a4807c011ceae34a71cc4131cc41ca9756555575adc87bdd652f"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/fleet-health-auditor/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Inspect measured bot and cron health; propose one evidenced finding without editing other profiles.\n使う場面: Bot or cron fleet health audit\n使わない場面: Repairing or reassigning jobs without owner authorization"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "fleet-health-auditor"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/fleet-health-auditor"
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
                  "Independent Evidence Reviewer"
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
                  "Independent Evidence Reviewer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "independent-evidence-reviewer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/independent-evidence-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:bcc913769e7a0a5629dbe62dd4f26a18bed135cfeb82abd7092fa7cf2deddb52"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/ao-repo-steward/tree/f7a3d69f6dd2fb5a5b47d822e62c940d0496396c"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/independent-evidence-reviewer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Review an actual diff against contracts and callers and report actionable regressions.\n使う場面: Review an actual diff against contracts and callers and report actionable regressions.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "independent-evidence-reviewer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/independent-evidence-reviewer"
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
                  "itonami-eng"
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
                  "itonami-eng"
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
                          "name": "path"
                        },
                        "profiles/itonami-eng"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:a3e343a80cc95a381d8db64c1d31416fadb8c4dd779892c72711598ed6872432"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:aa9b45e7064d531867c7cf8be64a1cb1b62cc944d5a6cfd0fe628bd3ce9a3e94"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "itonami-eng"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/itonami-eng"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "itonami-eng — engineer for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "itonami-eng"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-eng"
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
                  "itonami-po"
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
                  "itonami-po"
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
                          "name": "path"
                        },
                        "profiles/itonami-po"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:132ec87a47b848ed6a23fd8adef9a52f227fbfc73232ad4edf65c813c5a266f9"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:9da8f925fb1ad3d3e661e68ffe0a641c9261975a7fe52c89746a6626cae8090a"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "itonami-po"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/itonami-po"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "itonami-po — product owner for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "itonami-po"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-po"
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
                  "itonami-qa"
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
                  "itonami-qa"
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
                          "name": "path"
                        },
                        "profiles/itonami-qa"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:d8058d88db235d27d863a60028bafa6bf8ea7a685137420495aaa2fad3f90497"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:ac9af8a9468f9e6aff2d6f326987f75aa5fadcafecad5a7b029747e0aa1a8aa0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "itonami-qa"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/itonami-qa"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "itonami-qa — QA for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "itonami-qa"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-qa"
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
                  "itonami-support"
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
                  "itonami-support"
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
                          "name": "path"
                        },
                        "profiles/itonami-support"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:f6f9f6fb2cc121e7b0402f5f4c34800bdba9f6f21ccd3afea84ab5fa03324e78"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:11839f47947fb6ecc2dddd3813e104baf3f82e71e9d26e8291ce06f1dae33c49"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "itonami-support"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/itonami-support"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "itonami-support — support for itonami.cloud — itonami.cloud is L3 business operator — SaaS across every industry/occupation, plus an investment platform."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "itonami-support"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/itonami-support"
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
                  "Learning Material Author"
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
                  "Learning Material Author"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "learning-material-author"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/learning-material-author"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:084fe3f0386a99e9b7e71b54aa60986d58a3c3ef37c515281d1bf0590559551b"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/ao-hiraku/tree/14d0369ada65c56a32ddb591cfb267a896117145"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/learning-material-author/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Prepare one sourced educational draft for designated owner review.\n使う場面: Prepare one sourced educational draft for designated owner review.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "learning-material-author"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/learning-material-author"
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
                  "Physical AI Evidence Bot"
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
                  "Physical AI Evidence Bot"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "physical-ai-evidence-bot"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/physical-ai-evidence-bot"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:4129d8a68d65c8258f709ac4c6ba62809b659e3b9fb4eb40394f2096cbf4a47f"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-isic-7020/tree/d12eac4c2b7b2e717f81a62bdd49017ab0526981"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "process",
                            "filesystem-read",
                            "optional-owner-authorized-code-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/physical-ai-evidence-bot/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Measure declared domain simulation cases and propose one evidence-based repository improvement.\n使う場面: Domain-specific physical simulation evidence and bounded improvement\n使わない場面: Live actuation or claims of hardware qualification"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "physical-ai-evidence-bot"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/physical-ai-evidence-bot"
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
                  "Provider Capability Observer"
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
                  "Provider Capability Observer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "provider-capability-observer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/provider-capability-observer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:76951077541b34ca2f9f4d064af559ed0595b385219f3b034c928c9f0c9967f6"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/provider-capability-observer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Observe model capability changes against actual serving and modality receipts.\n使う場面: Observe model capability changes against actual serving and modality receipts.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "provider-capability-observer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/provider-capability-observer"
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
                  "refactor"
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
                  "refactor"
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
                          "name": "path"
                        },
                        "profiles/refactor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repository"
                        },
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-commit"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "profile-checksum"
                        },
                        "sha256-tree:785cd7581d790d3ba52240de97237718e9bd65f61c7af00707ba7fda7d6c4b8c"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        "profile"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-app/tree/a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:b2a4f36e2ad181f7995d875468df206a805061a4a44362e5a2a6045f7b2b5fcc"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "refactor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "profile-install"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "version"
                        },
                        "0.1.0"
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
                        "cloud-itonami/cloud-itonami-app"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "a2c2f7b2154a85f47a3923ffc04320614680f0da"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/refactor"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "refactor — clj, cljc を kotoba に refactor するよ. jvm 依存を外して, amu, kotoba cli compile にするよ."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "refactor"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/profiles/refactor"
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
                  "Repo Maturity Steward"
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
                  "Repo Maturity Steward"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "repo-maturity-steward"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/repo-maturity-steward"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:efb40d8c8fb1b54d188a9d5ba38c8ae7e6623b6fb254349e42f33865bdb8b937"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/ao-bot-fleet/tree/b6120bb7214ac92b14e81c865c34048b14e5f762"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/repo-maturity-steward/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Find one repository maturity gap from owner-generated evidence.\n使う場面: Find one repository maturity gap from owner-generated evidence.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "repo-maturity-steward"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/repo-maturity-steward"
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
                  "Research Corpus Curator"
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
                  "Research Corpus Curator"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "research-corpus-curator"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/research-corpus-curator"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:9887610e43d66b5b8f6ce3f153ba42f20b1bf04c843cd992eb7b64e46de41c03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/loop-data-source/tree/7468f6517514146ad10cb38e8cdc5131282b60b7"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/research-corpus-curator/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Reconcile research source provenance and measured access without manufacturing joins.\n使う場面: Reconcile research source provenance and measured access without manufacturing joins.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "research-corpus-curator"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/research-corpus-curator"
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
                  "Resident Business Observer"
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
                  "Resident Business Observer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "resident-business-observer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/resident-business-observer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:47360078e02426fbbc929aa3f3ab993480f718da76bba18d00f5484153cbff35"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/cloud-itonami-isic-8121/tree/7445d3ce7f01fa2cfe5198ada2e52aadfcdb251a"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/resident-business-observer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\n使う場面: Observe resident bot/assignment/activity state without changing lifecycle or spend capacity.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "resident-business-observer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/resident-business-observer"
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
                  "Scheduled Report Reviewer"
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
                  "Scheduled Report Reviewer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "scheduled-report-reviewer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/scheduled-report-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:9e5693e2b1b1beced6f05d70b93f731d892d3108f0db119372e758208240f64c"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/kotoba-lang/codec-primitives/tree/a1cef880461d869e4ae2289c43e5f4da8e3e0f5e"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/scheduled-report-reviewer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Review delivered report claims against actual persisted output and independent evidence.\n使う場面: Review delivered report claims against actual persisted output and independent evidence.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "scheduled-report-reviewer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/scheduled-report-reviewer"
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
                  "Sealed Inbox Observer"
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
                  "Sealed Inbox Observer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "sealed-inbox-observer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/sealed-inbox-observer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:5993fd4100ce0449d1efcfa88dc9c05e25e569af5dfd59233e3e0774d55702cd"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/app-mail-relay/tree/9de19c3f320442a8851beffef5d8c543cd875434"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/sealed-inbox-observer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Observe sealed relay delivery metadata within caller-authorized scope.\n使う場面: Observe sealed relay delivery metadata within caller-authorized scope.\n使わない場面: Automatic activation, publication, policy changes or overwriting an existing profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "sealed-inbox-observer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/sealed-inbox-observer"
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
                  "Simulation Pin Reviewer"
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
                  "Simulation Pin Reviewer"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "simulation-pin-reviewer"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/simulation-pin-reviewer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:4892dccff529b314f2ed2e6b2ee07fe346cbfd4892413112087bfb344a0d6435"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/suji/tree/3cde24cd3837e9c9146cd80bb270388b62ba4fc4"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/simulation-pin-reviewer/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Review reproducible model measurements and selective regression-pin break evidence.\n使う場面: Review reproducible model measurements and selective regression-pin break evidence.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "simulation-pin-reviewer"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/simulation-pin-reviewer"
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
                  "Source Ledger Curator"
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
                  "Source Ledger Curator"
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "source-ledger-curator"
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
                        "0.1.0"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/source-ledger-curator"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "checksum"
                        },
                        "sha256:a55c595da1cb80a5497aba78b39e0e8a4e1ef04723ada01ed64cf96cba094a96"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "source"
                        },
                        "https://github.com/cloud-itonami/yabai-actor/tree/3b653cf863d3801d97b4620ed41a8e4084493442"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "effects"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "filesystem-read",
                            "optional-authorized-artifact-write"
                          ]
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
                        "cloud-itonami/itonami-registry"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "e61933f890031ff8f535950a94a7a1adb7845812"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "agents/source-ledger-curator/templates/hermes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "file"
                        },
                        "SOUL.md"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "cloud-itonami"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "itonami-registry"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "Curate bounded, source-attributed ledger observations with parse and identity receipts.\n使う場面: Curate bounded, source-attributed ledger observations with parse and identity receipts.\n使わない場面: Automatic profile activation, owner-state transition or unapproved publication"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "source-ledger-curator"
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
                  "https://github.com/cloud-itonami/itonami-registry/tree/e61933f890031ff8f535950a94a7a1adb7845812/agents/source-ledger-curator"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
