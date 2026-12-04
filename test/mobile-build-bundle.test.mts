import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";
import {
  CHUNK_ENTRIES,
  EXPECTED_ROUTE_COUNT,
  MAX_CHUNKS,
  MAX_TABLE_ENTRIES,
  PINNED_COMMANDS_REPOSITORY,
  buildGuestSource,
  chunkedTable,
  parseLockFile,
  runBuild,
  validateCommandTables,
} from "../mobile/scripts/build-bundle.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mobileRoot = path.join(repoRoot, "mobile");
const buildScriptPath = path.join(mobileRoot, "scripts", "build-bundle.mjs");
const targetRoot = path.join(repoRoot, "target");

type CommandEntry = {
  command: string[];
  commandName: string;
  commandCount: number;
  method: string;
  template: string;
  params: Array<{ name: string; required: boolean }>;
};

type CommandTablesPayload = {
  source: {
    repository: string;
    revision: string;
    files: Record<string, string>;
  };
  routes: CommandEntry[];
  aliases: CommandEntry[];
  hostSide: CommandEntry[];
};

type TableKey = "routes" | "aliases" | "hostSide";

const FIXTURE_REVISION = "0123456789abcdef0123456789abcdef01234567";
const createdTempDirs: string[] = [];

after(() => {
  for (const dir of createdTempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function makeTempDir(prefix: string): string {
  fs.mkdirSync(targetRoot, { recursive: true });
  const dir = fs.mkdtempSync(path.join(targetRoot, `tmp-b32-ci-04-${prefix}-`));
  createdTempDirs.push(dir);
  return dir;
}

function sha256Hex(content: string): string {
  return createHash("sha256").update(content).digest("hex");
}

function makeEntry(prefix: string, index: number): CommandEntry {
  return {
    command: [prefix, `cmd-${index}`],
    commandName: `${prefix} cmd-${index}`,
    commandCount: 2,
    method: "GET",
    template: `/api/${prefix}/${index}`,
    params: [],
  };
}

function makeEntries(prefix: string, count: number): CommandEntry[] {
  const entries: CommandEntry[] = [];
  for (let i = 0; i < count; i += 1) {
    entries.push(makeEntry(prefix, i));
  }
  return entries;
}

function makeCommandTablesPayload(counts: {
  routes: number;
  aliases: number;
  hostSide: number;
}): CommandTablesPayload {
  return {
    source: {
      repository: PINNED_COMMANDS_REPOSITORY,
      revision: FIXTURE_REVISION,
      files: {},
    },
    routes: makeEntries("route", counts.routes),
    aliases: makeEntries("alias", counts.aliases),
    hostSide: makeEntries("host", counts.hostSide),
  };
}

function makeLockForSource(
  source: string,
  overrides: Partial<{ repository: string; revision: string; sha256: string }> = {},
): Record<string, string> {
  return {
    repository: overrides.repository ?? PINNED_COMMANDS_REPOSITORY,
    revision: overrides.revision ?? FIXTURE_REVISION,
    sha256: overrides.sha256 ?? sha256Hex(source),
  };
}

function formatLockFile(entries: Record<string, string>): string {
  return `${Object.entries(entries).map(([k, v]) => `${k}=${v}`).join("\n")}\n`;
}

function parseChunkedTableExpr(expr: string): { chunkCount: number; entries: unknown[] } {
  if (expr === "(document-vector)") {
    return { chunkCount: 0, entries: [] };
  }
  assert.ok(
    expr.startsWith("(document-vector ") && expr.endsWith(")"),
    `expected (document-vector ...), got: ${expr.slice(0, 80)}`,
  );
  const inner = expr.slice("(document-vector ".length, -1);
  const chunkMatches = [...inner.matchAll(/\(document-string ("(?:\\.|[^"\\])*")\)/gu)];
  const entries: unknown[] = [];
  for (const match of chunkMatches) {
    const chunkJson = JSON.parse(match[1]) as string;
    const chunkItems = JSON.parse(chunkJson) as unknown[];
    assert.ok(Array.isArray(chunkItems), "each chunk must decode to a JSON array");
    assert.ok(
      chunkItems.length >= 1 && chunkItems.length <= CHUNK_ENTRIES,
      `each chunk must hold 1..${CHUNK_ENTRIES} entries, got ${chunkItems.length}`,
    );
    entries.push(...chunkItems);
  }
  return { chunkCount: chunkMatches.length, entries };
}

function extractEmbeddedTables(guestSource: string): Record<TableKey, { chunkCount: number; entries: unknown[] }> {
  const marker = "(document-map :routes ";
  const start = guestSource.indexOf(marker);
  assert.ok(start >= 0, "embedded (document-map :routes ...) not found in generated guest source");
  const aliasesIdx = guestSource.indexOf(" :aliases ", start);
  const hostSideIdx = guestSource.indexOf(" :host-side ", aliasesIdx);
  assert.ok(aliasesIdx > start && hostSideIdx > aliasesIdx, "missing :aliases or :host-side keys");
  const routesExpr = guestSource.slice(start + marker.length, aliasesIdx);
  const aliasesExpr = guestSource.slice(aliasesIdx + " :aliases ".length, hostSideIdx);

  // Balance parentheses starting from the (document-vector ...) after :host-side.
  const hostExprStart = hostSideIdx + " :host-side ".length;
  let depth = 0;
  let inString = false;
  let escaped = false;
  let hostExprEnd = -1;
  for (let i = hostExprStart; i < guestSource.length; i += 1) {
    const ch = guestSource[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
      if (depth === 0) {
        hostExprEnd = i + 1;
        break;
      }
    }
  }
  assert.ok(hostExprEnd > hostExprStart, "unterminated :host-side vector expression");
  const hostSideExpr = guestSource.slice(hostExprStart, hostExprEnd);

  return {
    routes: parseChunkedTableExpr(routesExpr),
    aliases: parseChunkedTableExpr(aliasesExpr),
    hostSide: parseChunkedTableExpr(hostSideExpr),
  };
}

function initStubGitRepo(dir: string, files: Record<string, string>): string {
  fs.mkdirSync(dir, { recursive: true });
  for (const [relPath, content] of Object.entries(files)) {
    const absPath = path.join(dir, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, "utf8");
  }
  const git = (args: string[]) => {
    const res = spawnSync("git", ["-C", dir, ...args], { encoding: "utf8" });
    assert.equal(res.status, 0, `git ${args.join(" ")} failed: ${res.stderr}`);
    return res.stdout.trim();
  };
  git(["init"]);
  git(["add", "."]);
  git([
    "-c",
    "user.name=b32-ci-04-test",
    "-c",
    "user.email=b32-ci-04-test@example.invalid",
    "-c",
    "commit.gpgsign=false",
    "commit",
    "-m",
    "stub init",
  ]);
  return git(["rev-parse", "HEAD"]);
}

type CliFixture = {
  rootDir: string;
  mobileDir: string;
  fixtureScriptPath: string;
  amuRoot: string;
  engineRoot: string;
  compilerMarkerPath: string;
  writeCommandTables: (
    rawJson: string,
    lockOverrides?: Partial<{ repository: string; revision: string; sha256: string }>,
  ) => void;
  writeGuestTemplate: (template: string) => void;
  runCli: (extraEnv?: Record<string, string>) => ReturnType<typeof spawnSync>;
  runProgrammatic: (extraEnv?: Record<string, string>) => ReturnType<typeof runBuild>;
};

function createCliFixture(label: string): CliFixture {
  const rootDir = makeTempDir(label);
  const amuRoot = path.join(rootDir, "amu-stub");
  const engineRoot = path.join(rootDir, "engine-stub");
  const mobileDir = path.join(rootDir, "mobile");
  const fixtureScriptPath = path.join(mobileDir, "scripts", "build-bundle.mjs");
  const compilerMarkerPath = path.join(rootDir, "compiler-invoked.marker");

  const stubAmuScript = [
    'import fs from "node:fs";',
    'const args = process.argv.slice(2);',
    'const outIdx = args.indexOf("--output");',
    'if (outIdx === -1 || !args[outIdx + 1]) process.exit(2);',
    'const out = args[outIdx + 1];',
    'if (process.env.STUB_COMPILER_MARKER) fs.writeFileSync(process.env.STUB_COMPILER_MARKER, "invoked\\n");',
    'fs.writeFileSync(out, "export function init() { return []; }\\n");',
    'fs.writeFileSync(`${out}.manifest.edn`, "{:stub true}\\n");',
    'fs.writeFileSync(`${out}.manifest.json`, "{\\"stub\\":true}\\n");',
    'fs.writeFileSync(`${out}.provenance.edn`, "{:stub true}\\n");',
  ].join("\n");

  const amuRev = initStubGitRepo(amuRoot, {
    "bin/amu": stubAmuScript,
    "runtime/browser-host.mjs": "export function instantiateKotoba() {}\nexport function reconcileUiDocument() {}\n",
  });
  const engineRev = initStubGitRepo(engineRoot, {
    "cli.js": "// stub engine\n",
  });

  fs.mkdirSync(path.join(mobileDir, "data"), { recursive: true });
  fs.mkdirSync(path.join(mobileDir, "scripts"), { recursive: true });
  fs.mkdirSync(path.join(mobileDir, "src", "cloud", "itonami", "mobile"), { recursive: true });
  fs.mkdirSync(path.join(mobileDir, "dist"), { recursive: true });
  fs.copyFileSync(buildScriptPath, fixtureScriptPath);

  fs.writeFileSync(path.join(mobileDir, "amu.lock"), `${amuRev}\n`, "utf8");
  fs.writeFileSync(
    path.join(mobileDir, "engine.lock"),
    formatLockFile({
      repository: "kotoba-lang/org-babashka-nbb",
      revision: engineRev,
      path: "cli.js",
    }),
    "utf8",
  );
  fs.writeFileSync(
    path.join(mobileDir, "src", "cloud", "itonami", "mobile", "app.kotoba"),
    "(ns cloud.itonami.mobile.app)\n(defn embedded-command-tables [] :document __COMMAND_TABLES__)\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(mobileDir, "src", "main.mjs"),
    "export const API_BASE = __MOBILE_API_BASE__;\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(mobileDir, "dist", "index.html"),
    '<!DOCTYPE html><html><body><script src="js/main.js" defer="defer"></script></body></html>\n',
    "utf8",
  );

  const writeCommandTables = (
    rawJson: string,
    lockOverrides: Partial<{ repository: string; revision: string; sha256: string }> = {},
  ) => {
    fs.writeFileSync(path.join(mobileDir, "data", "command-tables.json"), rawJson, "utf8");
    fs.writeFileSync(
      path.join(mobileDir, "commands.lock"),
      formatLockFile(makeLockForSource(rawJson, lockOverrides)),
      "utf8",
    );
  };

  const writeGuestTemplate = (template: string) => {
    fs.writeFileSync(
      path.join(mobileDir, "src", "cloud", "itonami", "mobile", "app.kotoba"),
      template,
      "utf8",
    );
  };

  const buildEnv = (extraEnv: Record<string, string> = {}) => {
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      AMU_ROOT: amuRoot,
      KBB_ENGINE_ROOT: engineRoot,
      STUB_COMPILER_MARKER: compilerMarkerPath,
      ...extraEnv,
    };
    if (!("MOBILE_BUNDLE_DIR" in extraEnv)) {
      delete env.MOBILE_BUNDLE_DIR;
    }
    return env;
  };

  const runCli = (extraEnv: Record<string, string> = {}) => {
    fs.rmSync(compilerMarkerPath, { force: true });
    return spawnSync(process.execPath, [fixtureScriptPath], {
      encoding: "utf8",
      env: buildEnv(extraEnv),
    });
  };

  const runProgrammatic = (extraEnv: Record<string, string> = {}) => {
    fs.rmSync(compilerMarkerPath, { force: true });
    return runBuild({
      mobileDir,
      env: buildEnv(extraEnv),
    });
  };

  return {
    rootDir,
    mobileDir,
    fixtureScriptPath,
    amuRoot,
    engineRoot,
    compilerMarkerPath,
    writeCommandTables,
    writeGuestTemplate,
    runCli,
    runProgrammatic,
  };
}

test("pinned Amu chunk constants match guest limits (8 entries x 32 chunks = 256 max)", () => {
  assert.equal(CHUNK_ENTRIES, 8);
  assert.equal(MAX_CHUNKS, 32);
  assert.equal(MAX_TABLE_ENTRIES, 256);
  assert.equal(EXPECTED_ROUTE_COUNT, 211);
});

test("tracked mobile command tables and app.kotoba validate and embed without truncation", () => {
  const commandTablesSource = fs.readFileSync(path.join(mobileRoot, "data", "command-tables.json"), "utf8");
  const commandLock = parseLockFile(fs.readFileSync(path.join(mobileRoot, "commands.lock"), "utf8"));
  const guestTemplate = fs.readFileSync(
    path.join(mobileRoot, "src", "cloud", "itonami", "mobile", "app.kotoba"),
    "utf8",
  );

  const tables = validateCommandTables(commandTablesSource, commandLock) as CommandTablesPayload;
  assert.equal(tables.routes.length, EXPECTED_ROUTE_COUNT);
  assert.ok(tables.routes.length <= MAX_TABLE_ENTRIES);
  assert.ok(tables.aliases.length <= MAX_TABLE_ENTRIES);
  assert.ok(tables.hostSide.length <= MAX_TABLE_ENTRIES);

  const guestSource = buildGuestSource(guestTemplate, tables);
  assert.ok(!guestSource.includes("__COMMAND_TABLES__"));

  const embedded = extractEmbeddedTables(guestSource);
  assert.equal(embedded.routes.chunkCount, Math.ceil(tables.routes.length / CHUNK_ENTRIES));
  assert.equal(embedded.aliases.chunkCount, Math.ceil(tables.aliases.length / CHUNK_ENTRIES));
  assert.equal(embedded.hostSide.chunkCount, Math.ceil(tables.hostSide.length / CHUNK_ENTRIES));
  assert.ok(embedded.routes.chunkCount <= MAX_CHUNKS);
  assert.ok(embedded.aliases.chunkCount <= MAX_CHUNKS);
  assert.ok(embedded.hostSide.chunkCount <= MAX_CHUNKS);
  assert.deepEqual(embedded.routes.entries, tables.routes);
  assert.deepEqual(embedded.aliases.entries, tables.aliases);
  assert.deepEqual(embedded.hostSide.entries, tables.hostSide);
});

test("chunkedTable handles empty, partial, and exact upper boundary (256 entries = 32 chunks) with zero truncation", () => {
  assert.equal(chunkedTable([]), "(document-vector)");

  for (const count of [1, 8, 9, 255, 256]) {
    const entries = makeEntries("boundary", count);
    const expr = chunkedTable(entries, "routes");
    const parsed = parseChunkedTableExpr(expr);
    assert.equal(parsed.chunkCount, Math.ceil(count / CHUNK_ENTRIES));
    assert.ok(parsed.chunkCount <= MAX_CHUNKS);
    assert.equal(parsed.entries.length, count);
    assert.deepEqual(parsed.entries, entries);
  }

  // Exact upper boundary: 256 entries across all three tables in buildGuestSource
  const exactPayload = makeCommandTablesPayload({
    routes: MAX_TABLE_ENTRIES,
    aliases: MAX_TABLE_ENTRIES,
    hostSide: MAX_TABLE_ENTRIES,
  });
  const guestSource = buildGuestSource("(defn embedded [] :document __COMMAND_TABLES__)", exactPayload);
  const embedded = extractEmbeddedTables(guestSource);
  for (const key of ["routes", "aliases", "hostSide"] as const) {
    assert.equal(embedded[key].chunkCount, MAX_CHUNKS, `${key} should produce exactly 32 chunks`);
    assert.equal(embedded[key].entries.length, MAX_TABLE_ENTRIES, `${key} should preserve all 256 entries`);
    assert.deepEqual(embedded[key].entries, exactPayload[key]);
  }
});

test("buildGuestSource preserves replacement metacharacters ($&, $$) literally", () => {
  const payload = makeCommandTablesPayload({ routes: 1, aliases: 0, hostSide: 0 });
  payload.routes[0].template = "/api/literal/$&/$$/$1";
  const guestSource = buildGuestSource("(defn embedded [] :document __COMMAND_TABLES__)", payload);
  const embedded = extractEmbeddedTables(guestSource);
  assert.deepEqual(embedded.routes.entries, payload.routes);
});

test("negative control (unit): 257 entries (33 chunks) and 300 entries (38 chunks) fail deterministically for routes, aliases, and hostSide", () => {
  for (const overCount of [257, 300]) {
    const expectedChunks = Math.ceil(overCount / CHUNK_ENTRIES);

    assert.throws(
      () => chunkedTable(makeEntries("direct", overCount)),
      (err: unknown) => {
        assert.ok(err instanceof Error);
        assert.match(err.message, new RegExp(`${expectedChunks} chunks`));
        assert.match(err.message, /MAX_CHUNKS=32/);
        assert.match(err.message, /\b32\b/);
        return true;
      },
    );

    for (const tableKey of ["routes", "aliases", "hostSide"] as const) {
      const counts = { routes: EXPECTED_ROUTE_COUNT, aliases: 1, hostSide: 1 };
      counts[tableKey] = overCount;
      const payload = makeCommandTablesPayload(counts);
      const rawJson = JSON.stringify(payload);
      const lock = makeLockForSource(rawJson);

      const assertLimitError = (err: unknown) => {
        assert.ok(err instanceof Error);
        assert.match(err.message, new RegExp(`"${tableKey}"`));
        assert.match(err.message, new RegExp(`${expectedChunks} chunks`));
        assert.match(err.message, /MAX_CHUNKS=32/);
        assert.match(err.message, /max 256 entries/);
        return true;
      };

      assert.throws(() => validateCommandTables(rawJson, lock), assertLimitError);
      assert.throws(
        () => buildGuestSource("(defn embedded [] :document __COMMAND_TABLES__)", payload),
        assertLimitError,
      );
    }
  }
});

test("schema, lock, array-type, and template placeholder guardrails fail closed", () => {
  // routes.length mismatch (210 and 212, both <= 256)
  for (const wrongCount of [210, 212, 256]) {
    const raw = JSON.stringify(makeCommandTablesPayload({ routes: wrongCount, aliases: 1, hostSide: 1 }));
    assert.throws(
      () => validateCommandTables(raw, makeLockForSource(raw)),
      /does not match its pinned source schema/,
    );
  }

  // sha256 mismatch
  const validRaw = JSON.stringify(makeCommandTablesPayload({ routes: EXPECTED_ROUTE_COUNT, aliases: 2, hostSide: 1 }));
  assert.throws(
    () => validateCommandTables(validRaw, makeLockForSource(validRaw, { sha256: "0".repeat(64) })),
    /does not match its pinned source schema/,
  );

  // repository / revision mismatch
  assert.throws(
    () => validateCommandTables(validRaw, makeLockForSource(validRaw, { repository: "evil/repo" })),
    /does not match its pinned source schema/,
  );
  assert.throws(
    () => validateCommandTables(validRaw, makeLockForSource(validRaw, { revision: "deadbeef".repeat(5) })),
    /does not match its pinned source schema/,
  );

  // Non-array routes (including string/array-like of length 211!), aliases, hostSide
  const nonArrayCases: Array<{ label: string; mutate: (p: Record<string, unknown>) => void }> = [
    { label: "routes as 211-char string", mutate: (p) => { p.routes = "x".repeat(EXPECTED_ROUTE_COUNT); } },
    { label: "routes as array-like {length:211}", mutate: (p) => { p.routes = { length: EXPECTED_ROUTE_COUNT }; } },
    { label: "aliases as object", mutate: (p) => { p.aliases = {}; } },
    { label: "aliases as null", mutate: (p) => { p.aliases = null; } },
    { label: "hostSide as string", mutate: (p) => { p.hostSide = "[]"; } },
    { label: "hostSide as undefined", mutate: (p) => { delete p.hostSide; } },
  ];
  for (const { label, mutate } of nonArrayCases) {
    const payload = makeCommandTablesPayload({ routes: EXPECTED_ROUTE_COUNT, aliases: 1, hostSide: 1 }) as unknown as Record<string, unknown>;
    mutate(payload);
    const raw = JSON.stringify(payload);
    assert.throws(
      () => validateCommandTables(raw, makeLockForSource(raw)),
      /does not match its pinned source schema/,
      `validateCommandTables must reject ${label}`,
    );
  }

  // Direct non-array rejection in chunkedTable
  for (const badInput of [null, undefined, "abc", 42, { length: 8 }]) {
    assert.throws(() => chunkedTable(badInput as unknown as unknown[], "routes"), /must be an array/);
  }

  // Invalid JSON
  const invalidJson = "{not-valid-json";
  assert.throws(() => validateCommandTables(invalidJson, makeLockForSource(invalidJson)), /not valid JSON/);

  // Missing or duplicate __COMMAND_TABLES__ placeholder
  const validPayload = makeCommandTablesPayload({ routes: 1, aliases: 1, hostSide: 1 });
  assert.throws(
    () => buildGuestSource("(ns cloud.itonami.mobile.app)", validPayload),
    /__COMMAND_TABLES__/,
  );
  assert.throws(
    () => buildGuestSource("__COMMAND_TABLES__ __COMMAND_TABLES__", validPayload),
    /__COMMAND_TABLES__/,
  );
});

test("programmatic runBuild({ mobileDir, env }): succeeds at 256 boundary and preserves target/amu-mobile on over-limit failure", () => {
  const fixture = createCliFixture("programmatic-mobile-dir");
  const boundaryPayload = makeCommandTablesPayload({
    routes: EXPECTED_ROUTE_COUNT,
    aliases: MAX_TABLE_ENTRIES,
    hostSide: MAX_TABLE_ENTRIES,
  });
  fixture.writeCommandTables(JSON.stringify(boundaryPayload));

  const built = fixture.runProgrammatic();
  assert.ok(fs.existsSync(built.generatedSource));
  assert.ok(fs.existsSync(built.output));
  assert.ok(fs.existsSync(fixture.compilerMarkerPath), "stub compiler should run for valid boundary build");

  const sentinelDir = path.join(fixture.mobileDir, "target", "amu-mobile");
  const sentinelPath = path.join(sentinelDir, "preexisting-keep.txt");
  const sentinelBody = "keep-programmatic-preexisting\n";
  fs.mkdirSync(sentinelDir, { recursive: true });
  fs.writeFileSync(sentinelPath, sentinelBody, "utf8");

  fixture.writeCommandTables(JSON.stringify(makeCommandTablesPayload({ routes: 257, aliases: 1, hostSide: 1 })));
  assert.throws(() => fixture.runProgrammatic(), /"routes".*33 chunks.*MAX_CHUNKS=32/);
  assert.ok(!fs.existsSync(fixture.compilerMarkerPath), "compiler must not run on over-limit programmatic call");
  assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelBody);
});

test("CLI subprocess (normal script-relative execution): succeeds cleanly at exact upper boundary (256 entries = 32 chunks) with zero truncation", () => {
  const fixture = createCliFixture("cli-boundary-256");
  const payload = makeCommandTablesPayload({
    routes: EXPECTED_ROUTE_COUNT,
    aliases: MAX_TABLE_ENTRIES,
    hostSide: MAX_TABLE_ENTRIES,
  });
  fixture.writeCommandTables(JSON.stringify(payload));

  const res = fixture.runCli();
  assert.equal(res.status, 0, `expected exit 0, got ${res.status}\nstderr: ${res.stderr}`);
  assert.match(res.stdout, /Amu\/Kotoba mobile bundle built from /);
  assert.ok(fs.existsSync(fixture.compilerMarkerPath), "stub compiler should have been invoked");

  const generatedKotoba = fs.readFileSync(
    path.join(fixture.mobileDir, "target", "amu-mobile", "app.generated.kotoba"),
    "utf8",
  );
  const embedded = extractEmbeddedTables(generatedKotoba);
  assert.equal(embedded.routes.chunkCount, Math.ceil(EXPECTED_ROUTE_COUNT / CHUNK_ENTRIES));
  assert.equal(embedded.aliases.chunkCount, MAX_CHUNKS);
  assert.equal(embedded.hostSide.chunkCount, MAX_CHUNKS);
  assert.deepEqual(embedded.routes.entries, payload.routes);
  assert.deepEqual(embedded.aliases.entries, payload.aliases);
  assert.deepEqual(embedded.hostSide.entries, payload.hostSide);

  assert.ok(fs.existsSync(path.join(fixture.mobileDir, "dist", "js", "app.mjs")));
  assert.ok(fs.existsSync(path.join(fixture.mobileDir, "dist", "js", "main.js")));
  assert.ok(fs.existsSync(path.join(fixture.mobileDir, "dist", "runtime", "browser-host.mjs")));
  const indexHtml = fs.readFileSync(path.join(fixture.mobileDir, "dist", "index.html"), "utf8");
  assert.ok(indexHtml.includes('<script type="module" src="js/main.js"></script>'));
});

test("CLI subprocess negative control: normal CLI ignores MOBILE_BUNDLE_DIR and leaves decoy checkout untouched", () => {
  const primary = createCliFixture("cli-primary");
  const decoy = createCliFixture("cli-decoy");

  const primaryPayload = makeCommandTablesPayload({
    routes: EXPECTED_ROUTE_COUNT,
    aliases: 3,
    hostSide: 2,
  });
  const decoyPayload = makeCommandTablesPayload({
    routes: EXPECTED_ROUTE_COUNT,
    aliases: 1,
    hostSide: 1,
  });
  primary.writeCommandTables(JSON.stringify(primaryPayload));
  decoy.writeCommandTables(JSON.stringify(decoyPayload));

  const decoyTargetSentinel = path.join(decoy.mobileDir, "target", "amu-mobile", "decoy-target-sentinel.txt");
  const decoyDistJsSentinel = path.join(decoy.mobileDir, "dist", "js", "decoy-dist-sentinel.js");
  const decoyRuntimeSentinel = path.join(decoy.mobileDir, "dist", "runtime", "decoy-runtime-sentinel.mjs");
  fs.mkdirSync(path.dirname(decoyTargetSentinel), { recursive: true });
  fs.mkdirSync(path.dirname(decoyDistJsSentinel), { recursive: true });
  fs.mkdirSync(path.dirname(decoyRuntimeSentinel), { recursive: true });
  fs.writeFileSync(decoyTargetSentinel, "decoy-target-intact\n", "utf8");
  fs.writeFileSync(decoyDistJsSentinel, "export const decoy = 'intact';\n", "utf8");
  fs.writeFileSync(decoyRuntimeSentinel, "export const decoyRuntime = true;\n", "utf8");

  const res = primary.runCli({ MOBILE_BUNDLE_DIR: decoy.mobileDir });
  assert.equal(res.status, 0, `expected exit 0, got ${res.status}\nstderr: ${res.stderr}`);
  assert.ok(fs.existsSync(primary.compilerMarkerPath), "primary build should have run");
  assert.ok(!fs.existsSync(decoy.compilerMarkerPath), "decoy build must not run");

  // Primary checkout was built with its own command tables
  const primaryGenerated = fs.readFileSync(
    path.join(primary.mobileDir, "target", "amu-mobile", "app.generated.kotoba"),
    "utf8",
  );
  const embedded = extractEmbeddedTables(primaryGenerated);
  assert.deepEqual(embedded.aliases.entries, primaryPayload.aliases);
  assert.deepEqual(embedded.hostSide.entries, primaryPayload.hostSide);

  // Decoy checkout's target/amu-mobile, dist/js, and dist/runtime sentinels are completely untouched
  assert.equal(fs.readFileSync(decoyTargetSentinel, "utf8"), "decoy-target-intact\n");
  assert.equal(fs.readFileSync(decoyDistJsSentinel, "utf8"), "export const decoy = 'intact';\n");
  assert.equal(fs.readFileSync(decoyRuntimeSentinel, "utf8"), "export const decoyRuntime = true;\n");
  assert.ok(!fs.existsSync(path.join(decoy.mobileDir, "target", "amu-mobile", "app.generated.kotoba")));
});

test("CLI subprocess negative controls: over-limit tables (257 and 300 entries) fail closed across routes, aliases, and hostSide while preserving target/amu-mobile", () => {
  const fixture = createCliFixture("cli-overlimit");
  const targetDir = path.join(fixture.mobileDir, "target", "amu-mobile");
  const sentinelPath = path.join(targetDir, "preexisting-keep.txt");

  for (const tableKey of ["routes", "aliases", "hostSide"] as const) {
    for (const overCount of [257, 300]) {
      const sentinelContent = `preserve-target-${tableKey}-${overCount}\n`;
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(sentinelPath, sentinelContent, "utf8");

      const expectedChunks = Math.ceil(overCount / CHUNK_ENTRIES);
      const counts = { routes: EXPECTED_ROUTE_COUNT, aliases: 2, hostSide: 2 };
      counts[tableKey] = overCount;
      fixture.writeCommandTables(JSON.stringify(makeCommandTablesPayload(counts)));

      const res = fixture.runCli();
      assert.notEqual(res.status, 0, `${tableKey}=${overCount} must exit non-zero`);
      assert.match(res.stderr, /mobile Amu build:/);
      assert.match(res.stderr, new RegExp(`"${tableKey}"`));
      assert.match(res.stderr, new RegExp(`${expectedChunks} chunks`));
      assert.match(res.stderr, /MAX_CHUNKS=32/);
      assert.match(res.stderr, /\b32\b/);
      assert.ok(
        !fs.existsSync(fixture.compilerMarkerPath),
        `compiler must not run when ${tableKey}=${overCount} exceeds MAX_CHUNKS`,
      );
      assert.ok(
        fs.existsSync(sentinelPath),
        `target/amu-mobile sentinel must survive over-limit rejection for ${tableKey}=${overCount}`,
      );
      assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelContent);
    }
  }
});

test("CLI subprocess guardrails: routes.length, sha256 mismatch, non-array tables, and missing placeholder fail closed while preserving target/amu-mobile", () => {
  const fixture = createCliFixture("cli-guardrails");
  const targetDir = path.join(fixture.mobileDir, "target", "amu-mobile");
  const sentinelPath = path.join(targetDir, "preexisting-keep.txt");
  const sentinelContent = "preserve-target-guardrails\n";
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(sentinelPath, sentinelContent, "utf8");

  // 1. routes.length !== 211 (210 entries)
  fixture.writeCommandTables(JSON.stringify(makeCommandTablesPayload({ routes: 210, aliases: 1, hostSide: 1 })));
  let res = fixture.runCli();
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /does not match its pinned source schema/);
  assert.ok(!fs.existsSync(fixture.compilerMarkerPath));
  assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelContent);

  // 2. sha256 mismatch
  const validRaw = JSON.stringify(makeCommandTablesPayload({ routes: EXPECTED_ROUTE_COUNT, aliases: 1, hostSide: 1 }));
  fixture.writeCommandTables(validRaw, { sha256: "f".repeat(64) });
  res = fixture.runCli();
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /does not match its pinned source schema/);
  assert.ok(!fs.existsSync(fixture.compilerMarkerPath));
  assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelContent);

  // 3. non-array aliases and non-array hostSide
  for (const badKey of ["aliases", "hostSide"] as const) {
    const mutated = makeCommandTablesPayload({ routes: EXPECTED_ROUTE_COUNT, aliases: 1, hostSide: 1 }) as unknown as Record<string, unknown>;
    mutated[badKey] = { not: "an-array" };
    fixture.writeCommandTables(JSON.stringify(mutated));
    res = fixture.runCli();
    assert.notEqual(res.status, 0);
    assert.match(res.stderr, /does not match its pinned source schema/);
    assert.ok(!fs.existsSync(fixture.compilerMarkerPath));
    assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelContent);
  }

  // 4. missing __COMMAND_TABLES__ placeholder
  fixture.writeCommandTables(validRaw);
  fixture.writeGuestTemplate("(ns cloud.itonami.mobile.app)\n(defn embedded-command-tables [] :document (document-map))\n");
  res = fixture.runCli();
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /__COMMAND_TABLES__/);
  assert.ok(!fs.existsSync(fixture.compilerMarkerPath));
  assert.equal(fs.readFileSync(sentinelPath, "utf8"), sentinelContent);
});
