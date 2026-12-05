import { useLayoutEffect, useRef, useState } from "react";
import { useOsdkAction } from "@osdk/react";
import { useOsdkTheme } from "@osdk/react-components/experimental/theme";
import { ObjectTable, type ColumnDefinition } from "@osdk/react-components/object-table";
import { createReviewItem } from "./ontology/ontology/actions/createReviewItem";
import { ItonamiReviewItem } from "./ontology/ontology/objects/ItonamiReviewItem";
import { reviewTarget, summaryLimit, type ReviewDraft } from "./fixture-client";

const targetLabel = "相談 / 受付";
const columns: ColumnDefinition<ItonamiReviewItem>[] = [
  { locator: { type: "property", id: "screenId" }, columnName: "対象画面", width: 153, renderCell: () => targetLabel },
  {
    locator: { type: "property", id: "verdict" },
    columnName: "評価",
    width: 94,
    renderCell: (row) => row.verdict === "pass" ? "適合" : "要確認",
  },
  { locator: { type: "property", id: "summary" }, columnName: "レビュー概要", width: 230 },
];

export function ReviewPreview() {
  const { theme, setTheme } = useOsdkTheme();

  return (
    <div className="itonami-osdk-root">
      <a className="skip-link" href="#review-main">本文へ移動</a>
      <header className="topbar">
        <div className="page-width topbar-content">
          <p><strong>Itonami</strong><span>開発プレビュー</span></p>
          <label className="theme-control">
            配色
            <select
              value={theme}
              onChange={(event) => {
                const selected = event.currentTarget.value;
                if (selected === "system" || selected === "light" || selected === "dark") setTheme(selected);
              }}
            >
              <option value="system">システム</option>
              <option value="light">ライト</option>
              <option value="dark">ダーク</option>
            </select>
          </label>
        </div>
      </header>
      <main id="review-main" className="page-width" tabIndex={-1}>
        <h1>画面レビュー</h1>
        <p className="intro">合成データでレビュー一覧と確認フローを試す</p>
        <div className="review-grid">
          <section className="panel">
            <h2 id="review-list">レビュー一覧</h2>
            <div className="review-table" role="region" aria-labelledby="review-list" tabIndex={0}>
              <ObjectTable
                objectType={ItonamiReviewItem}
                columnDefinitions={columns}
                selectionMode="none"
                enableColumnConfig={false}
                enableColumnPinning={false}
                enableColumnResizing={false}
                enableOrdering={false}
              />
            </div>
          </section>
          <ReviewForm />
        </div>
      </main>
    </div>
  );
}

function ReviewForm() {
  const { validateAction, applyAction } = useOsdkAction(createReviewItem);
  const [summary, setSummary] = useState("");
  const [draft, setDraft] = useState<ReviewDraft>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [submitError, setSubmitError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const errorSummary = useRef<HTMLParagraphElement>(null);
  const validated = useRef<ReviewDraft>();
  const inFlight = useRef(false);

  useLayoutEffect(() => {
    if (draft && dialog.current && !dialog.current.open) {
      trigger.current?.focus();
      dialog.current.showModal();
      cancel.current?.focus();
    }
  }, [draft]);

  useLayoutEffect(() => {
    if (error) errorSummary.current?.focus();
  }, [error]);

  async function validate() {
    if (inFlight.current) return;
    setError("");
    setStatus("");
    const text = summary.trim();
    if (!text || text.length > summaryLimit) {
      setError(text ? `評価サマリーは ${summaryLimit} 文字以内で入力してください。` : "評価サマリーを入力してください。");
      return;
    }

    const candidate: ReviewDraft = {
      ...reviewTarget,
      reviewId: `preview-${crypto.randomUUID()}`,
      recordedAt: new Date().toISOString(),
      verdict: "review",
      summary: text,
    };
    inFlight.current = true;
    setBusy(true);
    try {
      const response = await validateAction(candidate);
      if (response?.result !== "VALID") {
        setError("事前検証に失敗しました。入力を確認して再試行してください。");
        return;
      }
      validated.current = candidate;
      setDraft(candidate);
    } catch {
      setError("事前検証を完了できませんでした。もう一度お試しください。");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function close() {
    validated.current = undefined;
    setDraft(undefined);
    setSubmitError("");
  }

  async function confirm() {
    const candidate = validated.current;
    if (!candidate || inFlight.current) return;
    validated.current = undefined;
    inFlight.current = true;
    setBusy(true);
    try {
      await applyAction(candidate);
      dialog.current?.close();
      setStatus("シミュレーションが完了しました。レビュー一覧は合成データのままです。");
    } catch {
      setSubmitError("シミュレーションを完了できませんでした。閉じてから事前検証をやり直してください。");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <section className="panel">
      <h2>レビューを試す</h2>
      {error && <p id="review-error" className="error" role="alert" tabIndex={-1} ref={errorSummary}>{error}</p>}
      <label className="summary-label" htmlFor="summary">評価サマリー（必須）</label>
      <textarea
        id="summary"
        required
        rows={3}
        readOnly={busy}
        value={summary}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "review-error summary-hint" : "summary-hint"}
        onChange={(event) => {
          setSummary(event.currentTarget.value);
          setError("");
          setStatus("");
        }}
      />
      <p id="summary-hint" className="hint">{summaryLimit} 文字以内で入力してください。</p>
      <button className="primary" ref={trigger} type="button" aria-disabled={busy} onClick={validate}>
        事前検証
      </button>
      <p className="hint">この操作はシミュレーションです。</p>
      <p className="status" role="status">{busy && !draft ? "事前検証中…" : status}</p>

      <dialog
        ref={dialog}
        aria-labelledby="confirm-title"
        aria-describedby="confirm-impact"
        onClose={close}
        onCancel={(event) => {
          if (inFlight.current) event.preventDefault();
          else validated.current = undefined;
        }}
      >
        <h1 id="confirm-title">レビュー記録の確認</h1>
        <div className="dialog-body">
          {draft && <dl>
            <dt>対象</dt><dd>{targetLabel}</dd>
            <dt>内容</dt><dd>{draft.summary}</dd>
            <dt>影響</dt><dd id="confirm-impact">画面内のシミュレーションのみ</dd>
          </dl>}
          <p className="status" role="status">{busy ? "シミュレーション中…" : ""}</p>
          {submitError && <p className="error" role="alert">{submitError}</p>}
        </div>
        <div className="dialog-actions">
          <button ref={cancel} type="button" aria-disabled={busy} onClick={() => {
            if (!inFlight.current) {
              validated.current = undefined;
              dialog.current?.close();
            }
          }}>取消</button>
          <button className="primary" type="button" aria-disabled={busy || Boolean(submitError)} onClick={confirm}>
            シミュレーションを実行
          </button>
        </div>
      </dialog>
    </section>
  );
}
