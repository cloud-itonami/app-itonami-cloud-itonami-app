export type SemanticEffect = "read" | "write" | "irreversible";
export type ConfirmMode = "none" | "card" | "card+reauth";
export type ActorKind = "human" | "agent";

export interface SemanticOperationSpec {
  readonly opId: string;
  readonly nounVerb: string;
  readonly summaryJa: string;
  readonly actionApiName: string;
  readonly targetObjectApiName: string;
  readonly effect: SemanticEffect;
  readonly reversible: boolean;
  readonly confirmMode: ConfirmMode;
  readonly supportsDryRun: boolean;
  readonly requiresActorKind: boolean;
  readonly allowedActors: readonly ActorKind[];
  readonly screens: readonly string[];
}

export const ITONAMI_APP_SEMANTIC_OPERATIONS = [
  {
    opId: "cloud-itonami/itonami/itonami.session.link",
    nounVerb: "itonami.session.link",
    summaryJa: "Itonami アカウントのセッションを端末へ連携する",
    actionApiName: "link-itonami-session",
    targetObjectApiName: "ItonamiSession",
    effect: "write",
    reversible: true,
    confirmMode: "none",
    supportsDryRun: true,
    requiresActorKind: true,
    allowedActors: ["human", "agent"],
    screens: ["itonami.home"],
  },
  {
    opId: "cloud-itonami/itonami/itonami.approval.grant",
    nounVerb: "itonami.approval.grant",
    summaryJa: "bot 実行または外部通信の承認を確定する",
    actionApiName: "grant-itonami-approval",
    targetObjectApiName: "ItonamiApproval",
    effect: "irreversible",
    reversible: false,
    confirmMode: "card",
    supportsDryRun: true,
    requiresActorKind: true,
    allowedActors: ["human"],
    screens: ["itonami.home"],
  },
  {
    opId: "cloud-itonami/itonami/manimani.recording.start",
    nounVerb: "manimani.recording.start",
    summaryJa: "Manimani 録画を開始する（資格情報保護有効）",
    actionApiName: "start-manimani-recording",
    targetObjectApiName: "ManimaniRecording",
    effect: "write",
    reversible: true,
    confirmMode: "card",
    supportsDryRun: true,
    requiresActorKind: true,
    allowedActors: ["human", "agent"],
    screens: ["itonami.home"],
  },
] as const satisfies readonly SemanticOperationSpec[];

export type ItonamiNounVerb = (typeof ITONAMI_APP_SEMANTIC_OPERATIONS)[number]["nounVerb"];

export const ITONAMI_APP_SCREENS = [
  {
    screenId: "cloud-itonami/itonami/itonami.home",
    screenKey: "itonami.home",
    primaryObjectApiName: "ItonamiSession",
    statusKey: "screen/status" as const,
    supportedOps: ["itonami.session.link", "itonami.approval.grant", "manimani.recording.start"] as const,
    paginationCursorSupported: true,
    zeroNetworkSafe: false,
    i18nLocaleDefault: "ja" as const,
    honestDisclosureRequired: true,
    gamenSpecRef: "designs/cloud-itonami-app.json",
  },
] as const;

export interface SemanticGuardInput {
  nounVerb: ItonamiNounVerb;
  actorKind: ActorKind;
  cardConfirmed?: boolean;
  fields: Readonly<Record<string, string | number | boolean>>;
}

export function validateSemanticOperation(input: SemanticGuardInput): SemanticOperationSpec {
  const spec = ITONAMI_APP_SEMANTIC_OPERATIONS.find((candidate) => candidate.nounVerb === input.nounVerb);
  if (!spec) {
    throw new Error(`UNKNOWN_SEMANTIC_OPERATION: ${input.nounVerb}`);
  }
  if (!spec.allowedActors.includes(input.actorKind as never)) {
    throw new Error(`APPROVAL_HUMAN_ONLY: ${spec.nounVerb} rejects actorKind=${input.actorKind}`);
  }
  if (spec.confirmMode !== "none" && !input.cardConfirmed) {
    throw new Error(`APPROVAL_CARD_REQUIRED: ${spec.nounVerb} requires ${spec.confirmMode} confirmation`);
  }
  if (spec.nounVerb === "manimani.recording.start" && input.fields.credentialRedactionEnabled !== true) {
    throw new Error("MANIMANI_CREDENTIAL_REDACTION_REQUIRED");
  }
  return spec;
}

export interface SessionSummary {
  sessionId: string;
  accountDid: string;
  deviceId: string;
  status: string;
  linkedAt: string;
  actorKind: string;
}

export interface ItonamiHomeScreenProjection {
  screenKey: "itonami.home";
  "screen/status": "ready" | "empty";
  locale: "ja";
  gamenSpecRef: "designs/cloud-itonami-app.json";
  honestDisclosure: string;
  pagination: {
    cursor: string | null;
    nextCursor: string | null;
    pageSize: number;
    totalCount: number;
  };
  items: SessionSummary[];
  operations: readonly SemanticOperationSpec[];
}

export function projectItonamiHomeScreen(options: {
  sessions: readonly SessionSummary[];
  cursor?: string | null;
  pageSize?: number;
  connectedToYataverse: boolean;
}): ItonamiHomeScreenProjection {
  const pageSize = Math.max(1, Math.min(50, options.pageSize ?? 10));
  const offset = options.cursor ? Number.parseInt(options.cursor, 10) : 0;
  const safeOffset = Number.isFinite(offset) && offset >= 0 ? offset : 0;
  const items = options.sessions.slice(safeOffset, safeOffset + pageSize);
  const nextOffset = safeOffset + items.length;
  const nextCursor = nextOffset < options.sessions.length ? String(nextOffset) : null;

  return {
    screenKey: "itonami.home",
    "screen/status": options.sessions.length > 0 ? "ready" : "empty",
    locale: "ja",
    gamenSpecRef: "designs/cloud-itonami-app.json",
    honestDisclosure: options.connectedToYataverse
      ? "ローカル Yataverse OSDK loopback に接続済みです。外部通信は各操作ごとの承認が必要です。"
      : "未接続（見本/ローカル状態表示）。常駐 Yataverse loopback 接続には明示的な承認と設定が必要です。",
    pagination: {
      cursor: options.cursor ?? null,
      nextCursor,
      pageSize,
      totalCount: options.sessions.length,
    },
    items,
    operations: ITONAMI_APP_SEMANTIC_OPERATIONS,
  };
}
