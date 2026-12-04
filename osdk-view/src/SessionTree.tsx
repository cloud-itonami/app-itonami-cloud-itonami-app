import type { ReactNode } from "react";

export interface SessionRow {
  readonly sessionId: string;
  readonly accountDid: string;
  readonly deviceId: string;
  readonly status: string;
  readonly actorKind: string;
}

export interface ApprovalRow {
  readonly approvalId: string;
  readonly sessionId: string;
  readonly operationName: string;
  readonly decision: string;
}

export interface RecordingRow {
  readonly recordingId: string;
  readonly sessionId: string;
  readonly status: string;
}

export interface SessionTreeProps {
  readonly sessions: readonly SessionRow[];
  readonly approvals: readonly ApprovalRow[];
  readonly recordings: readonly RecordingRow[];
  readonly isLoading: boolean;
  readonly loadError: string | null;
  readonly auditMessage: string | null;
  readonly onApprove: (approval: ApprovalRow) => void;
  readonly children?: ReactNode;
}

/** Presentational session tree. No hooks, no network: safe to server-render. */
export function SessionTreeView(props: SessionTreeProps) {
  const { sessions, approvals, recordings, isLoading, loadError, auditMessage, onApprove } = props;
  return (
    <section aria-labelledby="itonami-sessions-title">
      <h1 id="itonami-sessions-title">Itonami セッション管理</h1>
      <p>拒否した操作のリクエストは送信されません。承認は操作ごとに個別の確認が必要です。</p>
      <div aria-live="polite" role="status">
        {isLoading ? <p>読み込み中…</p> : null}
        {loadError ? <p>読み込みに失敗しました: {loadError}</p> : null}
        {auditMessage ? <p>{auditMessage}</p> : null}
      </div>
      <table>
        <caption>セッション一覧</caption>
        <thead>
          <tr>
            <th scope="col">セッション</th>
            <th scope="col">デバイス</th>
            <th scope="col">状態</th>
            <th scope="col">承認</th>
            <th scope="col">録画</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => {
            const sessionApprovals = approvals.filter((a) => a.sessionId === session.sessionId);
            const sessionRecordings = recordings.filter((r) => r.sessionId === session.sessionId);
            return (
              <tr key={session.sessionId}>
                <th scope="row">{session.sessionId}</th>
                <td>{session.deviceId}</td>
                <td>{session.status}</td>
                <td>
                  {sessionApprovals.length === 0 ? (
                    "なし"
                  ) : (
                    <ul>
                      {sessionApprovals.map((approval) => (
                        <li key={approval.approvalId}>
                          {approval.operationName}: {approval.decision}{" "}
                          {approval.decision === "pending" ? (
                            <button type="button" onClick={() => onApprove(approval)}>
                              承認を確認
                            </button>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
                <td>
                  {sessionRecordings.length === 0
                    ? "なし"
                    : sessionRecordings.map((r) => r.status).join(", ")}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {props.children}
    </section>
  );
}
