import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { ConsentDialog } from "../src/ConsentDialog.js";
import { SessionTreeView } from "../src/SessionTree.js";

test("session tree renders Japanese labels and per-operation approve buttons", () => {
  const html = renderToStaticMarkup(
    createElement(SessionTreeView, {
      sessions: [
        { sessionId: "sess-1", accountDid: "did:key:z1", deviceId: "dev-1", status: "linked", actorKind: "human" },
      ],
      approvals: [
        { approvalId: "appr-1", sessionId: "sess-1", operationName: "itonami.approval.grant", decision: "pending" },
        { approvalId: "appr-2", sessionId: "sess-1", operationName: "itonami.session.link", decision: "approved" },
      ],
      recordings: [{ recordingId: "rec-1", sessionId: "sess-1", status: "recording" }],
      isLoading: false,
      loadError: null,
      auditMessage: null,
      onApprove: () => {},
    }),
  );
  assert(html.includes("セッション一覧"));
  assert(html.includes("sess-1"));
  assert(html.includes("承認を確認"));
  assert(html.includes("拒否した操作のリクエストは送信されません"));
});

test("consent dialog names the operation and defaults focus to denial", () => {
  const html = renderToStaticMarkup(
    createElement(ConsentDialog, {
      open: true,
      operationName: "itonami.approval.grant",
      target: "sess-1 / appr-1",
      endpoint: "http://127.0.0.1:8788",
      onApprove: () => {},
      onDeny: () => {},
    }),
  );
  assert(html.includes("<dialog"));
  assert(html.includes('aria-labelledby="consent-title"'));
  assert(!html.includes('role="dialog"'));
  assert(html.includes("itonami.approval.grant"));
  assert(html.includes("承認しない"));
  assert(html.includes("承認する"));
  assert(html.includes("autofocus"));
});
