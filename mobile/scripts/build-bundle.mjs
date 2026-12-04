#!/usr/bin/env node
// Build the mobile document and its Amu/Kotoba guest without a Clojure or
// Shadow CLJS build. The compiler and runtime are supplied by one pinned Amu
// checkout, so the emitted guest and its host use the same runtime revision.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const defaultHere = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// The guest admits at most 32 items per vector and parses a long string very
// slowly, so each table is embedded as a vector of short JSON-array chunks.
export const CHUNK_ENTRIES = 8;
export const MAX_CHUNKS = 32;
export const MAX_TABLE_ENTRIES = CHUNK_ENTRIES * MAX_CHUNKS;
export const EXPECTED_ROUTE_COUNT = 211;
export const PINNED_COMMANDS_REPOSITORY = "cloud-itonami/cloud-itonami-commands";

class BuildBundleError extends Error {
  constructor(message, exitCode = 1) {
    super(message);
    this.name = "BuildBundleError";
    this.exitCode = exitCode;
  }
}

function fail(message, exitCode = 1) {
  throw new BuildBundleError(message, exitCode);
}

export function parseLockFile(content) {
  return Object.fromEntries(
    content
      .trim()
      .split(/\r?\n/u)
      .filter((line) => line.length > 0)
      .map((line) => {
        const index = line.indexOf("=");
        return index === -1 ? [line, ""] : [line.slice(0, index), line.slice(index + 1)];
      }),
  );
}

function assertTableChunkLimit(entries, tableName = "command table") {
  if (!Array.isArray(entries)) {
    fail(`${tableName} must be an array`);
  }
  const requiredChunks = Math.ceil(entries.length / CHUNK_ENTRIES);
  if (requiredChunks > MAX_CHUNKS) {
    const label = tableName === "command table" ? tableName : `command table "${tableName}"`;
    fail(
      `${label} needs ${requiredChunks} chunks (${entries.length} entries); `
      + `the guest admits at most ${MAX_CHUNKS} chunks (MAX_CHUNKS=${MAX_CHUNKS}, max ${MAX_TABLE_ENTRIES} entries)`,
    );
  }
  return requiredChunks;
}

export function chunkedTable(entries, tableName = "command table") {
  assertTableChunkLimit(entries, tableName);
  const chunks = [];
  for (let i = 0; i < entries.length; i += CHUNK_ENTRIES) {
    chunks.push(JSON.stringify(JSON.stringify(entries.slice(i, i + CHUNK_ENTRIES))));
  }
  return chunks.length === 0
    ? "(document-vector)"
    : `(document-vector ${chunks.map((c) => `(document-string ${c})`).join(" ")})`;
}

export function validateCommandTables(commandTablesSource, commandLock, options = {}) {
  const { expectedRouteCount = EXPECTED_ROUTE_COUNT } = options;
  if (typeof commandTablesSource !== "string") {
    fail("mobile/data/command-tables.json does not match its pinned source schema");
  }
  let commandTables;
  try {
    commandTables = JSON.parse(commandTablesSource);
  } catch (error) {
    fail(`mobile/data/command-tables.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (
    !commandTables
    || typeof commandTables !== "object"
    || Array.isArray(commandTables)
    || commandTables?.source?.repository !== commandLock?.repository
    || commandLock?.repository !== PINNED_COMMANDS_REPOSITORY
    || commandTables?.source?.revision !== commandLock?.revision
    || createHash("sha256").update(commandTablesSource).digest("hex") !== commandLock?.sha256
    || !Array.isArray(commandTables?.routes)
    || !Array.isArray(commandTables?.aliases)
    || !Array.isArray(commandTables?.hostSide)
  ) {
    fail("mobile/data/command-tables.json does not match its pinned source schema");
  }

  assertTableChunkLimit(commandTables.routes, "routes");
  assertTableChunkLimit(commandTables.aliases, "aliases");
  assertTableChunkLimit(commandTables.hostSide, "hostSide");

  if (expectedRouteCount !== null && commandTables.routes.length !== expectedRouteCount) {
    fail("mobile/data/command-tables.json does not match its pinned source schema");
  }

  return commandTables;
}

export function buildGuestSource(guestTemplate, commandTables) {
  if (typeof guestTemplate !== "string" || guestTemplate.split("__COMMAND_TABLES__").length !== 2) {
    fail("Kotoba guest must contain exactly one __COMMAND_TABLES__ insertion point");
  }
  if (!commandTables || typeof commandTables !== "object" || Array.isArray(commandTables)) {
    fail("command tables payload must be an object");
  }
  return guestTemplate.replace("__COMMAND_TABLES__", () =>
    `(document-map :routes ${chunkedTable(commandTables.routes, "routes")} `
    + `:aliases ${chunkedTable(commandTables.aliases, "aliases")} `
    + `:host-side ${chunkedTable(commandTables.hostSide, "hostSide")})`);
}

export function runBuild(options = {}) {
  const env = options.env ?? process.env;
  const here = path.resolve(options.mobileDir ?? env.MOBILE_BUNDLE_DIR ?? defaultHere);
  const dist = path.join(here, "dist");
  const target = path.join(here, "target", "amu-mobile");
  const expectedRevision = fs.readFileSync(path.join(here, "amu.lock"), "utf8").trim();
  const commandLock = parseLockFile(fs.readFileSync(path.join(here, "commands.lock"), "utf8"));
  const engineLock = parseLockFile(fs.readFileSync(path.join(here, "engine.lock"), "utf8"));
  const amuRoot = env.AMU_ROOT;
  const engineRoot = env.KBB_ENGINE_ROOT;
  const apiBase = env.MOBILE_API_BASE
    ?? "https://cloud-itonami-app-edge.04-feasts-minded.workers.dev";

  if (!amuRoot) fail("set AMU_ROOT to the checkout of the commit in mobile/amu.lock");
  if (!fs.existsSync(path.join(amuRoot, "bin", "amu"))) {
    fail(`AMU_ROOT does not contain bin/amu: ${amuRoot}`);
  }

  const revision = spawnSync("git", ["-C", amuRoot, "rev-parse", "HEAD"], { encoding: "utf8" });
  if (revision.status !== 0) {
    fail(`cannot read the Amu checkout revision: ${revision.stderr.trim()}`);
  }
  const actualRevision = revision.stdout.trim();
  if (actualRevision !== expectedRevision) {
    fail(`Amu revision mismatch: expected ${expectedRevision}, got ${actualRevision || "unknown"}`);
  }

  if (!engineRoot) fail("set KBB_ENGINE_ROOT to the checkout pinned in mobile/engine.lock");
  const engineRevision = spawnSync("git", ["-C", engineRoot, "rev-parse", "HEAD"], { encoding: "utf8" });
  if (engineRevision.status !== 0) {
    fail(`cannot read the KBB engine checkout revision: ${engineRevision.stderr.trim()}`);
  }
  if (engineRevision.stdout.trim() !== engineLock.revision) {
    fail(`KBB engine revision mismatch: expected ${engineLock.revision}, got ${engineRevision.stdout.trim()}`);
  }
  const engineCli = path.join(engineRoot, engineLock.path);
  if (!fs.existsSync(engineCli)) fail(`KBB engine CLI is missing: ${engineCli}`);

  const commandTablesPath = path.join(here, "data", "command-tables.json");
  const commandTablesSource = fs.readFileSync(commandTablesPath, "utf8");
  const commandTables = validateCommandTables(commandTablesSource, commandLock);
  const guestTemplate = fs.readFileSync(
    path.join(here, "src/cloud/itonami/mobile/app.kotoba"), "utf8");
  const guestSource = buildGuestSource(guestTemplate, commandTables);

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  const output = path.join(target, "app.mjs");
  const generatedSource = path.join(target, "app.generated.kotoba");
  fs.writeFileSync(generatedSource, guestSource);
  const compiler = spawnSync(process.execPath, [
    path.join(amuRoot, "bin", "amu"), "compile",
    generatedSource,
    "--target", "js-kotoba-v1", "--jvm-free", "--output", output,
  ], { encoding: "utf8", env: { ...env, KBB_ENGINE: engineCli } });
  if (compiler.stdout) process.stdout.write(compiler.stdout);
  if (compiler.stderr) process.stderr.write(compiler.stderr);
  if (compiler.status !== 0) {
    fail(`Amu compiler exited with status ${compiler.status ?? 1}`, compiler.status ?? 1);
  }

  for (const artifact of [output, `${output}.manifest.edn`, `${output}.manifest.json`, `${output}.provenance.edn`]) {
    if (!fs.existsSync(artifact)) fail(`compiler did not write ${artifact}`);
  }

  const jsDist = path.join(dist, "js");
  const runtimeDist = path.join(dist, "runtime");
  fs.rmSync(jsDist, { recursive: true, force: true });
  fs.rmSync(runtimeDist, { recursive: true, force: true });
  fs.mkdirSync(jsDist, { recursive: true });
  fs.mkdirSync(runtimeDist, { recursive: true });
  fs.copyFileSync(output, path.join(jsDist, "app.mjs"));
  fs.copyFileSync(path.join(amuRoot, "runtime/browser-host.mjs"),
    path.join(runtimeDist, "browser-host.mjs"));

  const hostSource = fs.readFileSync(path.join(here, "src/main.mjs"), "utf8");
  if (!hostSource.includes("__MOBILE_API_BASE__")) fail("mobile host API placeholder is missing");
  fs.writeFileSync(path.join(jsDist, "main.js"),
    hostSource.replaceAll("__MOBILE_API_BASE__", JSON.stringify(apiBase)));
  const hostCheck = spawnSync(process.execPath, ["--check", path.join(jsDist, "main.js")], { encoding: "utf8" });
  if (hostCheck.stdout) process.stdout.write(hostCheck.stdout);
  if (hostCheck.stderr) process.stderr.write(hostCheck.stderr);
  if (hostCheck.status !== 0) {
    fail(`host syntax check exited with status ${hostCheck.status ?? 1}`, hostCheck.status ?? 1);
  }

  const indexPath = path.join(dist, "index.html");
  let index = fs.readFileSync(indexPath, "utf8");
  index = index.replace(/<script\s+src="js\/main\.js"\s+defer="defer"><\/script>/,
    '<script type="module" src="js/main.js"></script>');
  if (!index.includes('<script type="module" src="js/main.js"></script>')) {
    fail("dist/index.html must contain the generated module entry script");
  }
  fs.writeFileSync(indexPath, index);

  console.log(`Amu/Kotoba mobile bundle built from ${expectedRevision}`);
  return { expectedRevision, generatedSource, output };
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
  }
}

if (isDirectExecution()) {
  try {
    runBuild();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`mobile Amu build: ${message}`);
    const exitCode = error instanceof BuildBundleError && Number.isInteger(error.exitCode)
      ? error.exitCode
      : 1;
    process.exit(exitCode);
  }
}
