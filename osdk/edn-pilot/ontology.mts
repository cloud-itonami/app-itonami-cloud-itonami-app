// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-cloud-itonami-app
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: mesh/itonami.app.edn (namespace: kotoba.app)
export const objMeshItonamiAppRecord = defineObject({
  apiName: "MeshItonamiAppRecord",
  displayName: "MeshItonamiApp Record",
  pluralDisplayName: "MeshItonamiApp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kotobaAppName: string, // :kotoba.app/name
    kotobaAppVersion: string, // :kotoba.app/version
    kotobaAppComponents: string, // :kotoba.app/components
    kotobaAppPlacement: string, // :kotoba.app/placement
  },
});

// Source: mesh/itonami.app.edn (namespace: :kotoba.app/components)
export const objMeshItonamiAppKotobaAppComponentsItem = defineObject({
  apiName: "MeshItonamiAppKotobaAppComponentsItem",
  displayName: "MeshItonamiApp :kotoba.app/components Item",
  pluralDisplayName: "MeshItonamiApp :kotoba.app/components Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    name: string, // :name
    src: string, // :src
    scale: integer, // :scale
    triggers: string, // :triggers
    requires: string, // :requires
  },
});

// Source: resources/cloud/itonami/app/kotoba.app.edn (namespace: kotoba.app)
export const objAppKotobaAppRecord = defineObject({
  apiName: "AppKotobaAppRecord",
  displayName: "AppKotobaApp Record",
  pluralDisplayName: "AppKotobaApp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kotobaAppId: string, // :kotoba.app/id
    kotobaAppKind: string, // :kotoba.app/kind
    kotobaGraphCid: string, // :kotoba.graph/cid
    kotobaAppLatest: string, // :kotoba.app/latest
    kotobaAppBundleCid: string, // :kotoba.app/bundle-cid
    kotobaGraphName: string, // :kotoba.graph/name
    kotobaAppVersion: string, // :kotoba.app/version
    latest: string, // :latest
    graph: string, // :graph
    kotobaAppEmbedUrl: string, // :kotoba.app/embed-url
    kotobaAppAppviewOf: string, // :kotoba.app/appview-of
    published: string, // :published
  },
});

// Source: resources/hermes-registry-bots.edn (namespace: hermes-registry-bots)
export const objResourcesHermesRegistryBotsRecord = defineObject({
  apiName: "ResourcesHermesRegistryBotsRecord",
  displayName: "ResourcesHermesRegistryBots Record",
  pluralDisplayName: "ResourcesHermesRegistryBots Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    registry: string, // :registry
    bots: string, // :bots
  },
});

// Source: resources/hermes-registry-bots.edn (namespace: :bots)
export const objResourcesHermesRegistryBotsBotsItem = defineObject({
  apiName: "ResourcesHermesRegistryBotsBotsItem",
  displayName: "ResourcesHermesRegistryBots :bots Item",
  pluralDisplayName: "ResourcesHermesRegistryBots :bots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    install: string, // :install
    name: string, // :name
    registry: string, // :registry
    profileSource: string, // :profile-source
    author: string, // :author
    installedSurface: string, // :installed-surface
    brief: string, // :brief
    id: string, // :id
    avatar: string, // :avatar
    entryUrl: string, // :entry-url
  },
});

// Source: resources/itonami-public-bots.edn (namespace: itonami-public-bots)
export const objResourcesItonamiPublicBotsRecord = defineObject({
  apiName: "ResourcesItonamiPublicBotsRecord",
  displayName: "ResourcesItonamiPublicBots Record",
  pluralDisplayName: "ResourcesItonamiPublicBots Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    bots: string, // :bots
  },
});

// Source: resources/itonami-public-bots.edn (namespace: :bots)
export const objResourcesItonamiPublicBotsBotsItem = defineObject({
  apiName: "ResourcesItonamiPublicBotsBotsItem",
  displayName: "ResourcesItonamiPublicBots :bots Item",
  pluralDisplayName: "ResourcesItonamiPublicBots :bots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    name: string, // :name
    avatar: string, // :avatar
    role: string, // :role
    brief: string, // :brief
    author: string, // :author
    entryUrl: string, // :entry-url
    installedSurface: string, // :installed-surface
    install: string, // :install
    profileSource: string, // :profile-source
  },
});

// Source: resources/itonami-registry-bots.edn (namespace: itonami-registry-bots)
export const objResourcesItonamiRegistryBotsRecord = defineObject({
  apiName: "ResourcesItonamiRegistryBotsRecord",
  displayName: "ResourcesItonamiRegistryBots Record",
  pluralDisplayName: "ResourcesItonamiRegistryBots Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    registry: string, // :registry
    bots: string, // :bots
  },
});

// Source: resources/itonami-registry-bots.edn (namespace: :bots)
export const objResourcesItonamiRegistryBotsBotsItem = defineObject({
  apiName: "ResourcesItonamiRegistryBotsBotsItem",
  displayName: "ResourcesItonamiRegistryBots :bots Item",
  pluralDisplayName: "ResourcesItonamiRegistryBots :bots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    install: string, // :install
    name: string, // :name
    registry: string, // :registry
    profileSource: string, // :profile-source
    author: string, // :author
    installedSurface: string, // :installed-surface
    brief: string, // :brief
    id: string, // :id
    avatar: string, // :avatar
    entryUrl: string, // :entry-url
  },
});

// Source: resources/cloud/itonami/app/oracle/fleet-core.kir.edn (namespace: fleet-core.kir)
export const objOracleFleetCoreKirRecord = defineObject({
  apiName: "OracleFleetCoreKirRecord",
  displayName: "OracleFleetCoreKir Record",
  pluralDisplayName: "OracleFleetCoreKir Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    format: string, // :format
    signature: string, // :signature
    functions: string, // :functions
    oracleValue: string, // :oracle-value
    schemaIdentities: string, // :schema-identities
    exports: string, // :exports
    schemas: string, // :schemas
    effects: string, // :effects
    blocks: string, // :blocks
    entry: string, // :entry
  },
});

// Source: resources/cloud/itonami/app/oracle/fleet-core.kir.edn (namespace: :functions)
export const objOracleFleetCoreKirFunctionsItem = defineObject({
  apiName: "OracleFleetCoreKirFunctionsItem",
  displayName: "OracleFleetCoreKir :functions Item",
  pluralDisplayName: "OracleFleetCoreKir :functions Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    name: string, // :name
    params: string, // :params
    result: string, // :result
    effects: string, // :effects
    body: string, // :body
    paramTypes: string, // :param-types
  },
});

// Source: mobile/shell-policy.edn (namespace: shell-policy)
export const objMobileShellPolicyRecord = defineObject({
  apiName: "MobileShellPolicyRecord",
  displayName: "MobileShellPolicy Record",
  pluralDisplayName: "MobileShellPolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
    deny: string, // :deny
    audit: boolean, // :audit
  },
});

// Source: resources/cloud/itonami/app/oracle/policy.kir.edn (namespace: policy.kir)
export const objOraclePolicyKirRecord = defineObject({
  apiName: "OraclePolicyKirRecord",
  displayName: "OraclePolicyKir Record",
  pluralDisplayName: "OraclePolicyKir Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    format: string, // :format
    signature: string, // :signature
    functions: string, // :functions
    oracleValue: string, // :oracle-value
    schemaIdentities: string, // :schema-identities
    exports: string, // :exports
    schemas: string, // :schemas
    effects: string, // :effects
    blocks: string, // :blocks
    entry: string, // :entry
  },
});

// Source: resources/cloud/itonami/app/oracle/policy.kir.edn (namespace: :functions)
export const objOraclePolicyKirFunctionsItem = defineObject({
  apiName: "OraclePolicyKirFunctionsItem",
  displayName: "OraclePolicyKir :functions Item",
  pluralDisplayName: "OraclePolicyKir :functions Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    name: string, // :name
    params: string, // :params
    result: string, // :result
    effects: string, // :effects
    body: string, // :body
    paramTypes: string, // :param-types
  },
});

// Source: resources/cloud/itonami/app/product-policy-index.edn (namespace: product-policy-index)
export const objAppProductPolicyIndexRecord = defineObject({
  apiName: "AppProductPolicyIndexRecord",
  displayName: "AppProductPolicyIndex Record",
  pluralDisplayName: "AppProductPolicyIndex Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    publicationState: string, // :publication-state
    sourceProvenance: string, // :source-provenance
    productRepositoryIntegration: string, // :product-repository-integration
    description: string, // :description
    benchmarkRuntime: string, // :benchmark-runtime
    selfhostBrowserTarget: string, // :selfhost-browser-target
    productionChainProfile: string, // :production-chain-profile
    domains: string, // :domains
    sharedPolicies: string, // :shared-policies
    sharedHostDomains: string, // :shared-host-domains
    sharedItonamiCores: string, // :shared-itonami-cores
  },
});

// Source: resources/cloud/itonami/app/product-policy-index.edn (namespace: :shared-itonami-cores)
export const objAppProductPolicyIndexSharedItonamiCoresItem = defineObject({
  apiName: "AppProductPolicyIndexSharedItonamiCoresItem",
  displayName: "AppProductPolicyIndex :shared-itonami-cores Item",
  pluralDisplayName: "AppProductPolicyIndex :shared-itonami-cores Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    core: string, // :core
    source: string, // :source
    state: string, // :state
  },
});

// Source: .itonami/profiles/jun.edn (namespace: profile)
export const objProfilesJunRecord = defineObject({
  apiName: "ProfilesJunRecord",
  displayName: "ProfilesJun Record",
  pluralDisplayName: "ProfilesJun Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    profileSchema: string, // :profile/schema
    profileId: string, // :profile/id
    profileFor: string, // :profile/for
    botName: string, // :bot/name
    botBrief: string, // :bot/brief
    botContextRefs: string, // :bot/context-refs
  },
});

// Source: .itonami/profiles/jun.edn (namespace: :bot/context-refs)
export const objProfilesJunBotContextRefsItem = defineObject({
  apiName: "ProfilesJunBotContextRefsItem",
  displayName: "ProfilesJun :bot/context-refs Item",
  pluralDisplayName: "ProfilesJun :bot/context-refs Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    target: string, // :target
  },
});

// Source: .itonami/profiles/shared.edn (namespace: profile)
export const objProfilesSharedRecord = defineObject({
  apiName: "ProfilesSharedRecord",
  displayName: "ProfilesShared Record",
  pluralDisplayName: "ProfilesShared Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    profileSchema: string, // :profile/schema
    profileId: string, // :profile/id
    profileDefault: boolean, // :profile/default?
    botName: string, // :bot/name
    botBrief: string, // :bot/brief
    botContextRefs: string, // :bot/context-refs
  },
});

// Source: .itonami/profiles/shared.edn (namespace: :bot/context-refs)
export const objProfilesSharedBotContextRefsItem = defineObject({
  apiName: "ProfilesSharedBotContextRefsItem",
  displayName: "ProfilesShared :bot/context-refs Item",
  pluralDisplayName: "ProfilesShared :bot/context-refs Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    target: string, // :target
  },
});

// Source: app.kotoba.edn (namespace: app)
export const objAppKotobaRecord = defineObject({
  apiName: "AppKotobaRecord",
  displayName: "AppKotoba Record",
  pluralDisplayName: "AppKotoba Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    appId: string, // :app/id
    appName: string, // :app/name
    appVersion: string, // :app/version
    appIcon: string, // :app/icon
    runtime: string, // :runtime
    localContracts: string, // :local/contracts
  },
});

// ── Directed Links (21) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-mesh-itonami-app-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMeshItonamiAppRecord" } },
  toMany: { object: objMeshItonamiAppRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-mesh-itonami-app-kotoba-app-components-item-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMeshItonamiAppKotobaAppComponentsItem" } },
  toMany: { object: objMeshItonamiAppKotobaAppComponentsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-app-kotoba-app-record-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppKotobaAppRecord" } },
  toMany: { object: objAppKotobaAppRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-resources-hermes-registry-bots-record-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesHermesRegistryBotsRecord" } },
  toMany: { object: objResourcesHermesRegistryBotsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-resources-hermes-registry-bots-bots-item-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesHermesRegistryBotsBotsItem" } },
  toMany: { object: objResourcesHermesRegistryBotsBotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-resources-itonami-public-bots-record-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesItonamiPublicBotsRecord" } },
  toMany: { object: objResourcesItonamiPublicBotsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-resources-itonami-public-bots-bots-item-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesItonamiPublicBotsBotsItem" } },
  toMany: { object: objResourcesItonamiPublicBotsBotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-resources-itonami-registry-bots-record-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesItonamiRegistryBotsRecord" } },
  toMany: { object: objResourcesItonamiRegistryBotsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-resources-itonami-registry-bots-bots-item-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesItonamiRegistryBotsBotsItem" } },
  toMany: { object: objResourcesItonamiRegistryBotsBotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-oracle-fleet-core-kir-record-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOracleFleetCoreKirRecord" } },
  toMany: { object: objOracleFleetCoreKirRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-oracle-fleet-core-kir-functions-item-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOracleFleetCoreKirFunctionsItem" } },
  toMany: { object: objOracleFleetCoreKirFunctionsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-mobile-shell-policy-record-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMobileShellPolicyRecord" } },
  toMany: { object: objMobileShellPolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-oracle-policy-kir-record-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOraclePolicyKirRecord" } },
  toMany: { object: objOraclePolicyKirRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-oracle-policy-kir-functions-item-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOraclePolicyKirFunctionsItem" } },
  toMany: { object: objOraclePolicyKirFunctionsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-app-product-policy-index-record-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppProductPolicyIndexRecord" } },
  toMany: { object: objAppProductPolicyIndexRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-app-product-policy-index-shared-itonami-cores-item-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppProductPolicyIndexSharedItonamiCoresItem" } },
  toMany: { object: objAppProductPolicyIndexSharedItonamiCoresItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-profiles-jun-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsProfilesJunRecord" } },
  toMany: { object: objProfilesJunRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-profiles-jun-bot-context-refs-item-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsProfilesJunBotContextRefsItem" } },
  toMany: { object: objProfilesJunBotContextRefsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-profiles-shared-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsProfilesSharedRecord" } },
  toMany: { object: objProfilesSharedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-profiles-shared-bot-context-refs-item-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsProfilesSharedBotContextRefsItem" } },
  toMany: { object: objProfilesSharedBotContextRefsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-app-kotoba-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppKotobaRecord" } },
  toMany: { object: objAppKotobaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createMeshItonamiAppRecord = defineCreateObjectAction({
  objectType: objMeshItonamiAppRecord,
  apiName: "create-mesh-itonami-app-record",
  displayName: "Create MeshItonamiApp Record",
  primaryKeyOption: "userInput",
});
export const modifyMeshItonamiAppRecord = defineModifyObjectAction({
  objectType: objMeshItonamiAppRecord,
  apiName: "modify-mesh-itonami-app-record",
  displayName: "Modify MeshItonamiApp Record",
});
export const createMeshItonamiAppKotobaAppComponentsItem = defineCreateObjectAction({
  objectType: objMeshItonamiAppKotobaAppComponentsItem,
  apiName: "create-mesh-itonami-app-kotoba-app-components-item",
  displayName: "Create MeshItonamiApp :kotoba.app/components Item",
  primaryKeyOption: "userInput",
});
export const modifyMeshItonamiAppKotobaAppComponentsItem = defineModifyObjectAction({
  objectType: objMeshItonamiAppKotobaAppComponentsItem,
  apiName: "modify-mesh-itonami-app-kotoba-app-components-item",
  displayName: "Modify MeshItonamiApp :kotoba.app/components Item",
});
export const createAppKotobaAppRecord = defineCreateObjectAction({
  objectType: objAppKotobaAppRecord,
  apiName: "create-app-kotoba-app-record",
  displayName: "Create AppKotobaApp Record",
  primaryKeyOption: "userInput",
});
export const modifyAppKotobaAppRecord = defineModifyObjectAction({
  objectType: objAppKotobaAppRecord,
  apiName: "modify-app-kotoba-app-record",
  displayName: "Modify AppKotobaApp Record",
});
export const createResourcesHermesRegistryBotsRecord = defineCreateObjectAction({
  objectType: objResourcesHermesRegistryBotsRecord,
  apiName: "create-resources-hermes-registry-bots-record",
  displayName: "Create ResourcesHermesRegistryBots Record",
  primaryKeyOption: "userInput",
});
export const modifyResourcesHermesRegistryBotsRecord = defineModifyObjectAction({
  objectType: objResourcesHermesRegistryBotsRecord,
  apiName: "modify-resources-hermes-registry-bots-record",
  displayName: "Modify ResourcesHermesRegistryBots Record",
});
export const createResourcesHermesRegistryBotsBotsItem = defineCreateObjectAction({
  objectType: objResourcesHermesRegistryBotsBotsItem,
  apiName: "create-resources-hermes-registry-bots-bots-item",
  displayName: "Create ResourcesHermesRegistryBots :bots Item",
  primaryKeyOption: "userInput",
});
export const modifyResourcesHermesRegistryBotsBotsItem = defineModifyObjectAction({
  objectType: objResourcesHermesRegistryBotsBotsItem,
  apiName: "modify-resources-hermes-registry-bots-bots-item",
  displayName: "Modify ResourcesHermesRegistryBots :bots Item",
});
export const createResourcesItonamiPublicBotsRecord = defineCreateObjectAction({
  objectType: objResourcesItonamiPublicBotsRecord,
  apiName: "create-resources-itonami-public-bots-record",
  displayName: "Create ResourcesItonamiPublicBots Record",
  primaryKeyOption: "userInput",
});
export const modifyResourcesItonamiPublicBotsRecord = defineModifyObjectAction({
  objectType: objResourcesItonamiPublicBotsRecord,
  apiName: "modify-resources-itonami-public-bots-record",
  displayName: "Modify ResourcesItonamiPublicBots Record",
});
export const createResourcesItonamiPublicBotsBotsItem = defineCreateObjectAction({
  objectType: objResourcesItonamiPublicBotsBotsItem,
  apiName: "create-resources-itonami-public-bots-bots-item",
  displayName: "Create ResourcesItonamiPublicBots :bots Item",
  primaryKeyOption: "userInput",
});
export const modifyResourcesItonamiPublicBotsBotsItem = defineModifyObjectAction({
  objectType: objResourcesItonamiPublicBotsBotsItem,
  apiName: "modify-resources-itonami-public-bots-bots-item",
  displayName: "Modify ResourcesItonamiPublicBots :bots Item",
});
export const createResourcesItonamiRegistryBotsRecord = defineCreateObjectAction({
  objectType: objResourcesItonamiRegistryBotsRecord,
  apiName: "create-resources-itonami-registry-bots-record",
  displayName: "Create ResourcesItonamiRegistryBots Record",
  primaryKeyOption: "userInput",
});
export const modifyResourcesItonamiRegistryBotsRecord = defineModifyObjectAction({
  objectType: objResourcesItonamiRegistryBotsRecord,
  apiName: "modify-resources-itonami-registry-bots-record",
  displayName: "Modify ResourcesItonamiRegistryBots Record",
});
export const createResourcesItonamiRegistryBotsBotsItem = defineCreateObjectAction({
  objectType: objResourcesItonamiRegistryBotsBotsItem,
  apiName: "create-resources-itonami-registry-bots-bots-item",
  displayName: "Create ResourcesItonamiRegistryBots :bots Item",
  primaryKeyOption: "userInput",
});
export const modifyResourcesItonamiRegistryBotsBotsItem = defineModifyObjectAction({
  objectType: objResourcesItonamiRegistryBotsBotsItem,
  apiName: "modify-resources-itonami-registry-bots-bots-item",
  displayName: "Modify ResourcesItonamiRegistryBots :bots Item",
});
export const createOracleFleetCoreKirRecord = defineCreateObjectAction({
  objectType: objOracleFleetCoreKirRecord,
  apiName: "create-oracle-fleet-core-kir-record",
  displayName: "Create OracleFleetCoreKir Record",
  primaryKeyOption: "userInput",
});
export const modifyOracleFleetCoreKirRecord = defineModifyObjectAction({
  objectType: objOracleFleetCoreKirRecord,
  apiName: "modify-oracle-fleet-core-kir-record",
  displayName: "Modify OracleFleetCoreKir Record",
});
export const createOracleFleetCoreKirFunctionsItem = defineCreateObjectAction({
  objectType: objOracleFleetCoreKirFunctionsItem,
  apiName: "create-oracle-fleet-core-kir-functions-item",
  displayName: "Create OracleFleetCoreKir :functions Item",
  primaryKeyOption: "userInput",
});
export const modifyOracleFleetCoreKirFunctionsItem = defineModifyObjectAction({
  objectType: objOracleFleetCoreKirFunctionsItem,
  apiName: "modify-oracle-fleet-core-kir-functions-item",
  displayName: "Modify OracleFleetCoreKir :functions Item",
});
export const createMobileShellPolicyRecord = defineCreateObjectAction({
  objectType: objMobileShellPolicyRecord,
  apiName: "create-mobile-shell-policy-record",
  displayName: "Create MobileShellPolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyMobileShellPolicyRecord = defineModifyObjectAction({
  objectType: objMobileShellPolicyRecord,
  apiName: "modify-mobile-shell-policy-record",
  displayName: "Modify MobileShellPolicy Record",
});
export const createOraclePolicyKirRecord = defineCreateObjectAction({
  objectType: objOraclePolicyKirRecord,
  apiName: "create-oracle-policy-kir-record",
  displayName: "Create OraclePolicyKir Record",
  primaryKeyOption: "userInput",
});
export const modifyOraclePolicyKirRecord = defineModifyObjectAction({
  objectType: objOraclePolicyKirRecord,
  apiName: "modify-oracle-policy-kir-record",
  displayName: "Modify OraclePolicyKir Record",
});
export const createOraclePolicyKirFunctionsItem = defineCreateObjectAction({
  objectType: objOraclePolicyKirFunctionsItem,
  apiName: "create-oracle-policy-kir-functions-item",
  displayName: "Create OraclePolicyKir :functions Item",
  primaryKeyOption: "userInput",
});
export const modifyOraclePolicyKirFunctionsItem = defineModifyObjectAction({
  objectType: objOraclePolicyKirFunctionsItem,
  apiName: "modify-oracle-policy-kir-functions-item",
  displayName: "Modify OraclePolicyKir :functions Item",
});
export const createAppProductPolicyIndexRecord = defineCreateObjectAction({
  objectType: objAppProductPolicyIndexRecord,
  apiName: "create-app-product-policy-index-record",
  displayName: "Create AppProductPolicyIndex Record",
  primaryKeyOption: "userInput",
});
export const modifyAppProductPolicyIndexRecord = defineModifyObjectAction({
  objectType: objAppProductPolicyIndexRecord,
  apiName: "modify-app-product-policy-index-record",
  displayName: "Modify AppProductPolicyIndex Record",
});
export const createAppProductPolicyIndexSharedItonamiCoresItem = defineCreateObjectAction({
  objectType: objAppProductPolicyIndexSharedItonamiCoresItem,
  apiName: "create-app-product-policy-index-shared-itonami-cores-item",
  displayName: "Create AppProductPolicyIndex :shared-itonami-cores Item",
  primaryKeyOption: "userInput",
});
export const modifyAppProductPolicyIndexSharedItonamiCoresItem = defineModifyObjectAction({
  objectType: objAppProductPolicyIndexSharedItonamiCoresItem,
  apiName: "modify-app-product-policy-index-shared-itonami-cores-item",
  displayName: "Modify AppProductPolicyIndex :shared-itonami-cores Item",
});
export const createProfilesJunRecord = defineCreateObjectAction({
  objectType: objProfilesJunRecord,
  apiName: "create-profiles-jun-record",
  displayName: "Create ProfilesJun Record",
  primaryKeyOption: "userInput",
});
export const modifyProfilesJunRecord = defineModifyObjectAction({
  objectType: objProfilesJunRecord,
  apiName: "modify-profiles-jun-record",
  displayName: "Modify ProfilesJun Record",
});
export const createProfilesJunBotContextRefsItem = defineCreateObjectAction({
  objectType: objProfilesJunBotContextRefsItem,
  apiName: "create-profiles-jun-bot-context-refs-item",
  displayName: "Create ProfilesJun :bot/context-refs Item",
  primaryKeyOption: "userInput",
});
export const modifyProfilesJunBotContextRefsItem = defineModifyObjectAction({
  objectType: objProfilesJunBotContextRefsItem,
  apiName: "modify-profiles-jun-bot-context-refs-item",
  displayName: "Modify ProfilesJun :bot/context-refs Item",
});
export const createProfilesSharedRecord = defineCreateObjectAction({
  objectType: objProfilesSharedRecord,
  apiName: "create-profiles-shared-record",
  displayName: "Create ProfilesShared Record",
  primaryKeyOption: "userInput",
});
export const modifyProfilesSharedRecord = defineModifyObjectAction({
  objectType: objProfilesSharedRecord,
  apiName: "modify-profiles-shared-record",
  displayName: "Modify ProfilesShared Record",
});
export const createProfilesSharedBotContextRefsItem = defineCreateObjectAction({
  objectType: objProfilesSharedBotContextRefsItem,
  apiName: "create-profiles-shared-bot-context-refs-item",
  displayName: "Create ProfilesShared :bot/context-refs Item",
  primaryKeyOption: "userInput",
});
export const modifyProfilesSharedBotContextRefsItem = defineModifyObjectAction({
  objectType: objProfilesSharedBotContextRefsItem,
  apiName: "modify-profiles-shared-bot-context-refs-item",
  displayName: "Modify ProfilesShared :bot/context-refs Item",
});
export const createAppKotobaRecord = defineCreateObjectAction({
  objectType: objAppKotobaRecord,
  apiName: "create-app-kotoba-record",
  displayName: "Create AppKotoba Record",
  primaryKeyOption: "userInput",
});
export const modifyAppKotobaRecord = defineModifyObjectAction({
  objectType: objAppKotobaRecord,
  apiName: "modify-app-kotoba-record",
  displayName: "Modify AppKotoba Record",
});
