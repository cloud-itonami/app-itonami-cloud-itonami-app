import assert from "node:assert/strict";
import { Server } from "node:net";
import test from "node:test";
import { createClient } from "@osdk/client";
import { $Actions, $Objects } from "../../osdk/sdk/index.js";
import { createViewFetch, resolveViewConnection } from "../src/connection.mjs";
import { ONTOLOGY_RID, startItonamiViewServer } from "../src/server.mjs";

test("discovery lists the itonami ontology", async () => {
  const { server, port } = await startItonamiViewServer(0);
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v2/ontologies`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { data: Array<{ apiName: string }> };
    assert(body.data.some((entry) => entry.apiName === "itonami-cloud-itonami-app"));
  } finally {
    server.close();
  }
});

test("loopback origin gets CORS headers, other origins do not", async () => {
  const { server, port } = await startItonamiViewServer(0);
  const base = `http://127.0.0.1:${port}/api/v2/ontologies`;
  try {
    const allowed = await fetch(base, { headers: { Origin: `http://127.0.0.1:${port}` } });
    assert.equal(allowed.headers.get("access-control-allow-origin"), `http://127.0.0.1:${port}`);

    const denied = await fetch(base, { headers: { Origin: "https://evil.example.com" } });
    assert.equal(denied.headers.get("access-control-allow-origin"), null);
  } finally {
    server.close();
  }
});

test("preflight succeeds for loopback origin and fails otherwise", async () => {
  const { server, port } = await startItonamiViewServer(0);
  const base = `http://127.0.0.1:${port}/api/v2/ontologies`;
  try {
    const allowed = await fetch(base, {
      method: "OPTIONS",
      headers: { Origin: "http://localhost:3000", "Access-Control-Request-Method": "POST" },
    });
    assert.equal(allowed.status, 204);

    const denied = await fetch(base, {
      method: "OPTIONS",
      headers: { Origin: "https://evil.example.com", "Access-Control-Request-Method": "POST" },
    });
    assert.equal(denied.status, 403);
  } finally {
    server.close();
  }
});

test("non-loopback Host header is refused", async () => {
  const { server, port } = await startItonamiViewServer(0);
  try {
    // fetch forbids overriding Host, so use node:http directly.
    const { request } = await import("node:http");
    const status = await new Promise<number>((resolve, reject) => {
      const req = request(
        { host: "127.0.0.1", port, path: "/health", headers: { Host: "evil.example.com" } },
        (res) => resolve(res.statusCode ?? 0),
      );
      req.on("error", reject);
      req.end();
    });
    assert.equal(status, 403);
  } finally {
    server.close();
  }
});

test("the demo allocator rejects the resident port before calling listen", async (t) => {
  const listen = t.mock.method(Server.prototype, "listen", () => {
    throw new Error("unexpected listener");
  });
  await assert.rejects(startItonamiViewServer(8788), /RESERVED_RESIDENT_OSDK_PORT/);
  await assert.rejects(startItonamiViewServer(65536), /INVALID_DEMO_PORT/);
  assert.equal(listen.mock.callCount(), 0);
});

test("default startup allocates an isolated loopback port and reports collisions", async () => {
  const { server, port } = await startItonamiViewServer();
  try {
    assert(port > 0 && port !== 8788);
    assert.equal((server.address() as { address: string }).address, "127.0.0.1");
    await assert.rejects(startItonamiViewServer(port), { code: "EADDRINUSE" });
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

test("real SDK lists the three demo types and only validates approval", async () => {
  const { server, port } = await startItonamiViewServer();
  try {
    const { endpoint, token } = resolveViewConnection({ demo: true, endpoint: `http://127.0.0.1:${port}` });
    const client = createClient(endpoint, ONTOLOGY_RID, async () => token, { logger: undefined }, createViewFetch(endpoint));
    const sessions = await client($Objects.ItonamiSession).fetchPage();
    const approvals = await client($Objects.ItonamiApproval).fetchPage();
    const recordings = await client($Objects.ManimaniRecording).fetchPage();
    assert.equal(sessions.data[0]?.sessionId, "sess-1");
    assert.equal(approvals.data[0]?.approvalId, "appr-1");
    assert.equal(recordings.data[0]?.recordingId, "rec-1");

    const path = `${endpoint}/api/v2/ontologies/${ONTOLOGY_RID}`;
    const params = {
      approvalId: "appr-1",
      sessionId: "sess-1",
      operationName: "itonami.approval.grant",
      endpointOrigin: endpoint,
      dataCategories: "session",
      actorKind: "human",
      decision: "approved",
      decidedAt: "2026-12-04T00:00:00.000Z",
    };
    const validation = await client($Actions.grantItonamiApproval).applyAction(params, { $validateOnly: true });
    assert.equal(validation.result, "VALID");

    const execute = await fetch(`${path}/actions/grant-itonami-approval/apply`, {
      method: "POST",
      body: JSON.stringify({ parameters: params, options: { mode: "VALIDATE_AND_EXECUTE" } }),
    });
    assert.equal(execute.status, 400);
    const unknown = await fetch(`${endpoint}/api/v2/ontologies/unknown/objectSets/loadObjects`, { method: "POST" });
    assert.equal(unknown.status, 404);
    const after = await client($Objects.ItonamiApproval).fetchPage();
    assert.equal(after.data[0]?.decision, "pending");
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
