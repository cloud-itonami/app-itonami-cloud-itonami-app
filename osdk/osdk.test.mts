import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import {
  assertLoopbackEndpoint,
  ONTOLOGY_API_NAME,
  resolveItonamiAppOsdk,
  type ApprovalAuditEntry,
} from "./client.mts";
import {
  ITONAMI_APP_SCREENS,
  ITONAMI_APP_SEMANTIC_OPERATIONS,
  projectItonamiHomeScreen,
  validateSemanticOperation,
} from "./semantic-view.mts";
import { $Objects } from "./sdk/dist/index.js";

const ONTOLOGY_RID = "ri.ontology.main.ontology.itonami-cloud-itonami-app";
const osdkDir = import.meta.dirname;

function createInProcessFoundryFetch(options?: { validActionResult?: "VALID" | "INVALID" }) {
  const requests: Array<{ method: string; url: string; body?: unknown }> = [];

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const url = parsed.pathname + parsed.search;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? JSON.parse(rawBody) : undefined;
    requests.push({ method, url, body: parsedBody });

    const json = (data: unknown, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { "content-type": "application/json" },
      });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return json({
        data: [{ apiName: ONTOLOGY_API_NAME, rid: ONTOLOGY_RID, displayName: "Itonami App" }],
      });
    }
    if (method === "GET" && pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/objectTypes/ItonamiSession/fullMetadata`) {
      return json({
        objectType: {
          apiName: "ItonamiSession",
          displayName: "Itonami Session",
          pluralDisplayName: "Itonami Sessions",
          primaryKey: "sessionId",
          titleProperty: "sessionId",
          status: "ACTIVE",
          icon: { type: "blueprint", name: "cube", color: "#2D72D2" },
          rid: "ri.ontology.main.object-type.itonami-session",
          properties: {
            sessionId: { dataType: { type: "string" }, displayName: "SessionId" },
            accountDid: { dataType: { type: "string" }, displayName: "AccountDid" },
            deviceId: { dataType: { type: "string" }, displayName: "DeviceId" },
            status: { dataType: { type: "string" }, displayName: "Status" },
            linkedAt: { dataType: { type: "timestamp" }, displayName: "LinkedAt" },
            actorKind: { dataType: { type: "string" }, displayName: "ActorKind" },
          },
        },
        linkTypes: [],
        implementsInterfaces: [],
        implementsInterfaces2: {},
        sharedPropertyTypeMapping: {},
      });
    }
    if (method === "POST" && pathname.includes("/objectSets/loadObjects")) {
      return json({
        data: [
          {
            __apiName: "ItonamiSession",
            __primaryKey: "sess-1",
            __title: "sess-1",
            sessionId: "sess-1",
            accountDid: "did:key:z6MkTest",
            deviceId: "dev-1",
            status: "linked",
            linkedAt: "2026-12-04T00:00:00.000Z",
            actorKind: "human",
          },
        ],
        nextPageToken: undefined,
        totalCount: "1",
      });
    }
    if (method === "GET" && pathname.includes("/actionTypes/")) {
      const actionApiName = pathname.split("/actionTypes/")[1] ?? "link-itonami-session";
      const ontologyRaw = JSON.parse(await readFile(join(osdkDir, "ontology.json"), "utf8")) as {
        ontology: {
          actionTypes: Record<string, { actionType: { metadata: { apiName: string; parameters: Record<string, { type: { type: string } }> } } }>;
        };
      };
      const entry = Object.values(ontologyRaw.ontology.actionTypes).find(
        (a) => a.actionType.metadata.apiName === actionApiName,
      );
      const parameters = Object.fromEntries(
        Object.entries(entry?.actionType.metadata.parameters ?? {}).map(([k, v]) => [
          k,
          { dataType: { type: v.type.type }, required: true },
        ]),
      );
      return json({
        apiName: actionApiName,
        displayName: actionApiName,
        status: "ACTIVE",
        rid: `ri.actions.main.action-type.${actionApiName}`,
        parameters,
        operations: [],
      });
    }
    if (method === "POST" && pathname.includes("/actions/") && pathname.endsWith("/apply")) {
      return json({
        validation: {
          result: options?.validActionResult ?? "VALID",
          submissionCriteria: [],
          parameters: {},
        },
      });
    }
    return json({ errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };

  return { fetchImpl, requests };
}

test("ontology.json has unique property displayNames and zero functionRules", async () => {
  const raw = JSON.parse(await readFile(join(osdkDir, "ontology.json"), "utf8")) as {
    ontology: {
      objectTypes: Record<string, { objectType: { propertyTypes: Record<string, { displayMetadata?: { displayName?: string } }> } }>;
      actionTypes: Record<string, { actionType: { actionTypeLogic: { logic: { rules: Array<{ type: string }> } } } }>;
    };
  };

  for (const [objKey, entry] of Object.entries(raw.ontology.objectTypes)) {
    const names = Object.values(entry.objectType.propertyTypes).map((p) => p.displayMetadata?.displayName);
    assert.equal(new Set(names).size, names.length, `Duplicate property displayName in ${objKey}: ${names.join(",")}`);
  }
  for (const [actKey, entry] of Object.entries(raw.ontology.actionTypes)) {
    const rules = entry.actionType.actionTypeLogic.logic.rules;
    assert(rules.length > 0, `Action ${actKey} must have declarative rules`);
    assert(rules.every((r) => r.type !== "functionRule"), `Action ${actKey} must not use functionRule`);
  }
});

test("semantic-view enforces Manimani redaction, human-only approval, and clean Japanese screen projection", () => {
  assert.throws(
    () =>
      validateSemanticOperation({
        nounVerb: "manimani.recording.start",
        actorKind: "human",
        cardConfirmed: true,
        fields: {
          recordingId: "rec-1",
          sessionId: "sess-1",
          status: "recording",
          credentialRedactionEnabled: false,
          actorKind: "human",
          startedAt: "2026-12-04T00:00:00.000Z",
        },
      }),
    /MANIMANI_CREDENTIAL_REDACTION_REQUIRED/,
  );

  assert.throws(
    () =>
      validateSemanticOperation({
        nounVerb: "itonami.approval.grant",
        actorKind: "agent",
        cardConfirmed: true,
        fields: {},
      }),
    /APPROVAL_HUMAN_ONLY/,
  );

  assert.throws(
    () =>
      validateSemanticOperation({
        nounVerb: "itonami.approval.grant",
        actorKind: "human",
        cardConfirmed: false,
        fields: {},
      }),
    /APPROVAL_CARD_REQUIRED/,
  );

  const screen = projectItonamiHomeScreen({
    sessions: [
      {
        sessionId: "s-1",
        accountDid: "did:key:z1",
        deviceId: "d-1",
        status: "linked",
        linkedAt: "2026-12-04T00:00:00.000Z",
        actorKind: "human",
      },
      {
        sessionId: "s-2",
        accountDid: "did:key:z2",
        deviceId: "d-2",
        status: "pending",
        linkedAt: "2026-12-04T00:01:00.000Z",
        actorKind: "agent",
      },
    ],
    cursor: "0",
    pageSize: 1,
    connectedToYataverse: false,
  });

  assert.equal(screen["screen/status"], "ready");
  assert.equal(screen.locale, "ja");
  assert.equal(screen.pagination.nextCursor, "1");
  assert.equal(screen.items.length, 1);
  assert.equal(ITONAMI_APP_SCREENS[0].statusKey, "screen/status");
  assert.equal(ITONAMI_APP_SEMANTIC_OPERATIONS.length, 3);
  const serialized = JSON.stringify(screen);
  assert(!serialized.includes("jp-go-dds") && !serialized.includes("dads-"));
});

test("loopback adapter refuses non-loopback endpoints and denied consent", async () => {
  assert.throws(() => assertLoopbackEndpoint("https://evil.example.com:8788"), /OSDK_NON_LOOPBACK_REFUSED/);
  assert.throws(() => assertLoopbackEndpoint("http://user:pass@127.0.0.1:8788"), /OSDK_NON_LOOPBACK_REFUSED/);

  const audits: ApprovalAuditEntry[] = [];
  await assert.rejects(
    () =>
      resolveItonamiAppOsdk(
        {
          mode: "require",
          token: "tok-test",
          consent: async () => false,
          onAudit: (entry) => audits.push(entry),
        },
        {
          nounVerb: "itonami.session.link",
          actorKind: "human",
          fields: {
            sessionId: "sess-1",
            accountDid: "did:key:z1",
            deviceId: "dev-1",
            status: "linked",
            linkedAt: "2026-12-04T00:00:00.000Z",
            actorKind: "human",
          },
        },
      ),
    /OSDK_CONSENT_REQUIRED/,
  );
  assert.equal(audits.length, 1);
  assert.equal(audits[0].decision, "denied");
});

test("real @osdk/client executes discovery, loadObjects, and single-use $validateOnly against mock Foundry v2", async () => {
  const { fetchImpl, requests } = createInProcessFoundryFetch({ validActionResult: "VALID" });
  const audits: ApprovalAuditEntry[] = [];

  const fields = {
    approvalId: "appr-1",
    sessionId: "sess-1",
    operationName: "itonami.fleet.search",
    endpointOrigin: "https://agent.itonami.cloud",
    dataCategories: "pairing-token",
    actorKind: "human",
    decision: "approved",
    decidedAt: "2026-12-04T00:00:00.000Z",
  };

  const resolved = await resolveItonamiAppOsdk(
    {
      mode: "require",
      token: "tok-test",
      consent: async (prompt) => prompt.endpoint === "http://127.0.0.1:8788" && prompt.confirmMode === "card",
      onAudit: (entry) => audits.push(entry),
      fetchImpl,
    },
    {
      nounVerb: "itonami.approval.grant",
      actorKind: "human",
      cardConfirmed: true,
      fields,
    },
  );

  assert.equal(resolved.route, "osdk");
  const loaded = await resolved.client($Objects.ItonamiSession).fetchPage({ $pageSize: 5 });
  assert.equal(loaded.data.length, 1);
  assert.equal(loaded.data[0].sessionId, "sess-1");

  const validation = await resolved.validateOnly("itonami.approval.grant", fields);
  assert.equal(validation.result, "VALID");
  assert.equal(audits.length, 1);
  assert.equal(audits[0].dryRunPassed, true);
  assert(requests.some((r) => r.url.includes("/actions/grant-itonami-approval/apply")));

  await assert.rejects(() => resolved.validateOnly("itonami.approval.grant", fields), /OSDK_ACTION_MISMATCH/);
});

test("real @osdk/client fails closed when Foundry v2 dry-run returns INVALID", async () => {
  const { fetchImpl } = createInProcessFoundryFetch({ validActionResult: "INVALID" });

  const fields = {
    recordingId: "rec-1",
    sessionId: "sess-1",
    status: "recording",
    credentialRedactionEnabled: true,
    actorKind: "agent",
    startedAt: "2026-12-04T00:00:00.000Z",
  };

  const resolved = await resolveItonamiAppOsdk(
    {
      mode: "require",
      token: "tok-test",
      consent: async () => true,
      fetchImpl,
    },
    {
      nounVerb: "manimani.recording.start",
      actorKind: "agent",
      cardConfirmed: true,
      fields,
    },
  );

  assert.equal(resolved.route, "osdk");
  await assert.rejects(() => resolved.validateOnly("manimani.recording.start", fields), /OSDK_VALIDATION_REJECTED/);
});
