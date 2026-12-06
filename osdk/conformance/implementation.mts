import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { FACTS, SERVER_FILE, type Gate } from "./bindings.mts";

export interface ImplementedRoute {
  readonly method: string;
  readonly template: string;
  readonly gate: Gate;
  readonly params: readonly string[];
}

export interface Implementation {
  readonly routes: readonly ImplementedRoute[];
  readonly facts: Readonly<Record<string, unknown>>;
}

const conformanceDir = import.meta.dirname;
const repoRoot = join(conformanceDir, "..", "..");

export const routeKey = (r: { method: string; template: string }) => `${r.method} ${r.template}`;

/**
 * Run extract.cljs (the app's own route-scan, plus literal reads of the
 * definitions FACTS names) and return what the implementation does now.
 * Needs the repository root's `npm ci` for nbb.
 */
export function readImplementation(): Implementation {
  const nbb = join(repoRoot, "node_modules", ".bin", "nbb");
  if (!existsSync(nbb)) {
    throw new Error(`CONFORMANCE_NEEDS_NBB: run \`npm ci\` at the repository root (${nbb} missing)`);
  }
  const request = JSON.stringify({ root: repoRoot, server: SERVER_FILE, facts: FACTS });
  const stdout = execFileSync(nbb, ["extract.cljs", request], {
    cwd: conformanceDir,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  return JSON.parse(stdout) as Implementation;
}
