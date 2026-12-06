/**
 * route-ledger.json: every route the server serves that no OSDK action binds
 * yet, with the gate it is served under. Checked in so that a new route, a
 * removed route, or a route whose authority changed shows up as a reviewed
 * diff instead of passing silently.
 *
 *   node ledger.mts          # exit 1 when the ledger is stale (CI)
 *   node ledger.mts --write  # rewrite it from the current implementation
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ACTION_BINDINGS, SERVER_FILE } from "./bindings.mts";
import { readImplementation, routeKey, type Implementation } from "./implementation.mts";

export const LEDGER_PATH = join(import.meta.dirname, "route-ledger.json");

export interface RouteLedger {
  readonly generatedFrom: string;
  readonly counts: { readonly routes: number; readonly modeled: number; readonly unmodeled: number };
  readonly unmodeled: Readonly<Record<string, string>>;
}

export function boundRouteKeys(): Set<string> {
  return new Set(Object.values(ACTION_BINDINGS).flatMap((b) => b.routes.map(routeKey)));
}

export function expectedLedger(impl: Implementation): RouteLedger {
  const bound = boundRouteKeys();
  // A method+template can appear in more than one cond clause (route-scan reads
  // them all). The first clause wins at runtime, so a second one with another
  // gate is either a regex subtlety or dead code; both gates are recorded so a
  // reviewer sees the disagreement rather than whichever was read last.
  const gates = new Map<string, Set<string>>();
  for (const r of impl.routes) {
    if (bound.has(routeKey(r))) continue;
    gates.set(routeKey(r), (gates.get(routeKey(r)) ?? new Set()).add(r.gate));
  }
  const unmodeled = Object.fromEntries(
    [...gates]
      .map(([key, set]) => [key, [...set].join("|")] as const)
      .sort(([a], [b]) => a.localeCompare(b)),
  );
  const total = new Set(impl.routes.map(routeKey)).size;
  return {
    generatedFrom: `${SERVER_FILE} via cloud.itonami.app.route-scan`,
    counts: { routes: total, modeled: total - Object.keys(unmodeled).length, unmodeled: Object.keys(unmodeled).length },
    unmodeled,
  };
}

export const renderLedger = (ledger: RouteLedger) => `${JSON.stringify(ledger, null, 2)}\n`;

if (import.meta.main) {
  const text = renderLedger(expectedLedger(readImplementation()));
  if (process.argv.includes("--write")) {
    await writeFile(LEDGER_PATH, text);
    console.log(`wrote ${LEDGER_PATH}`);
  } else {
    const current = await readFile(LEDGER_PATH, "utf8").catch(() => "");
    if (current !== text) {
      console.error("STALE: route-ledger.json does not match the routes server.cljk serves. Run `pnpm run ledger:sync` and review the diff.");
      process.exit(1);
    }
    console.log("route-ledger.json is current");
  }
}
