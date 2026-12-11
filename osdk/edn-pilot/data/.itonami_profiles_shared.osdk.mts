// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: .itonami/profiles/shared.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": ".itonami/profiles/shared.edn",
  "sourceSha256": "295abe30bf06ef939a8281db7a9874cb54698a118067e6c400aa0ee74516bfd5",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ProfilesSharedRecord",
  "ProfilesSharedBotContextRefsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bot/brief",
    "keyKind": "keyword",
    "namespace": "bot",
    "localName": "brief",
    "osdkProperty": "botBrief",
    "occurrences": 1
  },
  {
    "ednKey": ":bot/context-refs",
    "keyKind": "keyword",
    "namespace": "bot",
    "localName": "context-refs",
    "osdkProperty": "botContextRefs",
    "occurrences": 1
  },
  {
    "ednKey": ":bot/name",
    "keyKind": "keyword",
    "namespace": "bot",
    "localName": "name",
    "osdkProperty": "botName",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/default?",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "default?",
    "osdkProperty": "profileDefault",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/schema",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "schema",
    "osdkProperty": "profileSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ProfilesSharedRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn#root",
      "profileSchema": "cloud.itonami.app.repo-profile.v1",
      "profileId": "cloud-itonami-app",
      "profileDefault": true,
      "botName": "cloud-itonami-app",
      "botBrief": "あなたは cloud-itonami/cloud-itonami-app の現在地を測る。itonami の front end と resident。",
      "botContextRefs": "[{\":kind\":\"repo\",\":target\":\"cloud-itonami/cloud-itonami-app\"}]"
    }
  },
  {
    "objectApiName": "ProfilesSharedBotContextRefsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn#:bot/context-refs[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::.itonami/profiles/shared.edn#:bot/context-refs[0]",
      "kind": "repo",
      "target": "cloud-itonami/cloud-itonami-app"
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
          "ns": "profile",
          "name": "schema"
        },
        "cloud.itonami.app.repo-profile.v1"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "cloud-itonami-app"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "default?"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "bot",
          "name": "name"
        },
        "cloud-itonami-app"
      ],
      [
        {
          "$edn": "kw",
          "ns": "bot",
          "name": "brief"
        },
        "あなたは cloud-itonami/cloud-itonami-app の現在地を測る。itonami の front end と resident。"
      ],
      [
        {
          "$edn": "kw",
          "ns": "bot",
          "name": "context-refs"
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
                    "name": "kind"
                  },
                  "repo"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "target"
                  },
                  "cloud-itonami/cloud-itonami-app"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
