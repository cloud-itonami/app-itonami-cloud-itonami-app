import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { createViewFetch, resolveViewConnection, VIEW_LOOPBACK_ORIGIN } from "../src/connection.mjs";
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

test("product and demo view connections are mutually exclusive", async () => {
  const demoOrigin = "http://127.0.0.1:49152";
  assert.throws(() => resolveViewConnection({ demo: true, endpoint: VIEW_LOOPBACK_ORIGIN }), /OSDK_DEMO_ENDPOINT_REFUSED/);
  assert.throws(() => resolveViewConnection({ demo: true, endpoint: "https://example.test:49152" }), /OSDK_NON_LOOPBACK_REFUSED/);
  assert.throws(() => resolveViewConnection({ token: "test-only", endpoint: demoOrigin }), /OSDK_PRODUCT_ENDPOINT_REFUSED/);
  assert.throws(() => resolveViewConnection({ token: "" }), /OSDK_PRODUCT_TOKEN_REQUIRED/);
  const resolved = resolveViewConnection({ demo: true, endpoint: demoOrigin });
  const calls: Array<{ input: Parameters<typeof fetch>[0]; init: RequestInit | undefined }> = [];
  const transport: typeof fetch = async (input, init) => {
    calls.push({ input, init });
    return new Response(null, { status: 204 });
  };
  const demoFetch = createViewFetch(resolved.endpoint, transport);
  assert.throws(() => demoFetch(`${VIEW_LOOPBACK_ORIGIN}/api/v2/ontologies`), /OSDK_NON_LOOPBACK_REFUSED/);
  const production = resolveViewConnection({ token: "test-only" });
  assert.equal(production.endpoint, VIEW_LOOPBACK_ORIGIN);
  assert.throws(() => createViewFetch(production.endpoint, transport)(`${demoOrigin}/health`), /OSDK_NON_LOOPBACK_REFUSED/);
  assert.equal(calls.length, 0);
  await demoFetch(`${demoOrigin}/health`, { credentials: "include", redirect: "follow" });
  assert.deepEqual(calls[0]?.init, { credentials: "omit", redirect: "error" });
});
