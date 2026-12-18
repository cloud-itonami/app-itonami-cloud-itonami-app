import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objItonamiSession = defineObject({
  apiName: "ItonamiSession",
  displayName: "Itonami Session",
  pluralDisplayName: "Itonami Sessions",
  description: "A security-first authenticated session on the Itonami agent-work plane, bound to a DID identity and device.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    accountDid: str(),
    deviceId: str(),
    status: str(),
    linkedAt: ts(),
    actorKind: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiApproval = defineObject({
  apiName: "ItonamiApproval",
  displayName: "Itonami Approval",
  pluralDisplayName: "Itonami Approvals",
  description: "An explicit authority-bound approval gate for a sensitive operation within a session.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    sessionId: str(),
    operationName: str(),
    endpointOrigin: str(),
    dataCategories: str(),
    actorKind: str(),
    decision: str(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurableRun = defineObject({
  apiName: "DurableRun",
  displayName: "Durable Run",
  pluralDisplayName: "Durable Runs",
  description: "A resumable agent run tracked by the durable-goal orchestrator, with journal-based incremental snapshots.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    goalDescription: str(),
    status: str(),
    journalSnapshotCount: int(),
    startedAt: ts(),
    lastTickAt: ts(),
    turnCeiling: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotPool = defineObject({
  apiName: "BotPool",
  displayName: "Bot Pool",
  pluralDisplayName: "Bot Pools",
  description: "A rotating pool of bots pinned to specific models, managed by the Murakumo execution plane.",
  primaryKeyPropertyApiName: "poolId",
  titlePropertyApiName: "poolId",
  implementsInterfaces: interfaceMapping,
  properties: {
    poolId: str(),
    poolName: str(),
    botCount: int(),
    pinnedModel: str(),
    cacheHitRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderConnection = defineObject({
  apiName: "ProviderConnection",
  displayName: "Provider Connection",
  pluralDisplayName: "Provider Connections",
  description: "A reviewed connection to an external provider (Murakumo, Kotobase, OpenRouter, etc.) with explicit authority boundaries.",
  primaryKeyPropertyApiName: "connectionId",
  titlePropertyApiName: "connectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    connectionId: str(),
    providerName: str(),
    endpointOrigin: str(),
    reviewed: bool(),
    retryBudget: int(),
    lastHealthCheckAt: ts(),
    poolId: str(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManimaniRecording = defineObject({
  apiName: "ManimaniRecording",
  displayName: "Manimani Recording",
  pluralDisplayName: "Manimani Recordings",
  description: "A credential-redacted session recording for audit and security review purposes.",
  primaryKeyPropertyApiName: "recordingId",
  titlePropertyApiName: "recordingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordingId: str(),
    sessionId: str(),
    status: str(),
    credentialRedactionEnabled: bool(),
    actorKind: str(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionApprovals = defineLink({
  apiName: "sessionApprovals",
  one: {
    object: objItonamiSession,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiApproval,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionRecordings = defineLink({
  apiName: "sessionRecordings",
  one: {
    object: objItonamiSession,
    metadata: {
      apiName: "recordings",
      displayName: "recordings",
      pluralDisplayName: "recordings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManimaniRecording,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRunApprovals = defineLink({
  apiName: "runApprovals",
  one: {
    object: objDurableRun,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiApproval,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPoolConnections = defineLink({
  apiName: "poolConnections",
  one: {
    object: objBotPool,
    metadata: {
      apiName: "connections",
      displayName: "connections",
      pluralDisplayName: "connections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderConnection,
    metadata: {
      apiName: "pool",
      displayName: "pool",
      pluralDisplayName: "pool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "poolId",
});

export const linkRunProviderConnections = defineLink({
  apiName: "runProviderConnections",
  one: {
    object: objDurableRun,
    metadata: {
      apiName: "connections",
      displayName: "connections",
      pluralDisplayName: "connections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderConnection,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCloudAgentWorkspaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCloudAgentWorkspaceGovernedRecords",
      displayName: "itonamiCloudAgentWorkspaceGovernedRecords",
      pluralDisplayName: "itonamiCloudAgentWorkspaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiSession,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiCloudAgentWorkspaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCloudAgentWorkspaceDomainItems",
      displayName: "itonamiCloudAgentWorkspaceDomainItems",
      pluralDisplayName: "itonamiCloudAgentWorkspaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateSession = defineCreateObjectAction({
  objectType: objItonamiSession,
  apiName: "create-session",
  displayName: "Create Session",
  description: "Establish a new security-first session bound to a DID identity and device.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    accountDid: reqStr(),
    deviceId: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantApproval = defineCreateObjectAction({
  objectType: objItonamiApproval,
  apiName: "grant-approval",
  displayName: "Grant Approval",
  description: "Record an explicit authority decision on a pending approval gate.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    sessionId: reqStr(),
    operationName: reqStr(),
    endpointOrigin: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartDurableRun = defineCreateObjectAction({
  objectType: objDurableRun,
  apiName: "start-durable-run",
  displayName: "Start Durable Run",
  description: "Initiate a resumable agent run with a durable goal and turn ceiling.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    goalDescription: reqStr(),
    status: reqStr(),
    journalSnapshotCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProviderConnection = defineCreateObjectAction({
  objectType: objProviderConnection,
  apiName: "register-provider-connection",
  displayName: "Register Provider Connection",
  description: "Register and mark a new external provider connection for security review.",
  status: "active",
  parameterConfiguration: {
    connectionId: reqStr(),
    providerName: reqStr(),
    endpointOrigin: reqStr(),
    reviewed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeRecording = defineCreateObjectAction({
  objectType: objManimaniRecording,
  apiName: "finalize-recording",
  displayName: "Finalize Recording",
  description: "Finalize a session recording with credential redaction applied.",
  status: "active",
  parameterConfiguration: {
    recordingId: reqStr(),
    sessionId: reqStr(),
    status: reqStr(),
    credentialRedactionEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateBotPool = defineCreateObjectAction({
  objectType: objBotPool,
  apiName: "rotate-bot-pool",
  displayName: "Rotate Bot Pool",
  description: "Trigger a rotation of bots within the pool, re-pinning to the current model.",
  status: "active",
  parameterConfiguration: {
    poolId: reqStr(),
    poolName: reqStr(),
    botCount: reqInt(),
    pinnedModel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
