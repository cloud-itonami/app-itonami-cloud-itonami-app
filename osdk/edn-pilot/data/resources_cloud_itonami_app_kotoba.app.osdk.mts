// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/cloud/itonami/app/kotoba.app.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/cloud/itonami/app/kotoba.app.edn",
  "sourceSha256": "8ec035c1dfa65e829a008c0427e2f9efb495eb8892443a9933c9c9d1d63a207d",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppKotobaAppRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":archive",
    "keyKind": "keyword",
    "localName": "archive",
    "osdkProperty": "archive",
    "occurrences": 2
  },
  {
    "ednKey": ":at",
    "keyKind": "keyword",
    "localName": "at",
    "osdkProperty": "at",
    "occurrences": 3
  },
  {
    "ednKey": ":bundle-cid",
    "keyKind": "keyword",
    "localName": "bundle-cid",
    "osdkProperty": "bundleCid",
    "occurrences": 1
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 2
  },
  {
    "ednKey": ":get-status",
    "keyKind": "keyword",
    "localName": "get-status",
    "osdkProperty": "getStatus",
    "occurrences": 2
  },
  {
    "ednKey": ":graph",
    "keyKind": "keyword",
    "localName": "graph",
    "osdkProperty": "graph",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/appview-of",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "appview-of",
    "osdkProperty": "kotobaAppAppviewOf",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/bundle-cid",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "bundle-cid",
    "osdkProperty": "kotobaAppBundleCid",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/embed-url",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "embed-url",
    "osdkProperty": "kotobaAppEmbedUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/id",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "id",
    "osdkProperty": "kotobaAppId",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/kind",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "kind",
    "osdkProperty": "kotobaAppKind",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/latest",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "latest",
    "osdkProperty": "kotobaAppLatest",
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
    "ednKey": ":kotoba.graph/cid",
    "keyKind": "keyword",
    "namespace": "kotoba.graph",
    "localName": "cid",
    "osdkProperty": "kotobaGraphCid",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.graph/name",
    "keyKind": "keyword",
    "namespace": "kotoba.graph",
    "localName": "name",
    "osdkProperty": "kotobaGraphName",
    "occurrences": 1
  },
  {
    "ednKey": ":latest",
    "keyKind": "keyword",
    "localName": "latest",
    "osdkProperty": "latest",
    "occurrences": 1
  },
  {
    "ednKey": ":published",
    "keyKind": "keyword",
    "localName": "published",
    "osdkProperty": "published",
    "occurrences": 1
  },
  {
    "ednKey": ":put-status",
    "keyKind": "keyword",
    "localName": "put-status",
    "osdkProperty": "putStatus",
    "occurrences": 2
  },
  {
    "ednKey": ":raw-cid",
    "keyKind": "keyword",
    "localName": "raw-cid",
    "osdkProperty": "rawCid",
    "occurrences": 1
  },
  {
    "ednKey": ":sequence",
    "keyKind": "keyword",
    "localName": "sequence",
    "osdkProperty": "sequence",
    "occurrences": 1
  },
  {
    "ednKey": ":size",
    "keyKind": "keyword",
    "localName": "size",
    "osdkProperty": "size",
    "occurrences": 2
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppKotobaAppRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/kotoba.app.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/kotoba.app.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/cloud/itonami/app/kotoba.app.edn#root",
      "kotobaAppId": "cloud.itonami.app",
      "kotobaAppKind": "appview",
      "kotobaGraphCid": "bafyreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64",
      "kotobaAppLatest": "k51qzi5uqu5dj6z20sjzztyay81591voe6yofukl0ylsmug9euf934z1g04erd",
      "kotobaAppBundleCid": "bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny",
      "kotobaGraphName": "mobile",
      "kotobaAppVersion": "0.1.0",
      "latest": "{\":cid\":\"bafkreib6uez4jwsiu5wokybc3drap4ybwb24a5irwq4id3wesdxgtaaepi\",\":value\":\"/ipfs/bafkreib6uez4jwsiu5wokybc3drap4ybwb24a5irwq4id3wesdxgtaaepi\",\":sequence\":10,\":at\":\"2026-08-30T03:45:24.865157Z\"}",
      "graph": "{\":cid\":\"bafyreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64\",\":raw-cid\":\"bafkreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64\",\":bundle-cid\":\"bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny\",\":size\":null,\":archive\":\"https://kotobase.net/ipfs/bafkreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64\",\":at\":\"2026-09-04T16:08:09.448058Z\",\":put-status\":201,\":get-status\":200}",
      "kotobaAppEmbedUrl": "ipfs://bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny",
      "kotobaAppAppviewOf": "{\":workspace\":\"mobile\"}",
      "published": "{\":archive\":\"https://kotobase.net/ipfs/bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny\",\":size\":1046509,\":at\":\"2026-09-04T16:01:48.443277Z\",\":put-status\":201,\":get-status\":200}"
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
          "name": "id"
        },
        "cloud.itonami.app"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "kind"
        },
        "appview"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.graph",
          "name": "cid"
        },
        "bafyreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "latest"
        },
        "k51qzi5uqu5dj6z20sjzztyay81591voe6yofukl0ylsmug9euf934z1g04erd"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "bundle-cid"
        },
        "bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.graph",
          "name": "name"
        },
        "mobile"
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
          "name": "latest"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafkreib6uez4jwsiu5wokybc3drap4ybwb24a5irwq4id3wesdxgtaaepi"
            ],
            [
              {
                "$edn": "kw",
                "name": "value"
              },
              "/ipfs/bafkreib6uez4jwsiu5wokybc3drap4ybwb24a5irwq4id3wesdxgtaaepi"
            ],
            [
              {
                "$edn": "kw",
                "name": "sequence"
              },
              10
            ],
            [
              {
                "$edn": "kw",
                "name": "at"
              },
              "2026-08-30T03:45:24.865157Z"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "graph"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafyreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64"
            ],
            [
              {
                "$edn": "kw",
                "name": "raw-cid"
              },
              "bafkreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64"
            ],
            [
              {
                "$edn": "kw",
                "name": "bundle-cid"
              },
              "bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny"
            ],
            [
              {
                "$edn": "kw",
                "name": "size"
              },
              null
            ],
            [
              {
                "$edn": "kw",
                "name": "archive"
              },
              "https://kotobase.net/ipfs/bafkreihmcige3uba3ui33gp5jth2owvcyegoprzkfvfdpbmpt46ffsni64"
            ],
            [
              {
                "$edn": "kw",
                "name": "at"
              },
              "2026-09-04T16:08:09.448058Z"
            ],
            [
              {
                "$edn": "kw",
                "name": "put-status"
              },
              201
            ],
            [
              {
                "$edn": "kw",
                "name": "get-status"
              },
              200
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "embed-url"
        },
        "ipfs://bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "appview-of"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              "mobile"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "published"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "archive"
              },
              "https://kotobase.net/ipfs/bafkreiabxxpmnzydzr2iidu7u63mdrcai2a56b6r4qz2rdjzv4lv7fgbny"
            ],
            [
              {
                "$edn": "kw",
                "name": "size"
              },
              1046509
            ],
            [
              {
                "$edn": "kw",
                "name": "at"
              },
              "2026-09-04T16:01:48.443277Z"
            ],
            [
              {
                "$edn": "kw",
                "name": "put-status"
              },
              201
            ],
            [
              {
                "$edn": "kw",
                "name": "get-status"
              },
              200
            ]
          ]
        }
      ]
    ]
  }
] as const;
