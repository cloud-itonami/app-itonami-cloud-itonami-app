// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: mesh/itonami.app.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "mesh/itonami.app.edn",
  "sourceSha256": "4d15ad4a2e5a98f145510da9abda5f90b4912845586dab42d5f71c17c41f13eb",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MeshItonamiAppRecord",
  "MeshItonamiAppKotobaAppComponentsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":every",
    "keyKind": "keyword",
    "localName": "every",
    "osdkProperty": "every",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/components",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "components",
    "osdkProperty": "kotobaAppComponents",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/name",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "name",
    "osdkProperty": "kotobaAppName",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/placement",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "placement",
    "osdkProperty": "kotobaAppPlacement",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/version",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "version",
    "osdkProperty": "kotobaAppVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 2
  },
  {
    "ednKey": ":require",
    "keyKind": "keyword",
    "localName": "require",
    "osdkProperty": "require",
    "occurrences": 1
  },
  {
    "ednKey": ":requires",
    "keyKind": "keyword",
    "localName": "requires",
    "osdkProperty": "requires",
    "occurrences": 2
  },
  {
    "ednKey": ":route",
    "keyKind": "keyword",
    "localName": "route",
    "osdkProperty": "route",
    "occurrences": 1
  },
  {
    "ednKey": ":scale",
    "keyKind": "keyword",
    "localName": "scale",
    "osdkProperty": "scale",
    "occurrences": 2
  },
  {
    "ednKey": ":spread",
    "keyKind": "keyword",
    "localName": "spread",
    "osdkProperty": "spread",
    "occurrences": 1
  },
  {
    "ednKey": ":src",
    "keyKind": "keyword",
    "localName": "src",
    "osdkProperty": "src",
    "occurrences": 2
  },
  {
    "ednKey": ":tier",
    "keyKind": "keyword",
    "localName": "tier",
    "osdkProperty": "tier",
    "occurrences": 1
  },
  {
    "ednKey": ":triggers",
    "keyKind": "keyword",
    "localName": "triggers",
    "osdkProperty": "triggers",
    "occurrences": 2
  },
  {
    "ednKey": ":type",
    "keyKind": "keyword",
    "localName": "type",
    "osdkProperty": "type",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "MeshItonamiAppRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn#root",
      "kotobaAppName": "itonami-agent",
      "kotobaAppVersion": "0.1.0",
      "kotobaAppComponents": "[{\":name\":\"agent-profile\",\":src\":\"agent_profile.cljc\",\":scale\":2,\":triggers\":[{\":type\":\":http\",\":route\":\"/itonami/profile\"}],\":requires\":[\":cap/kqe\"]},{\":name\":\"agent-heartbeat\",\":src\":\"agent_heartbeat.cljc\",\":scale\":1,\":triggers\":[{\":type\":\":tick\",\":every\":\"5m\"}],\":requires\":[\":cap/kqe\"]}]",
      "kotobaAppPlacement": "{\":spread\":\":zone\",\":require\":{\":tier\":\"edge\"}}"
    }
  },
  {
    "objectApiName": "MeshItonamiAppKotobaAppComponentsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn#:kotoba.app/components[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn",
      "title": "agent-profile",
      "name": "agent-profile",
      "src": "agent_profile.cljc",
      "scale": 2,
      "triggers": "[{\":type\":\":http\",\":route\":\"/itonami/profile\"}]",
      "requires": "[\":cap/kqe\"]"
    }
  },
  {
    "objectApiName": "MeshItonamiAppKotobaAppComponentsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn#:kotoba.app/components[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::mesh/itonami.app.edn",
      "title": "agent-heartbeat",
      "name": "agent-heartbeat",
      "src": "agent_heartbeat.cljc",
      "scale": 1,
      "triggers": "[{\":type\":\":tick\",\":every\":\"5m\"}]",
      "requires": "[\":cap/kqe\"]"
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
          "ns": "kotoba.app",
          "name": "name"
        },
        "itonami-agent"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "version"
        },
        "0.1.0"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "components"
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
                    "name": "name"
                  },
                  "agent-profile"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "src"
                  },
                  "agent_profile.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scale"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "triggers"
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
                              "name": "type"
                            },
                            {
                              "$edn": "kw",
                              "name": "http"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "route"
                            },
                            "/itonami/profile"
                          ]
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requires"
                  },
                  {
                    "$edn": "set",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "cap",
                        "name": "kqe"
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
                    "name": "name"
                  },
                  "agent-heartbeat"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "src"
                  },
                  "agent_heartbeat.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scale"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "triggers"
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
                              "name": "type"
                            },
                            {
                              "$edn": "kw",
                              "name": "tick"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "every"
                            },
                            "5m"
                          ]
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requires"
                  },
                  {
                    "$edn": "set",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "cap",
                        "name": "kqe"
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "spread"
              },
              {
                "$edn": "kw",
                "name": "zone"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "require"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "tier"
                    },
                    "edge"
                  ]
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
