import { useState } from "react";
import { useObservableClient, useOsdkAction, useOsdkObjects } from "@osdk/react";
import {
  ApprovalDecision,
  ApprovalPolicy,
  ItonamiApproval,
  ItonamiSession,
  ManimaniRecording,
  VerificationReceipt,
  WorkItem,
  grantItonamiApproval,
  linkItonamiSession,
  putWorkItem,
  startManimaniRecording,
} from "@itonami/cloud-itonami-app-sdk";

type TabId = "overview" | "sessions" | "governance" | "recordings";
type Locale = "ja" | "en";

interface PendingConsent {
  approvalId: string;
  sessionId: string;
  operationName: string;
  endpointOrigin: string;
  dataCategories: string;
}

function SeigaihaLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" className="brand-mon">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0F172A" stroke="#334155" strokeWidth="2" />
      <path d="M12 29 C18 20, 26 20, 32 29 C38 38, 46 38, 52 29" fill="none" stroke="#6366F1" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M12 41 C18 32, 26 32, 32 41 C38 50, 46 50, 52 41" fill="none" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

export function ItonamiApp({ ontologyRid }: { ontologyRid: string }) {
  const [tab, setTab] = useState<TabId>("overview");
  const [locale, setLocale] = useState<Locale>("ja");
  const [deviceInput, setDeviceInput] = useState("awai-tablet-02");
  const [workTitle, setWorkTitle] = useState("");
  const [pendingConsent, setPendingConsent] = useState<PendingConsent | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const observableClient = useObservableClient();
  const sessionsQ = useOsdkObjects(ItonamiSession);
  const approvalsQ = useOsdkObjects(ItonamiApproval);
  const recordingsQ = useOsdkObjects(ManimaniRecording);
  const workItemsQ = useOsdkObjects(WorkItem);
  const policiesQ = useOsdkObjects(ApprovalPolicy);
  const decisionsQ = useOsdkObjects(ApprovalDecision);
  const receiptsQ = useOsdkObjects(VerificationReceipt);

  const linkSessionAction = useOsdkAction(linkItonamiSession);
  const grantApprovalAction = useOsdkAction(grantItonamiApproval);
  const startRecordingAction = useOsdkAction(startManimaniRecording);
  const putWorkItemAction = useOsdkAction(putWorkItem);

  const sessions = sessionsQ.data ?? [];
  const approvals = approvalsQ.data ?? [];
  const recordings = recordingsQ.data ?? [];
  const workItems = workItemsQ.data ?? [];
  const policies = policiesQ.data ?? [];
  const decisions = decisionsQ.data ?? [];
  const receipts = receiptsQ.data ?? [];

  const isLoading =
    sessionsQ.isLoading || approvalsQ.isLoading || recordingsQ.isLoading || workItemsQ.isLoading;

  const t = (ja: string, en: string) => (locale === "ja" ? ja : en);

  async function refreshAll() {
    await Promise.all([
      observableClient.invalidateObjectType("ItonamiSession"),
      observableClient.invalidateObjectType("ItonamiApproval"),
      observableClient.invalidateObjectType("ManimaniRecording"),
      observableClient.invalidateObjectType("WorkItem"),
      observableClient.invalidateObjectType("VerificationReceipt"),
    ]);
  }

  async function handleLinkSession() {
    const id = `sess-${Date.now().toString(36)}`;
    await linkSessionAction.applyAction({
      sessionId: id,
      accountDid: "did:key:z6MkiAwaiOwnerLinked",
      deviceId: deviceInput.trim() || "awai-device",
      status: "linked",
      linkedAt: new Date().toISOString(),
      actorKind: "human",
    });
    await refreshAll();
    setStatusMessage(t(`セッション ${id} を連携しました`, `Linked session ${id}`));
  }

  async function handleConsentDecision(decision: "approved" | "denied") {
    if (!pendingConsent) return;
    const item = pendingConsent;
    setPendingConsent(null);
    if (decision === "denied") {
      setStatusMessage(
        t(
          `監査: ${item.operationName} は拒否されました（リクエスト未送信）`,
          `Audit: Denied ${item.operationName} (no external request sent)`,
        ),
      );
      return;
    }
    await grantApprovalAction.applyAction({
      approvalId: item.approvalId,
      sessionId: item.sessionId,
      operationName: item.operationName,
      endpointOrigin: item.endpointOrigin,
      dataCategories: item.dataCategories,
      actorKind: "human",
      decision: "approved",
      decidedAt: new Date().toISOString(),
    });
    await refreshAll();
    setStatusMessage(t(`承認を確定しました: ${item.approvalId}`, `Approved ${item.approvalId}`));
  }

  async function handleStartRecording() {
    const recId = `rec-${Date.now().toString(36)}`;
    await startRecordingAction.applyAction({
      recordingId: recId,
      sessionId: String(sessions[0]?.sessionId ?? "sess-awai-vm-01"),
      status: "recording",
      credentialRedactionEnabled: true,
      actorKind: "human",
      startedAt: new Date().toISOString(),
    });
    await refreshAll();
    setStatusMessage(
      t(`Manimani 録画を開始しました (${recId} · 秘密情報自動マスク有効)`, `Started Manimani capture ${recId} (redaction ON)`),
    );
  }

  async function handleCreateWorkItem() {
    const title = workTitle.trim();
    if (!title) return;
    const wiId = `wi-${Date.now().toString(36)}`;
    await putWorkItemAction.applyAction({
      objectToCreateOrModifyParameter: wiId,
      workItemId: wiId,
      organization: "cloud-itonami",
      project: "app-itonami-cloud-itonami-app",
      title,
      capability: "ui.osdk.redesign",
      yakuwari: "frontend-osdk",
      contentHash: `sha256:${wiId}`,
      status: "ready",
      priority: 1,
      submittedBy: "human",
      agentRun: "run-awai-vm",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setWorkTitle("");
    await refreshAll();
    setStatusMessage(t(`WorkItem ${wiId} を登録しました`, `Registered WorkItem ${wiId}`));
  }

  const pendingApprovals = approvals.filter((a) => a.decision === "pending");

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <SeigaihaLogo />
          <div>
            <h1>Itonami</h1>
            <p className="subtitle">
              {t("Awai OS · Palantir @osdk/react コンソール", "Awai OS · Palantir @osdk/react Console")}
            </p>
          </div>
        </div>
        <div className="topbar-actions">
          <span className="pill ok">OSDK React · 7 Objects</span>
          <button
            type="button"
            className="btn ghost"
            onClick={() => setLocale((prev) => (prev === "ja" ? "en" : "ja"))}
          >
            {locale === "ja" ? "EN" : "日本語"}
          </button>
        </div>
      </header>

      <nav className="tabs" aria-label="Primary navigation">
        {(
          [
            ["overview", t("概要", "Overview")],
            ["sessions", t(`セッション・承認 (${pendingApprovals.length})`, `Sessions & Approvals (${pendingApprovals.length})`)],
            ["governance", t(`Work 統治 (${workItems.length})`, `Work Governance (${workItems.length})`)],
            ["recordings", t(`Manimani 録画 (${recordings.length})`, `Manimani (${recordings.length})`)],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`tab ${tab === id ? "active" : ""}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {statusMessage && (
        <div role="status" className="banner">
          {statusMessage}
        </div>
      )}

      {isLoading ? (
        <div className="card">{t("オントロジーを読み込み中…", "Loading ontology objects…")}</div>
      ) : (
        <main className="content">
          {tab === "overview" && (
            <>
              <section className="kpi-grid">
                <article className="kpi-card">
                  <span className="kpi-label">{t("連携セッション", "Linked Sessions")}</span>
                  <strong className="kpi-value">{sessions.length}</strong>
                </article>
                <article className="kpi-card">
                  <span className="kpi-label">{t("保留中の承認", "Pending Approvals")}</span>
                  <strong className="kpi-value accent">{pendingApprovals.length}</strong>
                </article>
                <article className="kpi-card">
                  <span className="kpi-label">{t("Work Items", "Work Items")}</span>
                  <strong className="kpi-value">{workItems.length}</strong>
                </article>
                <article className="kpi-card">
                  <span className="kpi-label">{t("検証証跡 / ポリシー", "Receipts / Policies")}</span>
                  <strong className="kpi-value">
                    {receipts.length} / {policies.length}
                  </strong>
                </article>
              </section>

              <section className="split-grid">
                <div className="card">
                  <h2>{t("最近の承認キュー", "Approval Queue")}</h2>
                  <ul className="list">
                    {approvals.map((a) => (
                      <li key={String(a.approvalId)} className="list-row">
                        <div>
                          <div className="row-title">{String(a.operationName)}</div>
                          <div className="row-meta">
                            {String(a.sessionId)} · {String(a.dataCategories)}
                          </div>
                        </div>
                        <div className="row-right">
                          <span className={`pill ${a.decision === "approved" ? "ok" : "warn"}`}>
                            {String(a.decision)}
                          </span>
                          {a.decision === "pending" && (
                            <button
                              type="button"
                              className="btn primary"
                              onClick={() =>
                                setPendingConsent({
                                  approvalId: String(a.approvalId),
                                  sessionId: String(a.sessionId),
                                  operationName: String(a.operationName),
                                  endpointOrigin: String(a.endpointOrigin),
                                  dataCategories: String(a.dataCategories),
                                })
                              }
                            >
                              {t("承認を確認", "Review")}
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card">
                  <h2>{t("Work 統治・証跡", "Work Governance & Receipts")}</h2>
                  <ul className="list">
                    {workItems.map((wi) => (
                      <li key={String(wi.workItemId)} className="list-row">
                        <div>
                          <div className="row-title">{String(wi.title)}</div>
                          <div className="row-meta">
                            {String(wi.workItemId)} · {String(wi.capability)} · {String(wi.submittedBy)}
                          </div>
                        </div>
                        <span className={`pill ${wi.status === "done" ? "ok" : "info"}`}>
                          {String(wi.status)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="muted-foot">
                    RID: <code>{ontologyRid}</code> · Decisions: {decisions.length}
                  </p>
                </div>
              </section>
            </>
          )}

          {tab === "sessions" && (
            <section className="card">
              <h2>{t("デバイス・セッション連携", "Device Session Link")}</h2>
              <div className="form-row">
                <input
                  aria-label={t("デバイス ID", "Device ID")}
                  value={deviceInput}
                  onChange={(e) => setDeviceInput(e.target.value)}
                  placeholder="awai-os-device-id"
                />
                <button type="button" className="btn primary" onClick={() => void handleLinkSession()}>
                  {t("セッションを連携", "Link Session")}
                </button>
              </div>
              <ul className="list">
                {sessions.map((s) => (
                  <li key={String(s.sessionId)} className="list-row">
                    <div>
                      <div className="row-title">{String(s.sessionId)}</div>
                      <div className="row-meta">
                        {String(s.deviceId)} · {String(s.accountDid)} · {String(s.actorKind)}
                      </div>
                    </div>
                    <span className="pill ok">{String(s.status)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tab === "governance" && (
            <section className="card">
              <h2>{t("Work Item 登録・統治台帳", "Work Item Governance Ledger")}</h2>
              <div className="form-row">
                <input
                  aria-label={t("Work Item タイトル", "Work Item Title")}
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  placeholder={t("新しい Work Item を入力…", "Enter new work item title…")}
                />
                <button type="button" className="btn primary" onClick={() => void handleCreateWorkItem()}>
                  {t("Work Item を追加", "Add Work Item")}
                </button>
              </div>
              <ul className="list">
                {workItems.map((wi) => (
                  <li key={String(wi.workItemId)} className="list-row">
                    <div>
                      <div className="row-title">{String(wi.title)}</div>
                      <div className="row-meta">
                        {String(wi.organization)}/{String(wi.project)} · {String(wi.yakuwari)}
                      </div>
                    </div>
                    <span className={`pill ${wi.status === "done" ? "ok" : "info"}`}>
                      {String(wi.status)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tab === "recordings" && (
            <section className="card">
              <div className="section-head">
                <h2>{t("Manimani 端末録画（認証情報マスク）", "Manimani Redacted Captures")}</h2>
                <button type="button" className="btn primary" onClick={() => void handleStartRecording()}>
                  {t("録画を開始", "Start Recording")}
                </button>
              </div>
              <ul className="list">
                {recordings.map((r) => (
                  <li key={String(r.recordingId)} className="list-row">
                    <div>
                      <div className="row-title">{String(r.recordingId)}</div>
                      <div className="row-meta">
                        Session: {String(r.sessionId)} ·{" "}
                        {r.credentialRedactionEnabled ? t("秘密情報マスク有効", "Redaction ON") : "OFF"}
                      </div>
                    </div>
                    <span className="pill ok">{String(r.status)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      )}

      {pendingConsent && (
        <div className="modal-backdrop">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="consent-title">
            <h3 id="consent-title">{t("外部操作の承認確認", "Confirm Operation Approval")}</h3>
            <p className="row-meta">
              {t("操作", "Operation")}: <code>{pendingConsent.operationName}</code>
            </p>
            <p className="row-meta">
              {t("対象", "Target")}: <code>{pendingConsent.sessionId} / {pendingConsent.approvalId}</code>
            </p>
            <p className="row-meta">
              {t("送信先", "Endpoint")}: <code>{pendingConsent.endpointOrigin}</code>
            </p>
            <div className="modal-actions">
              <button type="button" className="btn ghost" onClick={() => void handleConsentDecision("denied")}>
                {t("承認しない", "Deny")}
              </button>
              <button type="button" className="btn primary" onClick={() => void handleConsentDecision("approved")}>
                {t("承認する", "Approve")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
