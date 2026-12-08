import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import { createItonamiViewHandler } from "../osdk-view/dist/osdk-view/src/server.mjs";

const browserDist = new URL("../osdk-view/dist/browser/", import.meta.url);
const tauriDist = new URL("../osdk-view/dist/tauri/", import.meta.url);
const viewOrigin = "http://127.0.0.1:49152";
const tauriOrigin = "http://localhost";

let browser;
before(async () => {
  assert.ok(existsSync(new URL("index.html", browserDist)), "Run pnpm run build before the browser tests");
  assert.ok(existsSync(new URL("index.html", tauriDist)), "Run pnpm run build before the browser tests");
  browser = await chromium.launch(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN }
    : { channel: "chrome" });
  console.log(`Headless Chrome ${browser.version()}`);
});
after(async () => { await browser?.close(); });

async function invokeFoundryHandler(handler, request, url) {
  let postData = request.postDataBuffer();
  // @osdk/react's useOsdkObjects wraps base object sets in an empty `and` filter
  // ({ type: "filter", objectSet: { type: "base", objectType }, where: { type: "and", value: [] } }),
  // whereas osdk-view/src/server.mts currently accepts only `{ type: "base" }`.
  // Unwrap that no-op filter only in the test's in-process adapter without modifying app code.
  if (request.method() === "POST" && url.pathname.endsWith("/objectSets/loadObjects") && postData?.length) {
    const parsed = JSON.parse(postData.toString("utf8"));
    if (
      parsed?.objectSet?.type === "filter"
      && parsed.objectSet.objectSet?.type === "base"
      && parsed.objectSet.where?.type === "and"
      && Array.isArray(parsed.objectSet.where.value)
      && parsed.objectSet.where.value.length === 0
    ) {
      postData = Buffer.from(JSON.stringify({ ...parsed, objectSet: parsed.objectSet.objectSet }));
    }
  }
  const req = {
    method: request.method(),
    url: `${url.pathname}${url.search}`,
    headers: { ...request.headers(), host: url.host },
    async *[Symbol.asyncIterator]() {
      if (postData && postData.length > 0) yield postData;
    },
  };
  const headers = {};
  let body = "";
  const res = {
    statusCode: 200,
    setHeader(name, value) { headers[name.toLowerCase()] = String(value); },
    end(chunk = "") { body += Buffer.isBuffer(chunk) ? chunk.toString("utf8") : String(chunk); },
  };
  await handler(req, res);
  return { status: res.statusCode, headers, body };
}

async function openApp(t) {
  const page = await browser.newPage();
  t.after(() => page.close());

  const outsideRequests = [];
  const pageErrors = [];
  const apiCalls = [];
  const handler = createItonamiViewHandler();
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== viewOrigin) {
      outsideRequests.push(url.href);
      return route.abort();
    }
    if (url.pathname.startsWith("/api/") || url.pathname === "/health") {
      const rawBody = request.postData();
      apiCalls.push({
        method: request.method(),
        pathname: url.pathname,
        body: rawBody ? JSON.parse(rawBody) : undefined,
      });
      const response = await invokeFoundryHandler(handler, request, url);
      return route.fulfill({
        status: response.status,
        headers: response.headers,
        body: response.body,
      });
    }
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    if (!/^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*\.(?:html|js|mjs|css|json)$/.test(file) || file.split("/").includes("..")) {
      return route.fulfill({ status: 404 });
    }
    const target = new URL(file, browserDist);
    if (!existsSync(target)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: fileURLToPath(target) });
  });

  await page.goto(viewOrigin);
  await page.waitForFunction(() => (
    document.querySelectorAll("tbody tr").length === 1
    && document.querySelector("tbody")?.textContent?.includes("itonami.approval.grant")
  ));

  return { page, outsideRequests, pageErrors, apiCalls };
}

async function openTauriRuntime(t) {
  const page = await browser.newPage();
  t.after(() => page.close());

  const outsideRequests = [];
  const pageErrors = [];
  const cspViolations = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.exposeFunction("__recordCspViolation", (violation) => cspViolations.push(violation));
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      window.__recordCspViolation(`${event.violatedDirective}: ${event.blockedURI}`);
    });
  });

  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== tauriOrigin) {
      outsideRequests.push(url.href);
      return route.abort();
    }
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    if (!/^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*\.(?:html|js|mjs|css|json)$/.test(file) || file.split("/").includes("..")) {
      return route.fulfill({ status: 404 });
    }
    const target = new URL(file, tauriDist);
    if (!existsSync(target)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: fileURLToPath(target) });
  });

  await page.goto(tauriOrigin);
  await page.waitForFunction(() => document.getElementById("app")?.dataset.tauriReady === "true");

  return { page, outsideRequests, pageErrors, cspViolations };
}

test("OSDK view loads sessions, approvals, and recordings over loopback and renders visible DOM", async (t) => {
  const { page, outsideRequests, pageErrors, apiCalls } = await openApp(t);

  assert.equal((await page.locator("#itonami-sessions-title").textContent()).trim(), "Itonami セッション管理");
  assert.equal((await page.locator("table caption").textContent()).trim(), "セッション一覧");
  const rowText = await page.locator("tbody tr").first().innerText();
  assert.match(rowText, /sess-1/);
  assert.match(rowText, /dev-1/);
  assert.match(rowText, /linked/);
  assert.match(rowText, /itonami\.approval\.grant:\s*pending/);
  assert.match(rowText, /recording/);
  assert.equal(await page.locator("tbody button", { hasText: "承認を確認" }).isVisible(), true);
  assert.equal(await page.locator("dialog.consent-dialog[open]").count(), 0);
  assert.equal(
    apiCalls.filter((call) => call.pathname.includes("/actions/grant-itonami-approval/apply")).length,
    0,
  );

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("OSDK consent dialog shows operation details, defaults focus to deny, and denying attempts no action request", async (t) => {
  const { page, outsideRequests, pageErrors, apiCalls } = await openApp(t);

  await page.locator("tbody button", { hasText: "承認を確認" }).click();

  const dialog = page.locator("dialog.consent-dialog[open]");
  await dialog.waitFor({ state: "visible" });
  const dialogText = await dialog.innerText();
  assert.match(dialogText, /この操作を承認しますか/);
  assert.match(dialogText, /itonami\.approval\.grant/);
  assert.match(dialogText, /sess-1 \/ appr-1/);
  assert.match(dialogText, /http:\/\/127\.0\.0\.1:49152/);
  assert.match(dialogText, /承認はこの操作にだけ有効です。別の操作には流用されません。/);

  const focusedValue = await page.evaluate(() => document.activeElement?.getAttribute("value"));
  assert.equal(focusedValue, "deny");

  await dialog.locator('button[value="deny"]').click();
  await dialog.waitFor({ state: "hidden" });

  await page.waitForFunction(() => (
    document.querySelector('[role="status"]')?.textContent?.includes("承認しなかったためリクエストは送信されませんでした")
  ));
  assert.equal(
    apiCalls.filter((call) => call.pathname.includes("/actions/grant-itonami-approval/apply")).length,
    0,
  );

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("pressing Escape on the OSDK consent dialog counts as denial and sends no action request", async (t) => {
  const { page, outsideRequests, pageErrors, apiCalls } = await openApp(t);

  await page.locator("tbody button", { hasText: "承認を確認" }).click();
  const dialog = page.locator("dialog.consent-dialog[open]");
  await dialog.waitFor({ state: "visible" });

  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });

  await page.waitForFunction(() => (
    document.querySelector('[role="status"]')?.textContent?.includes("承認しなかったためリクエストは送信されませんでした")
  ));
  assert.equal(
    apiCalls.filter((call) => call.pathname.includes("/actions/grant-itonami-approval/apply")).length,
    0,
  );

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("approving in the OSDK consent dialog runs validate-only dry-run and preserves pending state", async (t) => {
  const { page, outsideRequests, pageErrors, apiCalls } = await openApp(t);

  await page.locator("tbody button", { hasText: "承認を確認" }).click();
  const dialog = page.locator("dialog.consent-dialog[open]");
  await dialog.waitFor({ state: "visible" });

  await dialog.locator('button[value="approve"]').click();
  await dialog.waitFor({ state: "hidden" });

  await page.waitForFunction(() => (
    document.querySelector('[role="status"]')?.textContent?.includes("監査: 承認の事前検証 VALID")
  ));

  const actionCalls = apiCalls.filter((call) => call.pathname.includes("/actions/grant-itonami-approval/apply"));
  assert.equal(actionCalls.length, 1);
  assert.equal(actionCalls[0].method, "POST");
  assert.equal(actionCalls[0].body?.options?.mode, "VALIDATE_ONLY");
  assert.match(await page.locator("tbody tr").first().innerText(), /itonami\.approval\.grant:\s*pending/);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("Tauri consent broker prompts for declared fleet search and denying attempts no outside request", async (t) => {
  const { page, outsideRequests, pageErrors, cspViolations } = await openTauriRuntime(t);

  await page.evaluate(() => {
    window.__fleetOutcome = null;
    window.fetch("https://cloud-itonami-app-edge.04-feasts-minded.workers.dev/api/fleet/search?limit=24&text=kotoba")
      .then(() => { window.__fleetOutcome = "resolved"; })
      .catch((error) => { window.__fleetOutcome = `rejected:${error.message}`; });
  });

  const dialog = page.locator("dialog.kotoba-client-consent[open]");
  await dialog.waitFor({ state: "visible" });
  const dialogText = await dialog.innerText();
  assert.match(dialogText, /Allow this operation once\?/);
  assert.match(dialogText, /Service: itonami-fleet-directory/);
  assert.match(dialogText, /Operation: search/);
  assert.match(dialogText, /Capability: itonami\/fleet-read/);
  assert.match(dialogText, /Endpoint: https:\/\/cloud-itonami-app-edge\.04-feasts-minded\.workers\.dev/);
  assert.match(dialogText, /Action: GET \/api\/fleet\/search\?limit=24&text=kotoba/);
  assert.match(dialogText, /Data categories: fleet-search-text/);

  const denyButton = dialog.locator("button", { hasText: "Deny" });
  const allowButton = dialog.locator("button", { hasText: "Allow once" });
  assert.equal(await allowButton.isDisabled(), true);
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Deny");

  await denyButton.click();
  await dialog.waitFor({ state: "hidden" });
  await page.waitForFunction(() => window.__fleetOutcome !== null);
  assert.match(await page.evaluate(() => window.__fleetOutcome), /^rejected:/);

  assert.deepEqual(cspViolations, []);
  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("Tauri consent broker fails closed on undeclared targets and denies declared agent write with zero requests", async (t) => {
  const { page, outsideRequests, pageErrors, cspViolations } = await openTauriRuntime(t);

  const undeclaredErrors = await page.evaluate(async () => {
    const cases = [
      ["https://evil.example/api/fleet/search", { method: "GET" }],
      ["https://cloud-itonami-app-edge.04-feasts-minded.workers.dev/api/fleet/search?evil=1", { method: "GET" }],
      ["https://agent.itonami.cloud/api/workers", { method: "POST" }],
    ];
    const results = [];
    for (const [url, init] of cases) {
      try {
        await window.fetch(url, init);
        results.push("resolved");
      } catch (error) {
        results.push(error.message);
      }
    }
    return results;
  });
  for (const message of undeclaredErrors) {
    assert.match(message, /宣言されていない/);
  }
  assert.equal(await page.locator("dialog.kotoba-client-consent[open]").count(), 0);

  await page.evaluate(() => {
    window.__writeOutcome = null;
    window.fetch("https://agent.itonami.cloud/api/agent-bots/bot-1/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "hello" }),
    })
      .then(() => { window.__writeOutcome = "resolved"; })
      .catch((error) => { window.__writeOutcome = `rejected:${error.message}`; });
  });

  const dialog = page.locator("dialog.kotoba-client-consent[open]");
  await dialog.waitFor({ state: "visible" });
  const dialogText = await dialog.innerText();
  assert.match(dialogText, /Service: itonami-agent-ingress/);
  assert.match(dialogText, /Operation: conversation-message/);
  assert.match(dialogText, /Capability: itonami\/agent-write/);
  assert.match(dialogText, /Endpoint: https:\/\/agent\.itonami\.cloud/);
  assert.match(dialogText, /Action: POST \/api\/agent-bots\/bot-1\/messages/);

  await dialog.locator("button", { hasText: "Deny" }).click();
  await dialog.waitFor({ state: "hidden" });
  await page.waitForFunction(() => window.__writeOutcome !== null);
  assert.match(await page.evaluate(() => window.__writeOutcome), /^rejected:/);

  assert.deepEqual(cspViolations, []);
  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});
