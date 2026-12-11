// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/cloud/itonami/app/oracle/policy.kir.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/cloud/itonami/app/oracle/policy.kir.edn",
  "sourceSha256": "14c791b476771c45f5bb629146806386f6ae4ef82e81ea9a90c03f1c809316fa",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "OraclePolicyKirRecord",
  "OraclePolicyKirFunctionsItem"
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
    "occurrences": 2
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 3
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
    "occurrences": 2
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
    "occurrences": 2
  },
  {
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 2
  },
  {
    "ednKey": ":policy/provider",
    "keyKind": "keyword",
    "namespace": "policy",
    "localName": "provider",
    "osdkProperty": "policyProvider",
    "occurrences": 2
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 2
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
    "objectApiName": "OraclePolicyKirRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn#root",
      "format": ":kotoba.kir/v4",
      "signature": "",
      "functions": "[{\":name\":\"loopback-host?\",\":params\":[\"host\"],\":result\":\":bool\",\":effects\":[],\":body\":[\"let\",[\"__kotoba_or_3\",[\"string=?\",\"host\",\"127.0.0.1\"]],[\"if\",\"__kotoba_or_3\",\"__kotoba_or_3\",[\"let\",[\"__kotoba_or_2\",[\"string=?\",\"host\",\"localhost\"]],[\"if\",\"__kotoba_or_2\",\"__kotoba_or_2\",[\"string=?\",\"host\",\"::1\"]]]]],\":param-types\":[\":string\"]},{\":name\":\"provider-allowed?\",\":params\":[\"p\"],\":result\":\":bool\",\":effects\":[],\":body\":[\"let\",[\"__kotoba_and_3\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":enabled\"]],[\"if\",\"__kotoba_and_3\",[\"let\",[\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":reviewed\"]],[\"if\",\"__kotoba_and_2\",[\"let\",[\"__kotoba_or_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":no-egress\"]],[\"if\",\"__kotoba_or_2\",\"__kotoba_or_2\",[\"let\",[\"__kotoba_and_3\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":egress-permitted\"]],[\"if\",\"__kotoba_and_3\",[\"let\",[\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":confidential\"]],[\"if\",\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":authenticated\"],\"__kotoba_and_2\"]],\"__kotoba_and_3\"]]]],\"__kotoba_and_2\"]],\"__kotoba_and_3\"]],\":param-types\":[[\":ref\",\":policy/provider\"]]}]",
      "oracleValue": "",
      "schemaIdentities": "{\":policy/provider\":\"c2aedffc1f39f92f7417ed80378121fb0c078dc0ae753b03e1baeacb1227f002\"}",
      "exports": "[\"loopback-host?\",\"provider-allowed?\"]",
      "schemas": "{\":policy/provider\":[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]]}",
      "effects": "[]",
      "blocks": "[]",
      "entry": ""
    }
  },
  {
    "objectApiName": "OraclePolicyKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn#:functions[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn",
      "title": "\"loopback-host?\"",
      "name": "\"loopback-host?\"",
      "params": "[\"host\"]",
      "result": ":bool",
      "effects": "[]",
      "body": "[\"let\",[\"__kotoba_or_3\",[\"string=?\",\"host\",\"127.0.0.1\"]],[\"if\",\"__kotoba_or_3\",\"__kotoba_or_3\",[\"let\",[\"__kotoba_or_2\",[\"string=?\",\"host\",\"localhost\"]],[\"if\",\"__kotoba_or_2\",\"__kotoba_or_2\",[\"string=?\",\"host\",\"::1\"]]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OraclePolicyKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn#:functions[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/oracle/policy.kir.edn",
      "title": "\"provider-allowed?\"",
      "name": "\"provider-allowed?\"",
      "params": "[\"p\"]",
      "result": ":bool",
      "effects": "[]",
      "body": "[\"let\",[\"__kotoba_and_3\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":enabled\"]],[\"if\",\"__kotoba_and_3\",[\"let\",[\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":reviewed\"]],[\"if\",\"__kotoba_and_2\",[\"let\",[\"__kotoba_or_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":no-egress\"]],[\"if\",\"__kotoba_or_2\",\"__kotoba_or_2\",[\"let\",[\"__kotoba_and_3\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":egress-permitted\"]],[\"if\",\"__kotoba_and_3\",[\"let\",[\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":confidential\"]],[\"if\",\"__kotoba_and_2\",[\"record-get\",[\":record\",\":policy/provider\",[[\":enabled\",\":bool\"],[\":reviewed\",\":bool\"],[\":no-egress\",\":bool\"],[\":egress-permitted\",\":bool\"],[\":confidential\",\":bool\"],[\":authenticated\",\":bool\"]]],\"p\",\":authenticated\"],\"__kotoba_and_2\"]],\"__kotoba_and_3\"]]]],\"__kotoba_and_2\"]],\"__kotoba_and_3\"]]",
      "paramTypes": "[[\":ref\",\":policy/provider\"]]"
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
                    "name": "loopback-host?"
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
                        "name": "host"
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
                            "name": "__kotoba_or_3"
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
                                "name": "host"
                              },
                              "127.0.0.1"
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
                            "name": "__kotoba_or_3"
                          },
                          {
                            "$edn": "sym",
                            "name": "__kotoba_or_3"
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
                                    "name": "__kotoba_or_2"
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
                                        "name": "host"
                                      },
                                      "localhost"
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
                                    "name": "__kotoba_or_2"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "__kotoba_or_2"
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
                                        "name": "host"
                                      },
                                      "::1"
                                    ]
                                  }
                                ]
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
                    "name": "provider-allowed?"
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
                        "name": "p"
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
                            "name": "__kotoba_and_3"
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
                                    "ns": "policy",
                                    "name": "provider"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "enabled"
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
                                            "name": "reviewed"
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
                                            "name": "no-egress"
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
                                            "name": "egress-permitted"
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
                                            "name": "confidential"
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
                                            "name": "authenticated"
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
                              },
                              {
                                "$edn": "sym",
                                "name": "p"
                              },
                              {
                                "$edn": "kw",
                                "name": "enabled"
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
                            "name": "__kotoba_and_3"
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
                                            "ns": "policy",
                                            "name": "provider"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "enabled"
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
                                                    "name": "reviewed"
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
                                                    "name": "no-egress"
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
                                                    "name": "egress-permitted"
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
                                                    "name": "confidential"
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
                                                    "name": "authenticated"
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
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "p"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "reviewed"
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
                                        "name": "let"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "__kotoba_or_2"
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
                                                    "ns": "policy",
                                                    "name": "provider"
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "vec",
                                                        "items": [
                                                          {
                                                            "$edn": "kw",
                                                            "name": "enabled"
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
                                                            "name": "reviewed"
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
                                                            "name": "no-egress"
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
                                                            "name": "egress-permitted"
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
                                                            "name": "confidential"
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
                                                            "name": "authenticated"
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
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "p"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "no-egress"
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
                                            "name": "__kotoba_or_2"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "__kotoba_or_2"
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
                                                    "name": "__kotoba_and_3"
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
                                                            "ns": "policy",
                                                            "name": "provider"
                                                          },
                                                          {
                                                            "$edn": "vec",
                                                            "items": [
                                                              {
                                                                "$edn": "vec",
                                                                "items": [
                                                                  {
                                                                    "$edn": "kw",
                                                                    "name": "enabled"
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
                                                                    "name": "reviewed"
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
                                                                    "name": "no-egress"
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
                                                                    "name": "egress-permitted"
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
                                                                    "name": "confidential"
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
                                                                    "name": "authenticated"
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
                                                      },
                                                      {
                                                        "$edn": "sym",
                                                        "name": "p"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "egress-permitted"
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
                                                    "name": "__kotoba_and_3"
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
                                                                    "ns": "policy",
                                                                    "name": "provider"
                                                                  },
                                                                  {
                                                                    "$edn": "vec",
                                                                    "items": [
                                                                      {
                                                                        "$edn": "vec",
                                                                        "items": [
                                                                          {
                                                                            "$edn": "kw",
                                                                            "name": "enabled"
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
                                                                            "name": "reviewed"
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
                                                                            "name": "no-egress"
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
                                                                            "name": "egress-permitted"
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
                                                                            "name": "confidential"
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
                                                                            "name": "authenticated"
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
                                                              },
                                                              {
                                                                "$edn": "sym",
                                                                "name": "p"
                                                              },
                                                              {
                                                                "$edn": "kw",
                                                                "name": "confidential"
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
                                                                    "ns": "policy",
                                                                    "name": "provider"
                                                                  },
                                                                  {
                                                                    "$edn": "vec",
                                                                    "items": [
                                                                      {
                                                                        "$edn": "vec",
                                                                        "items": [
                                                                          {
                                                                            "$edn": "kw",
                                                                            "name": "enabled"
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
                                                                            "name": "reviewed"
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
                                                                            "name": "no-egress"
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
                                                                            "name": "egress-permitted"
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
                                                                            "name": "confidential"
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
                                                                            "name": "authenticated"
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
                                                              },
                                                              {
                                                                "$edn": "sym",
                                                                "name": "p"
                                                              },
                                                              {
                                                                "$edn": "kw",
                                                                "name": "authenticated"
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
                                                  },
                                                  {
                                                    "$edn": "sym",
                                                    "name": "__kotoba_and_3"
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
                                    "name": "__kotoba_and_2"
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "__kotoba_and_3"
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
                            "ns": "policy",
                            "name": "provider"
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
                "name": "provider",
                "ns": "policy"
              },
              "c2aedffc1f39f92f7417ed80378121fb0c078dc0ae753b03e1baeacb1227f002"
            ]
          ],
          "defaultNs": "policy"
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
              "name": "loopback-host?"
            },
            {
              "$edn": "sym",
              "name": "provider-allowed?"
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
                "name": "provider",
                "ns": "policy"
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
                    "ns": "policy",
                    "name": "provider"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "enabled"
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
                            "name": "reviewed"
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
                            "name": "no-egress"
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
                            "name": "egress-permitted"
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
                            "name": "confidential"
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
                            "name": "authenticated"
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
            ]
          ],
          "defaultNs": "policy"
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
