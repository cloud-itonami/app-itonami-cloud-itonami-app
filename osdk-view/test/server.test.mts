import assert from "node:assert/strict";
import test from "node:test";
import { startItonamiViewServer } from "../src/server.mjs";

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
