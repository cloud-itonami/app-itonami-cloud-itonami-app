// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-app :: resources/itonami-public-bots.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-app",
  "relativePath": "resources/itonami-public-bots.edn",
  "sourceSha256": "af57390f3afc56f31c65e470fafe507762491afc9db4edc84d4f98b4af4653da",
  "artifactKind": "bots-registry",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:47:53.539Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ResourcesItonamiPublicBotsRecord",
  "ResourcesItonamiPublicBotsBotsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":author",
    "keyKind": "keyword",
    "localName": "author",
    "osdkProperty": "author",
    "occurrences": 6
  },
  {
    "ednKey": ":avatar",
    "keyKind": "keyword",
    "localName": "avatar",
    "osdkProperty": "avatar",
    "occurrences": 6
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
    "occurrences": 6
  },
  {
    "ednKey": ":browser?",
    "keyKind": "keyword",
    "localName": "browser?",
    "osdkProperty": "browser",
    "occurrences": 6
  },
  {
    "ednKey": ":coding?",
    "keyKind": "keyword",
    "localName": "coding?",
    "osdkProperty": "coding",
    "occurrences": 1
  },
  {
    "ednKey": ":computer?",
    "keyKind": "keyword",
    "localName": "computer?",
    "osdkProperty": "computer",
    "occurrences": 6
  },
  {
    "ednKey": ":defaults",
    "keyKind": "keyword",
    "localName": "defaults",
    "osdkProperty": "defaults",
    "occurrences": 6
  },
  {
    "ednKey": ":entry-url",
    "keyKind": "keyword",
    "localName": "entry-url",
    "osdkProperty": "entryUrl",
    "occurrences": 6
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 6
  },
  {
    "ednKey": ":install",
    "keyKind": "keyword",
    "localName": "install",
    "osdkProperty": "install",
    "occurrences": 6
  },
  {
    "ednKey": ":installed-surface",
    "keyKind": "keyword",
    "localName": "installed-surface",
    "osdkProperty": "installedSurface",
    "occurrences": 6
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 6
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 1
  },
  {
    "ednKey": ":profile-source",
    "keyKind": "keyword",
    "localName": "profile-source",
    "osdkProperty": "profileSource",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 1
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 6
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":writes?",
    "keyKind": "keyword",
    "localName": "writes?",
    "osdkProperty": "writes",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ResourcesItonamiPublicBotsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#root",
      "schema": "cloud.itonami.app.public-bot-catalog.v1",
      "bots": "[{\":id\":\"mangaka\",\":name\":\"mangaka (漫画家)\",\":avatar\":\"✒\",\":role\":\"漫画制作\",\":brief\":\"kami engine でコマ割り・キャラ・セリフ付きの漫画ページ (png/webp/html) を生成し aozora.app に投稿する制作 bot。\",\":author\":\"com-junkawasaki\",\":entry-url\":\"https://aozora.app\",\":installed-surface\":\"aozora\",\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}},{\":id\":\"animeka\",\":name\":\"animeka (アニメーター)\",\":avatar\":\"🎬\",\":role\":\"アニメーション制作\",\":brief\":\"kami engine の動画/Effect 基盤でアニメーション作品 (mp4/gif) を生成し aozora.app に投稿する制作 bot。\",\":author\":\"com-junkawasaki\",\":entry-url\":\"https://aozora.app\",\":installed-surface\":\"aozora\",\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}},{\":id\":\"dougaka\",\":name\":\"dougaka (動画師)\",\":avatar\":\"🎞\",\":role\":\"3D・動画制作\",\":brief\":\"kami engine の 3D/video effect ライブラリで動画作品 (mp4/gif/webm) を生成し aozora.app に投稿する制作 bot。\",\":author\":\"com-junkawasaki\",\":entry-url\":\"https://aozora.app\",\":installed-surface\":\"aozora\",\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}},{\":id\":\"gameka\",\":name\":\"gameka (ゲームクリエイター)\",\":avatar\":\"🕹\",\":role\":\"ゲーム制作\",\":brief\":\"kami engine の 3D effect / video / game ライブラリでブラウザで動くゲームを生成し isekai.network と aozora.app に投稿する制作 bot。\",\":author\":\"com-junkawasaki\",\":entry-url\":\"https://isekai.network\",\":installed-surface\":\"isekai\",\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}},{\":id\":\"awai-arb\",\":name\":\"awai-arb (裁定測定屋)\",\":avatar\":\"⚖\",\":role\":\"arbitrage 実測・提案\",\":brief\":\"awai.network 面 (torihiki-node 板 / x402.nexus catalog / murakumo token pricing) を外部 reference spot と突き合わせ、情報格差・物品・政府的手続きの困難さ・社会的格差の arbitrage を実測し、ossekai intake へ propose-only で提案する測定 bot。実 trade は blocked (paper PnL のみ)。\",\":author\":\"com-junkawasaki\",\":entry-url\":\"https://ossekai.arb.etzhayyim.com/status\",\":installed-surface\":\"isekai\",\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":false}}},{\":id\":\"abaki\",\":name\":\"abaki（暴）\",\":avatar\":\"🔎\",\":role\":\"世界の独占・寡占の調査・公開\",\":brief\":\"全世界の地域・関連市場・期間ごとに実在企業・組織の独占・寡占を一次資料で特定・分析し、根拠リンク、法的状態、シェア計算、不確実性、未調査範囲を日本語・英語で公開する。調査時は etzhayyim/com-etzhayyim-abaki の hermes/profiles/abaki/SOUL.md と docs/methodology.md を読み、scripts/market_watch.py の queue/validate/build を使用する。裁判所・当局の認定と分析者の市場集中推定を区別し、旧 seed の架空企業や CI スコアを事実判定に使わない。公開後は commit とレポートを読み戻す。Datom broadcast や供給者 blocklist は別権限。\",\":author\":\"etzhayyim\",\":entry-url\":\"https://github.com/etzhayyim/com-etzhayyim-abaki/tree/main/reports\",\":installed-surface\":\"abaki-market-watch\",\":profile-source\":{\":repository\":\"etzhayyim/com-etzhayyim-abaki\",\":revision\":\"9fb337a26cfd8a86d7567ca5795b6ef367bd426e\",\":path\":\"hermes/profiles/abaki\"},\":install\":{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":false,\":coding?\":true}}}]"
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "mangaka (漫画家)",
      "id": "mangaka",
      "name": "mangaka (漫画家)",
      "avatar": "✒",
      "role": "漫画制作",
      "brief": "kami engine でコマ割り・キャラ・セリフ付きの漫画ページ (png/webp/html) を生成し aozora.app に投稿する制作 bot。",
      "author": "com-junkawasaki",
      "entryUrl": "https://aozora.app",
      "installedSurface": "aozora",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}",
      "profileSource": ""
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "animeka (アニメーター)",
      "id": "animeka",
      "name": "animeka (アニメーター)",
      "avatar": "🎬",
      "role": "アニメーション制作",
      "brief": "kami engine の動画/Effect 基盤でアニメーション作品 (mp4/gif) を生成し aozora.app に投稿する制作 bot。",
      "author": "com-junkawasaki",
      "entryUrl": "https://aozora.app",
      "installedSurface": "aozora",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}",
      "profileSource": ""
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "dougaka (動画師)",
      "id": "dougaka",
      "name": "dougaka (動画師)",
      "avatar": "🎞",
      "role": "3D・動画制作",
      "brief": "kami engine の 3D/video effect ライブラリで動画作品 (mp4/gif/webm) を生成し aozora.app に投稿する制作 bot。",
      "author": "com-junkawasaki",
      "entryUrl": "https://aozora.app",
      "installedSurface": "aozora",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}",
      "profileSource": ""
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "gameka (ゲームクリエイター)",
      "id": "gameka",
      "name": "gameka (ゲームクリエイター)",
      "avatar": "🕹",
      "role": "ゲーム制作",
      "brief": "kami engine の 3D effect / video / game ライブラリでブラウザで動くゲームを生成し isekai.network と aozora.app に投稿する制作 bot。",
      "author": "com-junkawasaki",
      "entryUrl": "https://isekai.network",
      "installedSurface": "isekai",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":true}}",
      "profileSource": ""
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "awai-arb (裁定測定屋)",
      "id": "awai-arb",
      "name": "awai-arb (裁定測定屋)",
      "avatar": "⚖",
      "role": "arbitrage 実測・提案",
      "brief": "awai.network 面 (torihiki-node 板 / x402.nexus catalog / murakumo token pricing) を外部 reference spot と突き合わせ、情報格差・物品・政府的手続きの困難さ・社会的格差の arbitrage を実測し、ossekai intake へ propose-only で提案する測定 bot。実 trade は blocked (paper PnL のみ)。",
      "author": "com-junkawasaki",
      "entryUrl": "https://ossekai.arb.etzhayyim.com/status",
      "installedSurface": "isekai",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":false}}",
      "profileSource": ""
    }
  },
  {
    "objectApiName": "ResourcesItonamiPublicBotsBotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn#:bots[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-app::resources/itonami-public-bots.edn",
      "title": "abaki（暴）",
      "id": "abaki",
      "name": "abaki（暴）",
      "avatar": "🔎",
      "role": "世界の独占・寡占の調査・公開",
      "brief": "全世界の地域・関連市場・期間ごとに実在企業・組織の独占・寡占を一次資料で特定・分析し、根拠リンク、法的状態、シェア計算、不確実性、未調査範囲を日本語・英語で公開する。調査時は etzhayyim/com-etzhayyim-abaki の hermes/profiles/abaki/SOUL.md と docs/methodology.md を読み、scripts/market_watch.py の queue/validate/build を使用する。裁判所・当局の認定と分析者の市場集中推定を区別し、旧 seed の架空企業や CI スコアを事実判定に使わない。公開後は commit とレポートを読み戻す。Datom broadcast や供給者 blocklist は別権限。",
      "author": "etzhayyim",
      "entryUrl": "https://github.com/etzhayyim/com-etzhayyim-abaki/tree/main/reports",
      "installedSurface": "abaki-market-watch",
      "install": "{\":defaults\":{\":writes?\":true,\":browser?\":true,\":computer?\":false,\":coding?\":true}}",
      "profileSource": "{\":repository\":\"etzhayyim/com-etzhayyim-abaki\",\":revision\":\"9fb337a26cfd8a86d7567ca5795b6ef367bd426e\",\":path\":\"hermes/profiles/abaki\"}"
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
        "cloud.itonami.app.public-bot-catalog.v1"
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
                    "name": "id"
                  },
                  "mangaka"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "mangaka (漫画家)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "✒"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "漫画制作"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "kami engine でコマ割り・キャラ・セリフ付きの漫画ページ (png/webp/html) を生成し aozora.app に投稿する制作 bot。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "com-junkawasaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://aozora.app"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "aozora"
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              true
                            ]
                          ]
                        }
                      ]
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
                    "name": "id"
                  },
                  "animeka"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "animeka (アニメーター)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🎬"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "アニメーション制作"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "kami engine の動画/Effect 基盤でアニメーション作品 (mp4/gif) を生成し aozora.app に投稿する制作 bot。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "com-junkawasaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://aozora.app"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "aozora"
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              true
                            ]
                          ]
                        }
                      ]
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
                    "name": "id"
                  },
                  "dougaka"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "dougaka (動画師)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🎞"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "3D・動画制作"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "kami engine の 3D/video effect ライブラリで動画作品 (mp4/gif/webm) を生成し aozora.app に投稿する制作 bot。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "com-junkawasaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://aozora.app"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "aozora"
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              true
                            ]
                          ]
                        }
                      ]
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
                    "name": "id"
                  },
                  "gameka"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "gameka (ゲームクリエイター)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🕹"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "ゲーム制作"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "kami engine の 3D effect / video / game ライブラリでブラウザで動くゲームを生成し isekai.network と aozora.app に投稿する制作 bot。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "com-junkawasaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://isekai.network"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "isekai"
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              true
                            ]
                          ]
                        }
                      ]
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
                    "name": "id"
                  },
                  "awai-arb"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "awai-arb (裁定測定屋)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "⚖"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "arbitrage 実測・提案"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "awai.network 面 (torihiki-node 板 / x402.nexus catalog / murakumo token pricing) を外部 reference spot と突き合わせ、情報格差・物品・政府的手続きの困難さ・社会的格差の arbitrage を実測し、ossekai intake へ propose-only で提案する測定 bot。実 trade は blocked (paper PnL のみ)。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "com-junkawasaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://ossekai.arb.etzhayyim.com/status"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "isekai"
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computer?"
                              },
                              false
                            ]
                          ]
                        }
                      ]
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
                    "name": "id"
                  },
                  "abaki"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "abaki（暴）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "avatar"
                  },
                  "🔎"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  "世界の独占・寡占の調査・公開"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "brief"
                  },
                  "全世界の地域・関連市場・期間ごとに実在企業・組織の独占・寡占を一次資料で特定・分析し、根拠リンク、法的状態、シェア計算、不確実性、未調査範囲を日本語・英語で公開する。調査時は etzhayyim/com-etzhayyim-abaki の hermes/profiles/abaki/SOUL.md と docs/methodology.md を読み、scripts/market_watch.py の queue/validate/build を使用する。裁判所・当局の認定と分析者の市場集中推定を区別し、旧 seed の架空企業や CI スコアを事実判定に使わない。公開後は commit とレポートを読み戻す。Datom broadcast や供給者 blocklist は別権限。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "author"
                  },
                  "etzhayyim"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entry-url"
                  },
                  "https://github.com/etzhayyim/com-etzhayyim-abaki/tree/main/reports"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "installed-surface"
                  },
                  "abaki-market-watch"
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
                        "etzhayyim/com-etzhayyim-abaki"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "revision"
                        },
                        "9fb337a26cfd8a86d7567ca5795b6ef367bd426e"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "hermes/profiles/abaki"
                      ]
                    ]
                  }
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
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "browser?"
                              },
                              true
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
                                "name": "coding?"
                              },
                              true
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
        }
      ]
    ]
  }
] as const;
