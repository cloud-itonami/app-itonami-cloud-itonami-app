// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/cloud/itonami/app/oracle/fleet-core.kir.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
  "sourceSha256": "a348d17e365dde545d4b906b9a8fbb6ca4c17d1b3913e3670acc5d4cca1c7355",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "OracleFleetCoreKirRecord",
  "OracleFleetCoreKirFunctionsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":blocks",
    "keyKind": "keyword",
    "localName": "blocks",
    "osdkProperty": "blocks",
    "occurrences": 1
  },
  {
    "ednKey": ":body",
    "keyKind": "keyword",
    "localName": "body",
    "osdkProperty": "body",
    "occurrences": 4
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 5
  },
  {
    "ednKey": ":entry",
    "keyKind": "keyword",
    "localName": "entry",
    "osdkProperty": "entry",
    "occurrences": 1
  },
  {
    "ednKey": ":exports",
    "keyKind": "keyword",
    "localName": "exports",
    "osdkProperty": "exports",
    "occurrences": 1
  },
  {
    "ednKey": ":fleet/actor",
    "keyKind": "keyword",
    "namespace": "fleet",
    "localName": "actor",
    "osdkProperty": "fleetActor",
    "occurrences": 2
  },
  {
    "ednKey": ":format",
    "keyKind": "keyword",
    "localName": "format",
    "osdkProperty": "format",
    "occurrences": 1
  },
  {
    "ednKey": ":functions",
    "keyKind": "keyword",
    "localName": "functions",
    "osdkProperty": "functions",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 4
  },
  {
    "ednKey": ":oracle-value",
    "keyKind": "keyword",
    "localName": "oracle-value",
    "osdkProperty": "oracleValue",
    "occurrences": 1
  },
  {
    "ednKey": ":param-types",
    "keyKind": "keyword",
    "localName": "param-types",
    "osdkProperty": "paramTypes",
    "occurrences": 4
  },
  {
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 4
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 4
  },
  {
    "ednKey": ":schema-identities",
    "keyKind": "keyword",
    "localName": "schema-identities",
    "osdkProperty": "schemaIdentities",
    "occurrences": 1
  },
  {
    "ednKey": ":schemas",
    "keyKind": "keyword",
    "localName": "schemas",
    "osdkProperty": "schemas",
    "occurrences": 1
  },
  {
    "ednKey": ":signature",
    "keyKind": "keyword",
    "localName": "signature",
    "osdkProperty": "signature",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "OracleFleetCoreKirRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#root",
      "format": ":kotoba.kir/v4",
      "signature": "",
      "functions": "[{\":name\":\"catalog-schema-ok?\",\":params\":[\"found\"],\":result\":\":bool\",\":effects\":[],\":body\":[\"string=?\",\"found\",\"cloud.itonami.fleet-catalog.v1\"],\":param-types\":[\":string\"]},{\":name\":\"callable?\",\":params\":[\"a\"],\":result\":\":bool\",\":effects\":[],\":body\":[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":endpoint\"]],\":param-types\":[[\":ref\",\":fleet/actor\"]]},{\":name\":\"probeable?\",\":params\":[\"a\"],\":result\":\":bool\",\":effects\":[],\":body\":[\"let\",[\"__kotoba_and_2\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":endpoint\"]]],[\"if\",\"__kotoba_and_2\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":health-path\"]],\"__kotoba_and_2\"]],\":param-types\":[[\":ref\",\":fleet/actor\"]]},{\":name\":\"isic-of\",\":params\":[\"a\"],\":result\":[\":option\",\":string\"],\":effects\":[],\":body\":[\"if\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic\"]],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic\"],[\"if\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev5\"]],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev5\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev4\"]]],\":param-types\":[[\":ref\",\":fleet/actor\"]]}]",
      "oracleValue": "",
      "schemaIdentities": "{\":fleet/actor\":\"c9b21db4a391b6aa106bfb01cf96214ec685f77ab1f5b0c13b0a2c718985c7ec\"}",
      "exports": "[\"catalog-schema-ok?\",\"callable?\",\"probeable?\",\"isic-of\"]",
      "schemas": "{\":fleet/actor\":[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]]}",
      "effects": "[]",
      "blocks": "[]",
      "entry": ""
    }
  },
  {
    "objectApiName": "OracleFleetCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#:functions[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
      "title": "\"catalog-schema-ok?\"",
      "name": "\"catalog-schema-ok?\"",
      "params": "[\"found\"]",
      "result": ":bool",
      "effects": "[]",
      "body": "[\"string=?\",\"found\",\"cloud.itonami.fleet-catalog.v1\"]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleFleetCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#:functions[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
      "title": "\"callable?\"",
      "name": "\"callable?\"",
      "params": "[\"a\"]",
      "result": ":bool",
      "effects": "[]",
      "body": "[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":endpoint\"]]",
      "paramTypes": "[[\":ref\",\":fleet/actor\"]]"
    }
  },
  {
    "objectApiName": "OracleFleetCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#:functions[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
      "title": "\"probeable?\"",
      "name": "\"probeable?\"",
      "params": "[\"a\"]",
      "result": ":bool",
      "effects": "[]",
      "body": "[\"let\",[\"__kotoba_and_2\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":endpoint\"]]],[\"if\",\"__kotoba_and_2\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":health-path\"]],\"__kotoba_and_2\"]]",
      "paramTypes": "[[\":ref\",\":fleet/actor\"]]"
    }
  },
  {
    "objectApiName": "OracleFleetCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn#:functions[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/fleet-core.kir.edn",
      "title": "\"isic-of\"",
      "name": "\"isic-of\"",
      "params": "[\"a\"]",
      "result": "[\":option\",\":string\"]",
      "effects": "[]",
      "body": "[\"if\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic\"]],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic\"],[\"if\",[\"option-some?-of\",[\":option\",\":string\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev5\"]],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev5\"],[\"record-get\",[\":record\",\":fleet/actor\",[[\":endpoint\",[\":option\",\":string\"]],[\":health-path\",[\":option\",\":string\"]],[\":isic\",[\":option\",\":string\"]],[\":isic-rev5\",[\":option\",\":string\"]],[\":isic-rev4\",[\":option\",\":string\"]]]],\"a\",\":isic-rev4\"]]]",
      "paramTypes": "[[\":ref\",\":fleet/actor\"]]"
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
          "name": "format"
        },
        {
          "$edn": "kw",
          "ns": "kotoba.kir",
          "name": "v4"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "signature"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "name": "functions"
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
                  {
                    "$edn": "sym",
                    "name": "catalog-schema-ok?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "found"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "bool"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "string=?"
                      },
                      {
                        "$edn": "sym",
                        "name": "found"
                      },
                      "cloud.itonami.fleet-catalog.v1"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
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
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "callable?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "a"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "bool"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "option-some?-of"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "option"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "record-get"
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
                                "ns": "fleet",
                                "name": "actor"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "endpoint"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "health-path"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic-rev5"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic-rev4"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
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
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "a"
                          },
                          {
                            "$edn": "kw",
                            "name": "endpoint"
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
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
                            "ns": "fleet",
                            "name": "actor"
                          }
                        ]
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
                  {
                    "$edn": "sym",
                    "name": "probeable?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "a"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "bool"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "__kotoba_and_2"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "option-some?-of"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "option"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "string"
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "record-get"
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
                                        "ns": "fleet",
                                        "name": "actor"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "endpoint"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "health-path"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev5"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev4"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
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
                                    ]
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "a"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "endpoint"
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "sym",
                            "name": "__kotoba_and_2"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "option-some?-of"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "option"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "string"
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "record-get"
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
                                        "ns": "fleet",
                                        "name": "actor"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "endpoint"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "health-path"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev5"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev4"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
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
                                    ]
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "a"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "health-path"
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "__kotoba_and_2"
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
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
                            "ns": "fleet",
                            "name": "actor"
                          }
                        ]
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
                  {
                    "$edn": "sym",
                    "name": "isic-of"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "a"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "option"
                      },
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "if"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "option-some?-of"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
                              },
                              {
                                "$edn": "kw",
                                "name": "string"
                              }
                            ]
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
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
                                    "ns": "fleet",
                                    "name": "actor"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "endpoint"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "health-path"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev5"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev4"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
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
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "a"
                              },
                              {
                                "$edn": "kw",
                                "name": "isic"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "record-get"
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
                                "ns": "fleet",
                                "name": "actor"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "endpoint"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "health-path"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic-rev5"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "isic-rev4"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "option"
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
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "a"
                          },
                          {
                            "$edn": "kw",
                            "name": "isic"
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "option-some?-of"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "option"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "string"
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "record-get"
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
                                        "ns": "fleet",
                                        "name": "actor"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "endpoint"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "health-path"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev5"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "isic-rev4"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "option"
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
                                    ]
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "a"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "isic-rev5"
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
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
                                    "ns": "fleet",
                                    "name": "actor"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "endpoint"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "health-path"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev5"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev4"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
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
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "a"
                              },
                              {
                                "$edn": "kw",
                                "name": "isic-rev5"
                              }
                            ]
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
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
                                    "ns": "fleet",
                                    "name": "actor"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "endpoint"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "health-path"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev5"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "isic-rev4"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "option"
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
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "a"
                              },
                              {
                                "$edn": "kw",
                                "name": "isic-rev4"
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
                    "name": "param-types"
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
                            "ns": "fleet",
                            "name": "actor"
                          }
                        ]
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
          "name": "oracle-value"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "name": "schema-identities"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "actor",
                "ns": "fleet"
              },
              "c9b21db4a391b6aa106bfb01cf96214ec685f77ab1f5b0c13b0a2c718985c7ec"
            ]
          ],
          "defaultNs": "fleet"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "exports"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "sym",
              "name": "catalog-schema-ok?"
            },
            {
              "$edn": "sym",
              "name": "callable?"
            },
            {
              "$edn": "sym",
              "name": "probeable?"
            },
            {
              "$edn": "sym",
              "name": "isic-of"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "schemas"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "actor",
                "ns": "fleet"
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
                    "ns": "fleet",
                    "name": "actor"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "endpoint"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
                              },
                              {
                                "$edn": "kw",
                                "name": "string"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "health-path"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
                              },
                              {
                                "$edn": "kw",
                                "name": "string"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "isic"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
                              },
                              {
                                "$edn": "kw",
                                "name": "string"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "isic-rev5"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
                              },
                              {
                                "$edn": "kw",
                                "name": "string"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "isic-rev4"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "option"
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
                ]
              }
            ]
          ],
          "defaultNs": "fleet"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "effects"
        },
        {
          "$edn": "set",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "blocks"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "entry"
        },
        null
      ]
    ]
  }
] as const;
