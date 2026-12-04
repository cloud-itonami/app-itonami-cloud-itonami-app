// Loopback-only Foundry v2 stub for the itonami app ontology.
// Binds 127.0.0.1 only. Browsers may call it only from a loopback origin;
// any other Origin gets no CORS headers (fail closed) and any non-loopback
// Host is refused. Never bind 0.0.0.0 and never add credentials support.
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { pathToFileURL } from "node:url";

export const DEFAULT_PORT = 0;
const RESERVED_RESIDENT_PORT = 8788;
export const ONTOLOGY_API_NAME = "itonami-cloud-itonami-app";
export const ONTOLOGY_RID = "ri.ontology.main.ontology.itonami-cloud-itonami-app";

const DEMO_OBJECTS = {
  ItonamiSession: {
    primaryKey: "sessionId",
    properties: {
      sessionId: "sess-1",
      accountDid: "did:key:z6MkTest",
      deviceId: "dev-1",
      status: "linked",
      linkedAt: "2026-12-04T00:00:00.000Z",
      actorKind: "human",
    },
  },
  ItonamiApproval: {
    primaryKey: "approvalId",
    properties: {
      approvalId: "appr-1",
      sessionId: "sess-1",
      operationName: "itonami.approval.grant",
      decision: "pending",
    },
  },
  ManimaniRecording: {
    primaryKey: "recordingId",
    properties: {
      recordingId: "rec-1",
      sessionId: "sess-1",
      status: "recording",
    },
  },
} as const;

function demoObject(apiName: unknown) {
  if (typeof apiName !== "string" || !Object.hasOwn(DEMO_OBJECTS, apiName)) return;
  return DEMO_OBJECTS[apiName as keyof typeof DEMO_OBJECTS];
}

function isLoopbackOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    return (
      (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost") &&
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      !parsed.username &&
      !parsed.password &&
      !parsed.hash
    );
  } catch {
    return false;
  }
}

function isLoopbackHost(host: string | undefined): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0]?.toLowerCase();
  return hostname === "127.0.0.1" || hostname === "localhost";
}

function applyCors(req: IncomingMessage, res: ServerResponse): boolean {
  const origin = req.headers.origin;
  if (typeof origin === "string" && isLoopbackOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "authorization, content-type");
    res.setHeader("Access-Control-Max-Age", "600");
    return true;
  }
  return false;
}

function json(res: ServerResponse, data: unknown, status = 200): void {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(data));
}

async function readBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : undefined;
}

export function createItonamiViewHandler() {
  return async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    if (!isLoopbackHost(req.headers.host)) {
      res.statusCode = 403;
      res.end("loopback only");
      return;
    }
    const allowedOrigin = applyCors(req, res);
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const method = (req.method ?? "GET").toUpperCase();

    if (method === "OPTIONS") {
      res.statusCode = allowedOrigin ? 204 : 403;
      res.end();
      return;
    }

    if (method === "GET" && url.pathname === "/health") {
      return json(res, { ok: true, ontology: ONTOLOGY_API_NAME });
    }
    if (method === "GET" && url.pathname === "/api/v2/ontologies") {
      return json(res, {
        data: [{ apiName: ONTOLOGY_API_NAME, rid: ONTOLOGY_RID, displayName: "Itonami App" }],
      });
    }
    const ontologyPath = `/api/v2/ontologies/${ONTOLOGY_RID}`;
    const metadataPath = `${ontologyPath}/objectTypes/`;
    if (method === "GET" && url.pathname.startsWith(metadataPath) && url.pathname.endsWith("/fullMetadata")) {
      const apiName = url.pathname.slice(metadataPath.length, -"/fullMetadata".length);
      const fixture = demoObject(apiName);
      if (!fixture) return json(res, { errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
      return json(res, {
        objectType: {
          apiName,
          displayName: apiName,
          pluralDisplayName: apiName,
          primaryKey: fixture.primaryKey,
          titleProperty: fixture.primaryKey,
          status: "ACTIVE",
          icon: { type: "blueprint", name: "cube", color: "#2D72D2" },
          rid: `ri.ontology.main.object-type.${apiName}`,
          properties: Object.fromEntries(Object.keys(fixture.properties).map((name) => [
            name, { displayName: name, dataType: { type: name === "linkedAt" ? "timestamp" : "string" } },
          ])),
        },
        linkTypes: [],
        implementsInterfaces: [],
        implementsInterfaces2: {},
        sharedPropertyTypeMapping: {},
      });
    }
    if (method === "POST" && url.pathname === `${ontologyPath}/objectSets/loadObjects`) {
      const body = (await readBody(req).catch(() => undefined)) as
        | { objectSet?: { type?: string; objectType?: unknown } }
        | undefined;
      const apiName = body?.objectSet?.objectType;
      const fixture = body?.objectSet?.type === "base" ? demoObject(apiName) : undefined;
      if (!fixture) return json(res, { errorCode: "UNSUPPORTED_DEMO_QUERY", errorName: "UnsupportedDemoQuery" }, 400);
      const properties: Record<string, string> = fixture.properties;
      const primaryKey = properties[fixture.primaryKey];
      return json(res, {
        data: [{ __apiName: apiName, __primaryKey: primaryKey, __title: primaryKey, ...fixture.properties }],
        totalCount: "1",
      });
    }
    if (
      method === "GET" &&
      url.pathname === `${ontologyPath}/actionTypes/grant-itonami-approval`
    ) {
      const actionApiName = "grant-itonami-approval";
      return json(res, {
        apiName: actionApiName,
        displayName: actionApiName,
        status: "ACTIVE",
        rid: `ri.actions.main.action-type.${actionApiName}`,
        parameters: Object.fromEntries(
          ["approvalId", "sessionId", "operationName", "endpointOrigin", "dataCategories",
            "actorKind", "decision", "decidedAt"].map((name) => [
            name, { required: true, dataType: { type: name === "decidedAt" ? "timestamp" : "string" } },
          ]),
        ),
        operations: [],
      });
    }
    if (
      method === "POST" &&
      url.pathname === `${ontologyPath}/actions/grant-itonami-approval/apply`
    ) {
      const body = (await readBody(req).catch(() => undefined)) as
        | { options?: { mode?: string } }
        | undefined;
      if (body?.options?.mode !== "VALIDATE_ONLY") {
        return json(res, { errorCode: "DEMO_VALIDATION_ONLY", errorName: "DemoValidationOnly" }, 400);
      }
      return json(res, { validation: { result: "VALID", submissionCriteria: [], parameters: {} } });
    }
    return json(res, { errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };
}

export async function startItonamiViewServer(port = DEFAULT_PORT): Promise<{ server: Server; port: number }> {
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error("INVALID_DEMO_PORT");
  }
  if (port === RESERVED_RESIDENT_PORT) {
    throw new Error("RESERVED_RESIDENT_OSDK_PORT");
  }
  const handler = createItonamiViewHandler();
  const server = createServer((req, res) => {
    handler(req, res).catch(() => {
      res.statusCode = 500;
      res.end("internal error");
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    // Port 0 asks the OS to allocate an unused port atomically.
    server.listen(port, "127.0.0.1", () => {
      server.removeListener("error", reject);
      const address = server.address();
      const bound = typeof address === "object" && address ? address.port : port;
      resolve({ server, port: bound });
    });
  });
}

function parsePort(argv: readonly string[]): number {
  if (argv.length === 0) return DEFAULT_PORT;
  const [option, raw] = argv;
  if (argv.length !== 2 || option !== "--port" || !/^\d+$/.test(raw ?? "")) {
    throw new Error("USAGE: dev:server [--port <0-65535, except 8788>]");
  }
  return Number(raw);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { port } = await startItonamiViewServer(parsePort(process.argv.slice(2)));
  console.log(`Synthetic Itonami OSDK fixture on http://127.0.0.1:${port}`);
}
