// Loopback-only Foundry v2 stub for the itonami app ontology.
// Binds 127.0.0.1 only. Browsers may call it only from a loopback origin;
// any other Origin gets no CORS headers (fail closed) and any non-loopback
// Host is refused. Never bind 0.0.0.0 and never add credentials support.
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

export const DEFAULT_PORT = 8788;
export const ONTOLOGY_API_NAME = "itonami-cloud-itonami-app";
export const ONTOLOGY_RID = "ri.ontology.main.ontology.itonami-cloud-itonami-app";

const DEMO_SESSION = {
  __apiName: "ItonamiSession",
  __primaryKey: "sess-1",
  __title: "sess-1",
  sessionId: "sess-1",
  accountDid: "did:key:z6MkTest",
  deviceId: "dev-1",
  status: "linked",
  linkedAt: "2026-12-04T00:00:00.000Z",
  actorKind: "human",
};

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
    if (
      method === "GET" &&
      url.pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/objectTypes/ItonamiSession/fullMetadata`
    ) {
      return json(res, {
        objectType: {
          apiName: "ItonamiSession",
          displayName: "Itonami Session",
          pluralDisplayName: "Itonami Sessions",
          primaryKey: "sessionId",
          titleProperty: "sessionId",
          status: "ACTIVE",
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
    if (method === "POST" && url.pathname.includes("/objectSets/loadObjects")) {
      await readBody(req).catch(() => undefined);
      return json(res, { data: [DEMO_SESSION], nextPageToken: undefined, totalCount: "1" });
    }
    if (method === "GET" && url.pathname.includes("/actionTypes/")) {
      const actionApiName = url.pathname.split("/actionTypes/")[1] ?? "link-itonami-session";
      return json(res, {
        apiName: actionApiName,
        displayName: actionApiName,
        status: "ACTIVE",
        rid: `ri.actions.main.action-type.${actionApiName}`,
        parameters: {},
        operations: [],
      });
    }
    if (method === "POST" && url.pathname.includes("/actions/") && url.pathname.endsWith("/apply")) {
      await readBody(req).catch(() => undefined);
      return json(res, { validation: { result: "VALID", submissionCriteria: [], parameters: {} } });
    }
    return json(res, { errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };
}

export function startItonamiViewServer(port = DEFAULT_PORT): Promise<{ server: Server; port: number }> {
  const handler = createItonamiViewHandler();
  const server = createServer((req, res) => {
    handler(req, res).catch(() => {
      res.statusCode = 500;
      res.end("internal error");
    });
  });
  return new Promise((resolve) => {
    // 127.0.0.1 only: never expose this stub beyond loopback.
    server.listen(port, "127.0.0.1", () => {
      const address = server.address();
      const bound = typeof address === "object" && address ? address.port : port;
      resolve({ server, port: bound });
    });
  });
}

function parsePort(argv: readonly string[]): number {
  const at = argv.indexOf("--port");
  const raw = at >= 0 ? argv[at + 1] : String(DEFAULT_PORT);
  const parsed = Number.parseInt(raw ?? "", 10);
  return Number.isSafeInteger(parsed) && parsed > 0 && parsed < 65536 ? parsed : DEFAULT_PORT;
}

// node --experimental-strip-types src/server.mts --port 8788
if (process.argv[1]?.endsWith("server.mts")) {
  const { port } = await startItonamiViewServer(parsePort(process.argv.slice(2)));
  // eslint-disable-next-line no-console
  console.log(`itonami view loopback server on http://127.0.0.1:${port}`);
}
