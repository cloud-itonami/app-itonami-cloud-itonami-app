import {
  defineCreateObjectAction,
  defineCreateOrModifyObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

export const itonamiSession = defineObject({
  apiName: "ItonamiSession",
  displayName: "Itonami Session",
  pluralDisplayName: "Itonami Sessions",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  properties: {
    sessionId: str(),
    accountDid: str(),
    deviceId: str(),
    status: str(),
    linkedAt: ts(),
    actorKind: str(),
  },
});

export const itonamiApproval = defineObject({
  apiName: "ItonamiApproval",
  displayName: "Itonami Approval",
  pluralDisplayName: "Itonami Approvals",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "operationName",
  properties: {
    approvalId: str(),
    sessionId: str(),
    operationName: str(),
    endpointOrigin: str(),
    dataCategories: str(),
    actorKind: str(),
    decision: str(),
    decidedAt: ts(),
  },
});

export const manimaniRecording = defineObject({
  apiName: "ManimaniRecording",
  displayName: "Manimani Recording",
  pluralDisplayName: "Manimani Recordings",
  primaryKeyPropertyApiName: "recordingId",
  titlePropertyApiName: "recordingId",
  properties: {
    recordingId: str(),
    sessionId: str(),
    status: str(),
    credentialRedactionEnabled: bool(),
    actorKind: str(),
    startedAt: ts(),
  },
});

export const itonamiSessionApprovals = defineLink({
  apiName: "itonami-session-approvals",
  one: { object: itonamiSession, metadata: { apiName: "approvals" } },
  toMany: { object: itonamiApproval, metadata: { apiName: "session" } },
  manyForeignKeyProperty: "sessionId",
});

export const itonamiSessionRecordings = defineLink({
  apiName: "itonami-session-recordings",
  one: { object: itonamiSession, metadata: { apiName: "recordings" } },
  toMany: { object: manimaniRecording, metadata: { apiName: "session" } },
  manyForeignKeyProperty: "sessionId",
});

export const linkItonamiSession = defineCreateObjectAction({
  objectType: itonamiSession,
  apiName: "link-itonami-session",
  displayName: "セッションを連携する",
  description: "itonami.session.link → ItonamiSession. Link an Itonami account session to this device.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    sessionId: { customParameterType: "string", required: true },
    accountDid: { customParameterType: "string", required: true },
    deviceId: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["linked", "pending"]),
    },
    linkedAt: { customParameterType: "timestamp", required: true },
    actorKind: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["human", "agent"]),
    },
  },
});

export const grantItonamiApproval = defineCreateObjectAction({
  objectType: itonamiApproval,
  apiName: "grant-itonami-approval",
  displayName: "外部操作承認を確定する",
  description: "itonami.approval.grant → ItonamiApproval. Irreversible human-only operation consent record.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    approvalId: { customParameterType: "string", required: true },
    sessionId: { customParameterType: "string", required: true },
    operationName: { customParameterType: "string", required: true },
    endpointOrigin: { customParameterType: "string", required: true },
    dataCategories: { customParameterType: "string", required: true },
    actorKind: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["human"]),
    },
    decision: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["approved", "denied"]),
    },
    decidedAt: { customParameterType: "timestamp", required: true },
  },
});

export const startManimaniRecording = defineCreateObjectAction({
  objectType: manimaniRecording,
  apiName: "start-manimani-recording",
  displayName: "Manimani 録画を開始する",
  description: "manimani.recording.start → ManimaniRecording. Start Manimani capture with credential redaction.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    recordingId: { customParameterType: "string", required: true },
    sessionId: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["recording", "paused", "stopped"]),
    },
    credentialRedactionEnabled: { customParameterType: "boolean", required: true },
    actorKind: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(["human", "agent"]),
    },
    startedAt: { customParameterType: "timestamp", required: true },
  },
});

// ---------------------------------------------------------------------------
// Work governance — mirrors src/cloud/itonami/app/work_governance.cljk and
// work_runtime.cljk as served by /api/work-governance/*. These definitions are
// not free-standing: conformance/bindings.mts binds every property to the EDN
// key the implementation reads, and conformance.test.mts fails when the two
// disagree (statuses, required fields, routes, authority).

const int = () => ({ type: "integer" as const });
const strList = () => ({ type: "string" as const, array: true });

export const WORK_ITEM_STATUSES = [
  "backlog",
  "cancelled",
  "done",
  "failed",
  "held",
  "leased",
  "ready",
  "rejected",
  "review",
  "running",
] as const;

export const VERIFICATION_KINDS = ["artifact", "review", "test"] as const;

export const workItem = defineObject({
  apiName: "WorkItem",
  displayName: "Work Item",
  pluralDisplayName: "Work Items",
  primaryKeyPropertyApiName: "workItemId",
  titlePropertyApiName: "title",
  properties: {
    workItemId: str(),
    organization: str(),
    project: str(),
    title: str(),
    capability: str(),
    yakuwari: str(),
    contentHash: str(),
    status: str(),
    priority: int(),
    submittedBy: str(),
    agentRun: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const approvalPolicy = defineObject({
  apiName: "ApprovalPolicy",
  displayName: "Approval Policy",
  pluralDisplayName: "Approval Policies",
  primaryKeyPropertyApiName: "approvalPolicyId",
  titlePropertyApiName: "capability",
  properties: {
    approvalPolicyId: str(),
    organization: str(),
    capability: str(),
    eligibleRoles: strList(),
    minimum: int(),
    requiresUserVerification: bool(),
    separationOfDuties: bool(),
    rejectionMode: str(),
  },
});

export const verificationReceipt = defineObject({
  apiName: "VerificationReceipt",
  displayName: "Verification Receipt",
  pluralDisplayName: "Verification Receipts",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "kind",
  properties: {
    receiptId: str(),
    workItem: str(),
    agentRun: str(),
    contentHash: str(),
    kind: str(),
    evidenceHash: str(),
    verifier: str(),
    userVerified: bool(),
  },
});

export const workItemVerifications = defineLink({
  apiName: "work-item-verifications",
  one: { object: workItem, metadata: { apiName: "verifications" } },
  toMany: { object: verificationReceipt, metadata: { apiName: "workItemRef" } },
  manyForeignKeyProperty: "workItem",
});

// Status-only transitions edit nothing but `status`; the server derives the
// rest from the ledger, so exposing them as parameters would be a promise the
// implementation does not keep.
const NOT_STATUS = [
  "organization",
  "project",
  "title",
  "capability",
  "yakuwari",
  "contentHash",
  "priority",
  "submittedBy",
  "agentRun",
  "createdAt",
  "updatedAt",
];

const required = (customParameterType: "string" | "integer" | "boolean" | "stringList") => ({
  customParameterType,
  required: true,
});
const optional = (customParameterType: "string" | "integer" | "boolean" | "stringList" | "timestamp") => ({
  customParameterType,
  required: false,
});

export const putWorkItem = defineCreateOrModifyObjectAction({
  objectType: workItem,
  apiName: "put-work-item",
  displayName: "Work Item を登録・更新する",
  description:
    "work.item.put → WorkItem. POST /api/work-governance/work-items (app session, work-governance/admin role).",
  parameterConfiguration: {
    workItemId: required("string"),
    organization: required("string"),
    project: required("string"),
    title: required("string"),
    capability: required("string"),
    yakuwari: required("string"),
    contentHash: required("string"),
    status: { ...optional("string"), allowedValues: oneOf(WORK_ITEM_STATUSES) },
    priority: optional("integer"),
    submittedBy: optional("string"),
    agentRun: optional("string"),
    createdAt: optional("timestamp"),
    updatedAt: optional("timestamp"),
  },
});

export const putApprovalPolicy = defineCreateOrModifyObjectAction({
  objectType: approvalPolicy,
  apiName: "put-approval-policy",
  displayName: "承認ポリシーを登録・更新する",
  description:
    "approval.policy.put → ApprovalPolicy. POST /api/work-governance/approval-policies (app session, admin role).",
  parameterConfiguration: {
    approvalPolicyId: required("string"),
    organization: required("string"),
    capability: required("string"),
    eligibleRoles: required("stringList"),
    minimum: optional("integer"),
    requiresUserVerification: optional("boolean"),
    separationOfDuties: optional("boolean"),
    rejectionMode: { ...optional("string"), allowedValues: oneOf(["veto"]) },
  },
});

export const recordVerification = defineCreateObjectAction({
  objectType: verificationReceipt,
  apiName: "record-work-verification",
  displayName: "検証証跡を記録する",
  description:
    "work.verification.record → VerificationReceipt. POST /api/work-governance/work-items/{work-item}/verifications. Review evidence is refused here; it needs the Passkey review route.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    receiptId: required("string"),
    workItem: required("string"),
    agentRun: required("string"),
    contentHash: required("string"),
    kind: { ...required("string"), allowedValues: oneOf(VERIFICATION_KINDS) },
    evidenceHash: required("string"),
    verifier: required("string"),
    userVerified: optional("boolean"),
  },
});

export const completeWorkItem = defineModifyObjectAction({
  objectType: workItem,
  apiName: "complete-work-item",
  displayName: "Work Item を完了にする",
  description:
    "work.item.complete → WorkItem review→done. POST /api/work-governance/work-items/{work-item}/complete; refused unless every required verification kind is present for the current content and AgentRun.",
  excludedProperties: NOT_STATUS,
  parameterConfiguration: {
    status: { ...required("string"), allowedValues: oneOf(["done"]) },
  },
});

export const approvalDecision = defineObject({
  apiName: "ApprovalDecision",
  displayName: "Approval Decision",
  pluralDisplayName: "Approval Decisions",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decision",
  properties: {
    decisionId: str(),
    workItem: str(),
    actor: str(),
    contentHash: str(),
    decision: str(),
    userVerified: bool(),
    policy: str(),
  },
});

export const workItemApprovalDecisions = defineLink({
  apiName: "work-item-approval-decisions",
  one: { object: workItem, metadata: { apiName: "approvalDecisions" } },
  toMany: { object: approvalDecision, metadata: { apiName: "approvedWorkItem" } },
  manyForeignKeyProperty: "workItem",
});

// A decision never moves the WorkItem by itself: approval-state folds the
// content-bound, eligible, user-verified decisions under the policy, and the
// reconciler routes the item from that fold.
export const decideWorkItemApproval = defineCreateObjectAction({
  objectType: approvalDecision,
  apiName: "decide-work-item-approval",
  displayName: "Work Item の承認・却下を確定する（Passkey）",
  description:
    "work.item.approve → ApprovalDecision. POST …/approve/start then …/approve/finish: a human WebAuthn user-verifying ceremony bound to the item's content hash; no agent or bearer token can produce it.",
  primaryKeyOption: "autoGenerated",
  parameterConfiguration: {
    workItem: required("string"),
    decision: { ...required("string"), allowedValues: oneOf(["approved", "rejected"]) },
  },
  excludedProperties: ["actor", "contentHash", "userVerified", "policy"],
});

// Review evidence is a VerificationReceipt of kind `review` that only a
// user-verified Person who is not the submitter can produce; the item stays in
// `review` until complete-work-item.
export const reviewWorkItem = defineCreateObjectAction({
  objectType: verificationReceipt,
  apiName: "review-work-item",
  displayName: "Work Item のレビューを確定する（Passkey）",
  description:
    "work.item.review → VerificationReceipt(kind=review). POST …/review/start then …/review/finish: a human WebAuthn ceremony.",
  primaryKeyOption: "autoGenerated",
  parameterConfiguration: {
    workItem: required("string"),
  },
  excludedProperties: ["agentRun", "contentHash", "kind", "evidenceHash", "verifier", "userVerified"],
});
