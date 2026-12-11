// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: app.kotoba.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "app.kotoba.edn",
  "sourceSha256": "9411e617fd6f0769bd64d47a61c40ffb2e7d6e1b995351890c1c3003c4ddff5a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppKotobaRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":api",
    "keyKind": "keyword",
    "localName": "api",
    "osdkProperty": "api",
    "occurrences": 1
  },
  {
    "ednKey": ":app/icon",
    "keyKind": "keyword",
    "namespace": "app",
    "localName": "icon",
    "osdkProperty": "appIcon",
    "occurrences": 1
  },
  {
    "ednKey": ":app/id",
    "keyKind": "keyword",
    "namespace": "app",
    "localName": "id",
    "osdkProperty": "appId",
    "occurrences": 1
  },
  {
    "ednKey": ":app/name",
    "keyKind": "keyword",
    "namespace": "app",
    "localName": "name",
    "osdkProperty": "appName",
    "occurrences": 1
  },
  {
    "ednKey": ":app/version",
    "keyKind": "keyword",
    "namespace": "app",
    "localName": "version",
    "osdkProperty": "appVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":egress",
    "keyKind": "keyword",
    "localName": "egress",
    "osdkProperty": "egress",
    "occurrences": 1
  },
  {
    "ednKey": ":height",
    "keyKind": "keyword",
    "localName": "height",
    "osdkProperty": "height",
    "occurrences": 1
  },
  {
    "ednKey": ":language",
    "keyKind": "keyword",
    "localName": "language",
    "osdkProperty": "language",
    "occurrences": 1
  },
  {
    "ednKey": ":local/contracts",
    "keyKind": "keyword",
    "namespace": "local",
    "localName": "contracts",
    "osdkProperty": "localContracts",
    "occurrences": 1
  },
  {
    "ednKey": ":memory",
    "keyKind": "keyword",
    "localName": "memory",
    "osdkProperty": "memory",
    "occurrences": 1
  },
  {
    "ednKey": ":min-height",
    "keyKind": "keyword",
    "localName": "min-height",
    "osdkProperty": "minHeight",
    "occurrences": 1
  },
  {
    "ednKey": ":min-width",
    "keyKind": "keyword",
    "localName": "min-width",
    "osdkProperty": "minWidth",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":shell",
    "keyKind": "keyword",
    "localName": "shell",
    "osdkProperty": "shell",
    "occurrences": 1
  },
  {
    "ednKey": ":surface",
    "keyKind": "keyword",
    "localName": "surface",
    "osdkProperty": "surface",
    "occurrences": 1
  },
  {
    "ednKey": ":titlebar",
    "keyKind": "keyword",
    "localName": "titlebar",
    "osdkProperty": "titlebar",
    "occurrences": 1
  },
  {
    "ednKey": ":web-url",
    "keyKind": "keyword",
    "localName": "web-url",
    "osdkProperty": "webUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":width",
    "keyKind": "keyword",
    "localName": "width",
    "osdkProperty": "width",
    "occurrences": 1
  },
  {
    "ednKey": ":window",
    "keyKind": "keyword",
    "localName": "window",
    "osdkProperty": "window",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppKotobaRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::app.kotoba.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::app.kotoba.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::app.kotoba.edn#root",
      "appId": "cloud.itonami.app",
      "appName": "Cloud Itonami",
      "appVersion": "0.4.2",
      "appIcon": "resources/cloud/itonami/app/icon.png",
      "runtime": "{\":surface\":\":kotoba/web\",\":window\":{\":web-url\":\"http://localhost:1338/?surface=native&chrome=titlebar-overlay\",\":titlebar\":\":overlay\",\":width\":1100,\":height\":760,\":min-width\":430,\":min-height\":640}}",
      "localContracts": "{\":language\":\":kotoba\",\":shell\":\":kotoba/web\",\":api\":[\":openai/chat-completions\",\":openai/models\",\":management/state\"],\":memory\":\":kotoba/kgraph\",\":egress\":\":explicit-cloud-opt-in\"}"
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
          "ns": "app",
          "name": "id"
        },
        "cloud.itonami.app"
      ],
      [
        {
          "$edn": "kw",
          "ns": "app",
          "name": "name"
        },
        "Cloud Itonami"
      ],
      [
        {
          "$edn": "kw",
          "ns": "app",
          "name": "version"
        },
        "0.4.2"
      ],
      [
        {
          "$edn": "kw",
          "ns": "app",
          "name": "icon"
        },
        "resources/cloud/itonami/app/icon.png"
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "surface"
              },
              {
                "$edn": "kw",
                "ns": "kotoba",
                "name": "web"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "window"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "web-url"
                    },
                    "http://localhost:1338/?surface=native&chrome=titlebar-overlay"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "titlebar"
                    },
                    {
                      "$edn": "kw",
                      "name": "overlay"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "width"
                    },
                    1100
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "height"
                    },
                    760
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "min-width"
                    },
                    430
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "min-height"
                    },
                    640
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
          "ns": "local",
          "name": "contracts"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "language"
              },
              {
                "$edn": "kw",
                "name": "kotoba"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "shell"
              },
              {
                "$edn": "kw",
                "ns": "kotoba",
                "name": "web"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "api"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "ns": "openai",
                    "name": "chat-completions"
                  },
                  {
                    "$edn": "kw",
                    "ns": "openai",
                    "name": "models"
                  },
                  {
                    "$edn": "kw",
                    "ns": "management",
                    "name": "state"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "memory"
              },
              {
                "$edn": "kw",
                "ns": "kotoba",
                "name": "kgraph"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "egress"
              },
              {
                "$edn": "kw",
                "name": "explicit-cloud-opt-in"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
