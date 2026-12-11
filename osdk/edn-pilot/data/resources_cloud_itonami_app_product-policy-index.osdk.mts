// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/cloud/itonami/app/product-policy-index.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/cloud/itonami/app/product-policy-index.edn",
  "sourceSha256": "5ffbe2be6f7c2378367d3135c92457e60f4470daa8be4b171501eb7de476a4e8",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppProductPolicyIndexRecord",
  "AppProductPolicyIndexSharedItonamiCoresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":additional-exports",
    "keyKind": "keyword",
    "localName": "additional-exports",
    "osdkProperty": "additionalExports",
    "occurrences": 1
  },
  {
    "ednKey": ":admit-result-codes",
    "keyKind": "keyword",
    "localName": "admit-result-codes",
    "osdkProperty": "admitResultCodes",
    "occurrences": 7
  },
  {
    "ednKey": ":argument-records",
    "keyKind": "keyword",
    "localName": "argument-records",
    "osdkProperty": "argumentRecords",
    "occurrences": 3
  },
  {
    "ednKey": ":awai-app-admission",
    "keyKind": "keyword",
    "localName": "awai-app-admission",
    "osdkProperty": "awaiAppAdmission",
    "occurrences": 1
  },
  {
    "ednKey": ":awai-current-ref",
    "keyKind": "keyword",
    "localName": "awai-current-ref",
    "osdkProperty": "awaiCurrentRef",
    "occurrences": 1
  },
  {
    "ednKey": ":benchmark-runtime",
    "keyKind": "keyword",
    "localName": "benchmark-runtime",
    "osdkProperty": "benchmarkRuntime",
    "occurrences": 1
  },
  {
    "ednKey": ":comparison",
    "keyKind": "keyword",
    "localName": "comparison",
    "osdkProperty": "comparison",
    "occurrences": 1
  },
  {
    "ednKey": ":compiler",
    "keyKind": "keyword",
    "localName": "compiler",
    "osdkProperty": "compiler",
    "occurrences": 1
  },
  {
    "ednKey": ":core",
    "keyKind": "keyword",
    "localName": "core",
    "osdkProperty": "core",
    "occurrences": 12
  },
  {
    "ednKey": ":description",
    "keyKind": "keyword",
    "localName": "description",
    "osdkProperty": "description",
    "occurrences": 1
  },
  {
    "ednKey": ":descriptor",
    "keyKind": "keyword",
    "localName": "descriptor",
    "osdkProperty": "descriptor",
    "occurrences": 7
  },
  {
    "ednKey": ":domains",
    "keyKind": "keyword",
    "localName": "domains",
    "osdkProperty": "domains",
    "occurrences": 1
  },
  {
    "ednKey": ":driver",
    "keyKind": "keyword",
    "localName": "driver",
    "osdkProperty": "driver",
    "occurrences": 8
  },
  {
    "ednKey": ":empty-driver",
    "keyKind": "keyword",
    "localName": "empty-driver",
    "osdkProperty": "emptyDriver",
    "occurrences": 8
  },
  {
    "ednKey": ":export",
    "keyKind": "keyword",
    "localName": "export",
    "osdkProperty": "export",
    "occurrences": 11
  },
  {
    "ednKey": ":exports",
    "keyKind": "keyword",
    "localName": "exports",
    "osdkProperty": "exports",
    "occurrences": 2
  },
  {
    "ednKey": ":field-abi",
    "keyKind": "keyword",
    "localName": "field-abi",
    "osdkProperty": "fieldAbi",
    "occurrences": 7
  },
  {
    "ednKey": ":finish-install-admission-code",
    "keyKind": "keyword",
    "localName": "finish-install-admission-code",
    "osdkProperty": "finishInstallAdmissionCode",
    "occurrences": 1
  },
  {
    "ednKey": ":input-abi",
    "keyKind": "keyword",
    "localName": "input-abi",
    "osdkProperty": "inputAbi",
    "occurrences": 8
  },
  {
    "ednKey": ":input-record",
    "keyKind": "keyword",
    "localName": "input-record",
    "osdkProperty": "inputRecord",
    "occurrences": 2
  },
  {
    "ednKey": ":measured-source-match",
    "keyKind": "keyword",
    "localName": "measured-source-match",
    "osdkProperty": "measuredSourceMatch",
    "occurrences": 8
  },
  {
    "ednKey": ":migration-state",
    "keyKind": "keyword",
    "localName": "migration-state",
    "osdkProperty": "migrationState",
    "occurrences": 1
  },
  {
    "ednKey": ":pass-result-codes",
    "keyKind": "keyword",
    "localName": "pass-result-codes",
    "osdkProperty": "passResultCodes",
    "occurrences": 1
  },
  {
    "ednKey": ":product-repository-integration",
    "keyKind": "keyword",
    "localName": "product-repository-integration",
    "osdkProperty": "productRepositoryIntegration",
    "occurrences": 1
  },
  {
    "ednKey": ":production-chain-profile",
    "keyKind": "keyword",
    "localName": "production-chain-profile",
    "osdkProperty": "productionChainProfile",
    "occurrences": 1
  },
  {
    "ednKey": ":publication-state",
    "keyKind": "keyword",
    "localName": "publication-state",
    "osdkProperty": "publicationState",
    "occurrences": 1
  },
  {
    "ednKey": ":release-state",
    "keyKind": "keyword",
    "localName": "release-state",
    "osdkProperty": "releaseState",
    "occurrences": 1
  },
  {
    "ednKey": ":resolve-admission-code",
    "keyKind": "keyword",
    "localName": "resolve-admission-code",
    "osdkProperty": "resolveAdmissionCode",
    "occurrences": 1
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 2
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":selfhost-browser-target",
    "keyKind": "keyword",
    "localName": "selfhost-browser-target",
    "osdkProperty": "selfhostBrowserTarget",
    "occurrences": 1
  },
  {
    "ednKey": ":shared-host-domains",
    "keyKind": "keyword",
    "localName": "shared-host-domains",
    "osdkProperty": "sharedHostDomains",
    "occurrences": 1
  },
  {
    "ednKey": ":shared-itonami-cores",
    "keyKind": "keyword",
    "localName": "shared-itonami-cores",
    "osdkProperty": "sharedItonamiCores",
    "occurrences": 1
  },
  {
    "ednKey": ":shared-policies",
    "keyKind": "keyword",
    "localName": "shared-policies",
    "osdkProperty": "sharedPolicies",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 10
  },
  {
    "ednKey": ":source-provenance",
    "keyKind": "keyword",
    "localName": "source-provenance",
    "osdkProperty": "sourceProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 2
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 1
  },
  {
    "ednKey": ":verified-current-ref?",
    "keyKind": "keyword",
    "localName": "verified-current-ref?",
    "osdkProperty": "verifiedCurrentRef",
    "occurrences": 1
  },
  {
    "ednKey": "aozora.app",
    "keyKind": "string",
    "localName": "aozora.app",
    "osdkProperty": "aozoraApp",
    "occurrences": 1
  },
  {
    "ednKey": "awai.network",
    "keyKind": "string",
    "localName": "awai.network",
    "osdkProperty": "awaiNetwork",
    "occurrences": 1
  },
  {
    "ednKey": "babiniku.net",
    "keyKind": "string",
    "localName": "babiniku.net",
    "osdkProperty": "babinikuNet",
    "occurrences": 1
  },
  {
    "ednKey": "isekai.network",
    "keyKind": "string",
    "localName": "isekai.network",
    "osdkProperty": "isekaiNetwork",
    "occurrences": 1
  },
  {
    "ednKey": "itonami.app",
    "keyKind": "string",
    "localName": "itonami.app",
    "osdkProperty": "itonamiApp",
    "occurrences": 1
  },
  {
    "ednKey": "itonami.cloud",
    "keyKind": "string",
    "localName": "itonami.cloud",
    "osdkProperty": "itonamiCloud",
    "occurrences": 1
  },
  {
    "ednKey": "murakumo.cloud",
    "keyKind": "string",
    "localName": "murakumo.cloud",
    "osdkProperty": "murakumoCloud",
    "occurrences": 1
  },
  {
    "ednKey": "oppai.fans",
    "keyKind": "string",
    "localName": "oppai.fans",
    "osdkProperty": "oppaiFans",
    "occurrences": 1
  },
  {
    "ednKey": "shinshi.club",
    "keyKind": "string",
    "localName": "shinshi.club",
    "osdkProperty": "shinshiClub",
    "occurrences": 1
  },
  {
    "ednKey": "transfer-amount-limit-code",
    "keyKind": "symbol",
    "localName": "transfer-amount-limit-code",
    "osdkProperty": "transferAmountLimitCode",
    "occurrences": 1
  },
  {
    "ednKey": "x402.nexus",
    "keyKind": "string",
    "localName": "x402.nexus",
    "osdkProperty": "x402Nexus",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppProductPolicyIndexRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#root",
      "schema": "itonami.app.product-policy-index.v1",
      "publicationState": ":source-staging-only",
      "sourceProvenance": ":copied-from-selfhost-benchmark-workspaces",
      "productRepositoryIntegration": ":pending",
      "description": "Policy-core source index for the first external-domain cohort; not a signed app release or domain binding.",
      "benchmarkRuntime": "{\":compiler\":\":amu-selfhost\",\":target\":\":aarch64-macos\",\":comparison\":\":warmed-javascript-reference\"}",
      "selfhostBrowserTarget": ":unsupported",
      "productionChainProfile": ":uncreated",
      "domains": "{\"murakumo.cloud\":{\":core\":\":murakumo-bid-admission\",\":source\":\"cloud_murakumo/compute_market_admission.kotoba\",\":driver\":\"bench/products/compute_market_admission_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/compute_market_admission_selfhost_empty_driver.kotoba\",\":export\":\"bid-admission-code\",\":input-abi\":[\":i64\",\":i64\",\":i64\"],\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"},\"aozora.app\":{\":core\":\":aozora-biscuit-authorization\",\":source\":\"aozora/pds/agent_biscuit_admission_core.kotoba\",\":driver\":\"bench/products/aozora_agent_biscuit_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/aozora_agent_biscuit_selfhost_empty_driver.kotoba\",\":export\":\"authorize-op-code\",\":input-abi\":[[\":ref\",\":aozora/authorization-input\"]],\":input-record\":{\":descriptor\":[\":record\",\":aozora/authorization-input\",[[\":repo-post\",\":i64\"],[\":repo-write\",\":i64\"],[\":account-bind\",\":i64\"],[\":op-code\",\":i64\"],[\":repo-match\",\":i64\"],[\":collection-code\",\":i64\"]]],\":field-abi\":[\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\"]},\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"},\"oppai.fans\":{\":core\":\":oppai-challenge-window\",\":source\":\"oppai/gen/challenge_window_core.kotoba\",\":driver\":\"bench/products/oppai_challenge_window_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/oppai_challenge_window_selfhost_empty_driver.kotoba\",\":export\":\"challenge-window-code\",\":input-abi\":[\":i64\",\":i64\",\":i64\"],\":admit-result-codes\":[1],\":measured-source-match\":\":exact\"},\"isekai.network\":{\":core\":\":isekai-publish-admission\",\":source\":\"isekai/moderation/publish_admission_core.kotoba\",\":driver\":\"bench/products/isekai_publish_admission_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/isekai_publish_admission_selfhost_empty_driver.kotoba\",\":export\":\"publish-admission-code\",\":input-abi\":[\":i64\"],\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"},\"babiniku.net\":{\":core\":\":babiniku-proposal-governor\",\":source\":\"babiniku/governor_core.kotoba\",\":driver\":\"bench/products/babiniku_governor_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/babiniku_governor_selfhost_empty_driver.kotoba\",\":export\":\"review-turn-code\",\":input-abi\":[\":i64\",\":i64\",\":i64\",\":i64\"],\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"},\"x402.nexus\":{\":core\":\":x402-transfer-preflight\",\":source\":\"nexus/wallet/transfer_preflight_core.kotoba\",\":driver\":\"bench/products/x402_transfer_preflight_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/x402_transfer_preflight_selfhost_empty_driver.kotoba\",\":export\":\"transfer-verdict-code\",\":additional-exports\":{\"transfer-amount-limit-code\":[\":i64\",\":i64\",\":i64\",\":i64\"]},\":input-abi\":[[\":ref\",\":nexus/transfer-preflight-input\"]],\":input-record\":{\":descriptor\":[\":record\",\":nexus/transfer-preflight-input\",[[\":principal-valid\",\":i64\"],[\":wallet-scope-valid\",\":i64\"],[\":grant-active\",\":i64\"],[\":request-valid\",\":i64\"],[\":recipient-allowed\",\":i64\"],[\":budget-available\",\":i64\"],[\":amount\",\":i64\"],[\":per-transfer\",\":i64\"],[\":used\",\":i64\"],[\":daily\",\":i64\"]]],\":field-abi\":[\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\",\":i64\"]},\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"},\"shinshi.club\":{\":core\":\":shinshi-video-black-frame\",\":source\":\"shinshi/common/video_black_frame_core.kotoba\",\":driver\":\"bench/products/shinshi_video_black_frame_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/shinshi_video_black_frame_selfhost_empty_driver.kotoba\",\":export\":\"black-frame-code\",\":input-abi\":[\":i64\",\":i64\"],\":pass-result-codes\":[0],\":measured-source-match\":\":exact\"},\"awai.network\":{\":core\":\":awai-network-chat-admission\",\":source\":\"awai/apex/chat_admission_core.kotoba\",\":driver\":\"bench/products/awai_apex_chat_admission_selfhost_driver.kotoba\",\":empty-driver\":\"bench/products/awai_apex_chat_admission_selfhost_empty_driver.kotoba\",\":export\":\"chat-admission-code\",\":input-abi\":[\":i64\",\":i64\",\":i64\"],\":admit-result-codes\":[0],\":measured-source-match\":\":exact\"}}",
      "sharedPolicies": "{\":awai-app-admission\":{\":core\":\":awai-app-admission\",\":exports\":{\":resolve-admission-code\":{\":export\":\"resolve-admission-code\",\":argument-records\":[{\":descriptor\":[\":record\",\":awai-app-admission/resolve\",[[\":dns-proof-fresh\",\":bool\"],[\":amano-state\",\":i64\"]]],\":field-abi\":[\":bool\",\":i64\"]}]},\":finish-install-admission-code\":{\":export\":\"finish-install-admission-code\",\":argument-records\":[{\":descriptor\":[\":record\",\":awai-app-admission/finish-install\",[[\":prepared\",\":bool\"],[\":install-lock-valid\",\":bool\"],[\":runtime-inputs-valid\",\":bool\"],[\":clock-valid\",\":bool\"],[\":dns-proof-valid\",\":bool\"],[\":amano-state\",\":i64\"],[\":content-complete\",\":bool\"],[\":capabilities-approved\",\":bool\"]]],\":field-abi\":[\":bool\",\":bool\",\":bool\",\":bool\",\":bool\",\":i64\",\":bool\",\":bool\"]}]}}},\":awai-current-ref\":{\":core\":\":awai-current-ref\",\":exports\":{\":verified-current-ref?\":{\":export\":\"verified-current-ref?\",\":argument-records\":[{\":descriptor\":[\":record\",\":awai-current-ref/proof\",[[\":trust\",\":string\"],[\":decision-verified\",\":bool\"],[\":profile-id\",\":string\"],[\":chain-id\",\":string\"],[\":genesis-hash\",\":string\"],[\":validator-set-id\",\":string\"],[\":quorum-policy-id\",\":string\"],[\":reference\",\":string\"],[\":head-cid\",\":string\"],[\":challenge\",\":string\"],[\":current\",\":bool\"],[\":quorum-read-verified\",\":bool\"],[\":current-read-proof-present\",\":bool\"],[\":finality-proof-verified\",\":bool\"],[\":finalized-event-cid\",\":string\"],[\":finality-proof-present\",\":bool\"],[\":observed-at\",\":i64\"],[\":expires-at\",\":i64\"],[\":signature-valid\",\":bool\"]]],\":field-abi\":[\":string\",\":bool\",\":string\",\":string\",\":string\",\":string\",\":string\",\":string\",\":string\",\":string\",\":bool\",\":bool\",\":bool\",\":bool\",\":string\",\":bool\",\":i64\",\":i64\",\":bool\"]},{\":descriptor\":[\":record\",\":awai-current-ref/profile\",[[\":profile-id\",\":string\"],[\":chain-id\",\":string\"],[\":genesis-hash\",\":string\"],[\":validator-set-id\",\":string\"],[\":quorum-policy-id\",\":string\"]]],\":field-abi\":[\":string\",\":string\",\":string\",\":string\",\":string\"]},{\":descriptor\":[\":record\",\":awai-current-ref/request\",[[\":expected-ref\",\":string\"],[\":expected-head-cid\",\":string\"],[\":expected-challenge\",\":string\"],[\":now-ms\",\":i64\"]]],\":field-abi\":[\":string\",\":string\",\":string\",\":i64\"]}]}}}}",
      "sharedHostDomains": "{\"itonami.app\":{\":role\":\":common-app-host\",\":release-state\":\":unmerged\"},\"itonami.cloud\":{\":role\":\":existing-host-surface\",\":migration-state\":\":service-inventory-pending\"}}",
      "sharedItonamiCores": "[{\":core\":\":awai-app-admission\",\":source\":\"cloud/itonami/app/awai_app_admission_core.kotoba\",\":state\":\":shared-host-source\"},{\":core\":\":awai-current-ref\",\":source\":\"cloud/itonami/app/awai_current_ref_core.kotoba\",\":state\":\":shared-host-source\"}]"
    }
  },
  {
    "objectApiName": "AppProductPolicyIndexSharedItonamiCoresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#:shared-itonami-cores[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#:shared-itonami-cores[0]",
      "core": ":awai-app-admission",
      "source": "cloud/itonami/app/awai_app_admission_core.kotoba",
      "state": ":shared-host-source"
    }
  },
  {
    "objectApiName": "AppProductPolicyIndexSharedItonamiCoresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#:shared-itonami-cores[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/product-policy-index.edn#:shared-itonami-cores[1]",
      "core": ":awai-current-ref",
      "source": "cloud/itonami/app/awai_current_ref_core.kotoba",
      "state": ":shared-host-source"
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
        "itonami.app.product-policy-index.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "publication-state"
        },
        {
          "$edn": "kw",
          "name": "source-staging-only"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source-provenance"
        },
        {
          "$edn": "kw",
          "name": "copied-from-selfhost-benchmark-workspaces"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "product-repository-integration"
        },
        {
          "$edn": "kw",
          "name": "pending"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "description"
        },
        "Policy-core source index for the first external-domain cohort; not a signed app release or domain binding."
      ],
      [
        {
          "$edn": "kw",
          "name": "benchmark-runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "compiler"
              },
              {
                "$edn": "kw",
                "name": "amu-selfhost"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "target"
              },
              {
                "$edn": "kw",
                "name": "aarch64-macos"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "comparison"
              },
              {
                "$edn": "kw",
                "name": "warmed-javascript-reference"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "selfhost-browser-target"
        },
        {
          "$edn": "kw",
          "name": "unsupported"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "production-chain-profile"
        },
        {
          "$edn": "kw",
          "name": "uncreated"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "domains"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "murakumo.cloud",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-bid-admission"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "cloud_murakumo/compute_market_admission.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/compute_market_admission_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/compute_market_admission_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "bid-admission-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "aozora.app",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "aozora-biscuit-authorization"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "aozora/pds/agent_biscuit_admission_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/aozora_agent_biscuit_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/aozora_agent_biscuit_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "authorize-op-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "name": "ref"
                            },
                            {
                              "$edn": "kw",
                              "ns": "aozora",
                              "name": "authorization-input"
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-record"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "descriptor"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "record"
                              },
                              {
                                "$edn": "kw",
                                "ns": "aozora",
                                "name": "authorization-input"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "repo-post"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "repo-write"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "account-bind"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "op-code"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "repo-match"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "collection-code"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "field-abi"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              }
                            ]
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "oppai.fans",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "oppai-challenge-window"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "oppai/gen/challenge_window_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/oppai_challenge_window_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/oppai_challenge_window_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "challenge-window-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        1
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "isekai.network",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "isekai-publish-admission"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "isekai/moderation/publish_admission_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/isekai_publish_admission_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/isekai_publish_admission_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "publish-admission-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "babiniku.net",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "babiniku-proposal-governor"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "babiniku/governor_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/babiniku_governor_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/babiniku_governor_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "review-turn-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "x402.nexus",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "x402-transfer-preflight"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "nexus/wallet/transfer_preflight_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/x402_transfer_preflight_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/x402_transfer_preflight_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "transfer-verdict-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "additional-exports"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "sym",
                            "name": "transfer-amount-limit-code"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              }
                            ]
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "name": "ref"
                            },
                            {
                              "$edn": "kw",
                              "ns": "nexus",
                              "name": "transfer-preflight-input"
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-record"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "descriptor"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "record"
                              },
                              {
                                "$edn": "kw",
                                "ns": "nexus",
                                "name": "transfer-preflight-input"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "principal-valid"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "wallet-scope-valid"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "grant-active"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "request-valid"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "recipient-allowed"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "budget-available"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "amount"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "per-transfer"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "used"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "daily"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "i64"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "field-abi"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              },
                              {
                                "$edn": "kw",
                                "name": "i64"
                              }
                            ]
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "shinshi.club",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "shinshi-video-black-frame"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "shinshi/common/video_black_frame_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/shinshi_video_black_frame_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/shinshi_video_black_frame_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "black-frame-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "pass-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
                  ]
                ]
              }
            ],
            [
              "awai.network",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "awai-network-chat-admission"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "awai/apex/chat_admission_core.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "driver"
                    },
                    "bench/products/awai_apex_chat_admission_selfhost_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "empty-driver"
                    },
                    "bench/products/awai_apex_chat_admission_selfhost_empty_driver.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "export"
                    },
                    {
                      "$edn": "sym",
                      "name": "chat-admission-code"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "input-abi"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "admit-result-codes"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        0
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-source-match"
                    },
                    {
                      "$edn": "kw",
                      "name": "exact"
                    }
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
          "name": "shared-policies"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "awai-app-admission"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "awai-app-admission"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exports"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "resolve-admission-code"
                          },
                          {
                            "$edn": "map",
                            "entries": [
                              [
                                {
                                  "$edn": "kw",
                                  "name": "export"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "resolve-admission-code"
                                }
                              ],
                              [
                                {
                                  "$edn": "kw",
                                  "name": "argument-records"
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
                                            "name": "descriptor"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "awai-app-admission",
                                                "name": "resolve"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "dns-proof-fresh"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "amano-state"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "field-abi"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "i64"
                                              }
                                            ]
                                          }
                                        ]
                                      ]
                                    }
                                  ]
                                }
                              ]
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "finish-install-admission-code"
                          },
                          {
                            "$edn": "map",
                            "entries": [
                              [
                                {
                                  "$edn": "kw",
                                  "name": "export"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "finish-install-admission-code"
                                }
                              ],
                              [
                                {
                                  "$edn": "kw",
                                  "name": "argument-records"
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
                                            "name": "descriptor"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "awai-app-admission",
                                                "name": "finish-install"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "prepared"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "install-lock-valid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "runtime-inputs-valid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "clock-valid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "dns-proof-valid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "amano-state"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "content-complete"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "capabilities-approved"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "field-abi"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "i64"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              }
                                            ]
                                          }
                                        ]
                                      ]
                                    }
                                  ]
                                }
                              ]
                            ]
                          }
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
                "name": "awai-current-ref"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "core"
                    },
                    {
                      "$edn": "kw",
                      "name": "awai-current-ref"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exports"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "verified-current-ref?"
                          },
                          {
                            "$edn": "map",
                            "entries": [
                              [
                                {
                                  "$edn": "kw",
                                  "name": "export"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "verified-current-ref?"
                                }
                              ],
                              [
                                {
                                  "$edn": "kw",
                                  "name": "argument-records"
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
                                            "name": "descriptor"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "awai-current-ref",
                                                "name": "proof"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "trust"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "decision-verified"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "profile-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "chain-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "genesis-hash"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "validator-set-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "quorum-policy-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "reference"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "head-cid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "challenge"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "current"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "quorum-read-verified"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "current-read-proof-present"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "finality-proof-verified"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "finalized-event-cid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "finality-proof-present"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "observed-at"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "expires-at"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "signature-valid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "bool"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "field-abi"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "i64"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "i64"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "bool"
                                              }
                                            ]
                                          }
                                        ]
                                      ]
                                    },
                                    {
                                      "$edn": "map",
                                      "entries": [
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "descriptor"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "awai-current-ref",
                                                "name": "profile"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "profile-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "chain-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "genesis-hash"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "validator-set-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "quorum-policy-id"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "field-abi"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      ]
                                    },
                                    {
                                      "$edn": "map",
                                      "entries": [
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "descriptor"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "awai-current-ref",
                                                "name": "request"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "expected-ref"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "expected-head-cid"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "expected-challenge"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "now-ms"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "field-abi"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "i64"
                                              }
                                            ]
                                          }
                                        ]
                                      ]
                                    }
                                  ]
                                }
                              ]
                            ]
                          }
                        ]
                      ]
                    }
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
          "name": "shared-host-domains"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "itonami.app",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "role"
                    },
                    {
                      "$edn": "kw",
                      "name": "common-app-host"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "release-state"
                    },
                    {
                      "$edn": "kw",
                      "name": "unmerged"
                    }
                  ]
                ]
              }
            ],
            [
              "itonami.cloud",
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "role"
                    },
                    {
                      "$edn": "kw",
                      "name": "existing-host-surface"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "migration-state"
                    },
                    {
                      "$edn": "kw",
                      "name": "service-inventory-pending"
                    }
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
          "name": "shared-itonami-cores"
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
                    "name": "core"
                  },
                  {
                    "$edn": "kw",
                    "name": "awai-app-admission"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  "cloud/itonami/app/awai_app_admission_core.kotoba"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "state"
                  },
                  {
                    "$edn": "kw",
                    "name": "shared-host-source"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "core"
                  },
                  {
                    "$edn": "kw",
                    "name": "awai-current-ref"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  "cloud/itonami/app/awai_current_ref_core.kotoba"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "state"
                  },
                  {
                    "$edn": "kw",
                    "name": "shared-host-source"
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
