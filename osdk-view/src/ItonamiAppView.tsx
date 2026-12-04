import { useMemo, useState } from "react";
import { createClient } from "@osdk/client";
import { OsdkProvider, useOsdkObjects } from "@osdk/react";
import { ConsentDialog } from "./ConsentDialog.js";
import {
  SessionTreeView,
  type ApprovalRow,
  type RecordingRow,
  type SessionRow,
} from "./SessionTree.js";
import { $Actions, $Objects } from "../../osdk/sdk/index.js";
import { useOsdkAction } from "@osdk/react";

import { createViewFetch, resolveViewConnection, type ItonamiAppViewProps } from "./connection.mjs";

export { VIEW_LOOPBACK_ORIGIN, type ItonamiAppViewProps } from "./connection.mjs";
const VIEW_ONTOLOGY_RID = "ri.ontology.main.ontology.itonami-cloud-itonami-app";

function toSessionRow(value: unknown): SessionRow | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const sessionId = record["sessionId"];
  if (typeof sessionId !== "string") return null;
  return {
    sessionId,
    accountDid: typeof record["accountDid"] === "string" ? record["accountDid"] : "",
    deviceId: typeof record["deviceId"] === "string" ? record["deviceId"] : "",
    status: typeof record["status"] === "string" ? record["status"] : "",
    actorKind: typeof record["actorKind"] === "string" ? record["actorKind"] : "",
  };
}

function SessionBrowser(props: { endpoint: string }) {
  const sessionsQuery = useOsdkObjects($Objects.ItonamiSession);
  const approvalsQuery = useOsdkObjects($Objects.ItonamiApproval);
  const recordingsQuery = useOsdkObjects($Objects.ManimaniRecording);
  const grantAction = useOsdkAction($Actions.grantItonamiApproval);
  const [pending, setPending] = useState<ApprovalRow | null>(null);
  const [auditMessage, setAuditMessage] = useState<string | null>(null);

  const sessions: SessionRow[] = useMemo(
    () => (sessionsQuery.data ?? []).map(toSessionRow).filter((row) => row !== null),
    [sessionsQuery.data],
  );
  const approvals: ApprovalRow[] = useMemo(
    () =>
      (approvalsQuery.data ?? []).flatMap((value): ApprovalRow[] => {
        if (typeof value !== "object" || value === null) return [];
        const record = value as Record<string, unknown>;
        if (typeof record["approvalId"] !== "string" || typeof record["sessionId"] !== "string") {
          return [];
        }
        return [
          {
            approvalId: record["approvalId"],
            sessionId: record["sessionId"],
            operationName:
              typeof record["operationName"] === "string" ? record["operationName"] : "",
            decision: typeof record["decision"] === "string" ? record["decision"] : "pending",
          },
        ];
      }),
    [approvalsQuery.data],
  );
  const recordings: RecordingRow[] = useMemo(
    () =>
      (recordingsQuery.data ?? []).flatMap((value): RecordingRow[] => {
        if (typeof value !== "object" || value === null) return [];
        const record = value as Record<string, unknown>;
        if (typeof record["recordingId"] !== "string" || typeof record["sessionId"] !== "string") {
          return [];
        }
        return [
          {
            recordingId: record["recordingId"],
            sessionId: record["sessionId"],
            status: typeof record["status"] === "string" ? record["status"] : "",
          },
        ];
      }),
    [recordingsQuery.data],
  );

  const isLoading = sessionsQuery.isLoading || approvalsQuery.isLoading || recordingsQuery.isLoading;
  const loadError =
    sessionsQuery.error ?? approvalsQuery.error ?? recordingsQuery.error
      ? "オブジェクトの読み込みに失敗しました"
      : null;

  async function confirmApproval(approval: ApprovalRow) {
    // The dialog's Approve click is the explicit per-operation consent.
    // validateAction dry-runs only: approval is never executed from this view.
    setPending(null);
    try {
      const validation = await grantAction.validateAction({
        approvalId: approval.approvalId,
        sessionId: approval.sessionId,
        operationName: approval.operationName,
        endpointOrigin: props.endpoint,
        dataCategories: "session",
        actorKind: "human",
        decision: "approved",
        decidedAt: new Date().toISOString(),
      });
      setAuditMessage(`監査: 承認の事前検証 ${validation?.result ?? "UNKNOWN"}`);
    } catch (error) {
      setAuditMessage(`監査: 承認は実行されませんでした (${error instanceof Error ? error.message : "unknown"})`);
    }
  }

  return (
    <>
      <SessionTreeView
        sessions={sessions}
        approvals={approvals}
        recordings={recordings}
        isLoading={isLoading}
        loadError={loadError}
        auditMessage={auditMessage}
        onApprove={setPending}
      />
      <ConsentDialog
        open={pending !== null}
        operationName={pending?.operationName ?? ""}
        target={pending ? `${pending.sessionId} / ${pending.approvalId}` : ""}
        endpoint={props.endpoint}
        onApprove={() => {
          if (pending) void confirmApproval(pending);
        }}
        onDeny={() => {
          setPending(null);
          setAuditMessage("監査: 承認しなかったためリクエストは送信されませんでした");
        }}
      />
    </>
  );
}

/** Production uses the resident adapter; synthetic QA requires an explicit fixture origin. */
export function ItonamiAppView(props: ItonamiAppViewProps) {
  const { endpoint, token } = resolveViewConnection(props);
  const client = useMemo(
    () => createClient(endpoint, VIEW_ONTOLOGY_RID, async () => token, { logger: undefined }, createViewFetch(endpoint)),
    [endpoint, token],
  );
  return (
    <OsdkProvider client={client}>
      <SessionBrowser endpoint={endpoint} />
    </OsdkProvider>
  );
}
