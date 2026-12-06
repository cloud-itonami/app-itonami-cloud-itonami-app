/**
 * The binding between the OSDK spec (../ontology.mts, ../semantic-view.mts) and
 * the implementation (../../src/**). Every entry here is a claim the
 * conformance gate checks against what the implementation actually does; none
 * of it is trusted on its own.
 *
 * - Every ontology action is either bound to the routes that implement it, or
 *   listed in SPEC_ONLY_ACTIONS with the reason no route exists yet.
 * - Every route the server serves is either bound to an action, or recorded in
 *   route-ledger.json as not yet modeled. A new route fails the gate until
 *   someone classifies it (`pnpm run ledger:sync` then review the diff).
 */

export type Gate = "human" | "app" | "session" | "none";

export interface FactRequest {
  readonly id: string;
  readonly kind: "def" | "required" | "keywords";
  readonly file: string;
  readonly name?: string;
}

export const SERVER_FILE = "src/cloud/itonami/app/server.cljk";
const GOVERNANCE = "src/cloud/itonami/app/work_governance.cljk";
const RUNTIME = "src/cloud/itonami/app/work_runtime.cljk";
const APPROVAL = "src/cloud/itonami/app/work_approval.cljk";

export const FACTS = [
  { id: "work-item.statuses", kind: "def", file: GOVERNANCE, name: "work-statuses" },
  { id: "work-item.transitions", kind: "def", file: GOVERNANCE, name: "work-transitions" },
  { id: "work-item.required", kind: "required", file: GOVERNANCE, name: "work-item" },
  { id: "approval-policy.required", kind: "required", file: GOVERNANCE, name: "approval-policy" },
  { id: "verification.kinds", kind: "def", file: RUNTIME, name: "verification-kinds" },
  { id: "verification.required", kind: "required", file: RUNTIME, name: "record-verification!" },
  { id: "keywords:governance", kind: "keywords", file: GOVERNANCE },
  { id: "keywords:runtime", kind: "keywords", file: RUNTIME },
  { id: "keywords:approval", kind: "keywords", file: APPROVAL },
] as const satisfies readonly FactRequest[];

export type FactId = (typeof FACTS)[number]["id"];

/** Ontology property apiName → the EDN key the implementation reads/writes. */
export const OBJECT_BINDINGS: Record<
  string,
  { readonly keywordFacts: readonly FactId[]; readonly edn: Readonly<Record<string, string>> }
> = {
  WorkItem: {
    keywordFacts: ["keywords:governance", "keywords:runtime"],
    edn: {
      workItemId: "work.item/id",
      organization: "work.item/organization",
      project: "work.item/project",
      title: "work.item/title",
      capability: "work.item/capability",
      yakuwari: "work.item/yakuwari",
      contentHash: "work.item/content-hash",
      status: "work.item/status",
      priority: "work.item/priority",
      submittedBy: "work.item/submitted-by",
      agentRun: "work.item/agent-run",
      createdAt: "work.item/created-at",
      updatedAt: "work.item/updated-at",
    },
  },
  ApprovalPolicy: {
    keywordFacts: ["keywords:governance"],
    edn: {
      approvalPolicyId: "approval.policy/id",
      organization: "approval.policy/organization",
      capability: "approval.policy/capability",
      eligibleRoles: "approval.policy/eligible-roles",
      minimum: "approval.policy/minimum",
      requiresUserVerification: "approval.policy/requires-user-verification?",
      separationOfDuties: "approval.policy/separation-of-duties?",
      rejectionMode: "approval.policy/rejection-mode",
    },
  },
  VerificationReceipt: {
    keywordFacts: ["keywords:runtime"],
    edn: {
      receiptId: "verification.receipt/id",
      workItem: "verification.receipt/work-item",
      agentRun: "verification.receipt/agent-run",
      contentHash: "verification.receipt/content-hash",
      kind: "verification.receipt/kind",
      evidenceHash: "verification.receipt/evidence-hash",
      verifier: "verification.receipt/verifier",
      userVerified: "verification.receipt/user-verified?",
    },
  },
  ApprovalDecision: {
    keywordFacts: ["keywords:approval", "keywords:governance"],
    edn: {
      decisionId: "approval.decision/id",
      workItem: "approval.decision/work-item",
      actor: "approval.decision/actor",
      contentHash: "approval.decision/content-hash",
      decision: "approval.decision/decision",
      userVerified: "approval.decision/user-verified?",
      policy: "approval.decision/policy",
    },
  },
};

export interface ActionBinding {
  readonly nounVerb: string;
  /** Every route that together implements the action (start+finish ceremonies are two). */
  readonly routes: readonly { readonly method: string; readonly template: string }[];
  /** Route path parameter → the action parameter (or modified object) it carries. */
  readonly pathParams?: Readonly<Record<string, string>>;
  /** The implementation's required-field list this action must require exactly. */
  readonly requiredFact?: FactId;
  /**
   * Parameters the spec requires beyond the implementation's required-field
   * list, each with the implementation behaviour that makes it required.
   */
  readonly alsoRequired?: Readonly<Record<string, string>>;
  /** Parameter → implementation enum it must equal. */
  readonly enumFacts?: Readonly<Record<string, FactId>>;
  /** Lifecycle edges the action performs; each must be legal in the implementation's table. */
  readonly transitions?: readonly (readonly [string, string])[];
}

export const ACTION_BINDINGS: Readonly<Record<string, ActionBinding>> = {
  "put-work-item": {
    nounVerb: "work.item.put",
    routes: [{ method: "POST", template: "/api/work-governance/work-items" }],
    requiredFact: "work-item.required",
    enumFacts: { status: "work-item.statuses" },
  },
  "put-approval-policy": {
    nounVerb: "approval.policy.put",
    routes: [{ method: "POST", template: "/api/work-governance/approval-policies" }],
    requiredFact: "approval-policy.required",
    alsoRequired: {
      eligibleRoles: "approval-policy throws 'approval policy requires eligible roles' when the set is empty",
    },
  },
  "record-work-verification": {
    nounVerb: "work.verification.record",
    routes: [{ method: "POST", template: "/api/work-governance/work-items/{work-item}/verifications" }],
    pathParams: { "work-item": "workItem" },
    requiredFact: "verification.required",
    enumFacts: { kind: "verification.kinds" },
  },
  "complete-work-item": {
    nounVerb: "work.item.complete",
    routes: [{ method: "POST", template: "/api/work-governance/work-items/{work-item}/complete" }],
    pathParams: { "work-item": "objectToModifyParameter" },
    transitions: [["review", "done"]],
  },
  "decide-work-item-approval": {
    nounVerb: "work.item.approve",
    routes: [
      { method: "POST", template: "/api/work-governance/work-items/{work-item}/approve/start" },
      { method: "POST", template: "/api/work-governance/work-items/{work-item}/approve/finish" },
    ],
    pathParams: { "work-item": "workItem" },
  },
  "review-work-item": {
    nounVerb: "work.item.review",
    routes: [
      { method: "POST", template: "/api/work-governance/work-items/{work-item}/review/start" },
      { method: "POST", template: "/api/work-governance/work-items/{work-item}/review/finish" },
    ],
    pathParams: { "work-item": "workItem" },
  },
};

/** Actions the spec states ahead of the implementation. The gate reports them as gaps. */
export const SPEC_ONLY_ACTIONS: Readonly<Record<string, string>> = {
  "link-itonami-session":
    "No route links an account session to a device by this contract; nearest are POST /api/agent-session (public) and the /api/auth/itonami/* handoff, which route-scan does not see.",
  "grant-itonami-approval":
    "Operation consent is recorded per ceremony (work approval, authority proposals, tenant connections); there is no generic approval-grant route.",
  "start-manimani-recording":
    "Manimani capture has no server route in this app; only chronicle screen-recording settings exist.",
};

export const AUTHORITY_BY_GATE: Readonly<Record<Gate, string>> = {
  human: "human-passkey",
  app: "app-session",
  session: "session",
  none: "public",
};
