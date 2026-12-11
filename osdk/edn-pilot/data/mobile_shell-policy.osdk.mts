// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: mobile/shell-policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "mobile/shell-policy.edn",
  "sourceSha256": "07b9534aaef79a928d0c97d047abe3a5714eb24beef607ef64ec081ffb4069e4",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MobileShellPolicyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":allow",
    "keyKind": "keyword",
    "localName": "allow",
    "osdkProperty": "allow",
    "occurrences": 1
  },
  {
    "ednKey": ":audit",
    "keyKind": "keyword",
    "localName": "audit",
    "osdkProperty": "audit",
    "occurrences": 1
  },
  {
    "ednKey": ":deny",
    "keyKind": "keyword",
    "localName": "deny",
    "osdkProperty": "deny",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "MobileShellPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::mobile/shell-policy.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::mobile/shell-policy.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::mobile/shell-policy.edn#root",
      "allow": "[]",
      "deny": "[\"*\"]",
      "audit": true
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
          "name": "allow"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "deny"
        },
        {
          "$edn": "vec",
          "items": [
            "*"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "audit"
        },
        true
      ]
    ]
  }
] as const;
