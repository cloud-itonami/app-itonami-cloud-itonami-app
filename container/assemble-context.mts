#!/usr/bin/env node
// Assemble the container build context for the itonami agent image (JUN-77).
// Stages app + cli + kbb engine repos at their sibling layout so the scripts'
// relative references (../../kotoba-lang/*) keep resolving.
// Usage: node container/assemble-context.mts [context-dir]

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, realpathSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const REQUIRED_REPOS: ReadonlyArray<readonly [string, string]> = [
  ["cloud-itonami/cloud-itonami-app", "cloud-itonami/cloud-itonami-app"],
  ["cloud-itonami/cloud-itonami-cli", "cloud-itonami/cloud-itonami-cli"],
  ["kotoba-lang/kotoba", "kotoba-lang/kotoba"],
  ["kotoba-lang/org-babashka-nbb", "kotoba-lang/org-babashka-nbb"],
];

// kbb stdlib siblings (measured 2026-10-18: absent siblings print
// "NOT on the classpath: stdlib sibling not checked out" warnings at runtime)
export const OPTIONAL_STDLIB_LIBS: readonly string[] = [
  "process",
  "bytes",
  "json",
  "http",
  "pprint",
  "error",
  "coll",
  "fs",
  "io",
  "spec",
  "test",
  "text",
  "edn",
];

export const RSYNC_EXCLUDES: readonly string[] = [
  ".git",
  "node_modules",
  "target",
  "data",
  ".nbb",
  ".cpcache",
];

export interface CommandResult {
  status: number | null;
  stdout: string;
  stderr: string;
  error?: Error;
}

export type CommandRunner = (command: string, args: readonly string[]) => CommandResult;

export interface AssembleContextOptions {
  argv?: readonly string[];
  env?: NodeJS.ProcessEnv;
  hereDir?: string;
  runCommand?: CommandRunner;
  writeStdout?: (chunk: string) => void;
  writeStderr?: (chunk: string) => void;
}

export interface AssembleContextSummary {
  ghRoot: string;
  outDir: string;
  syncedRepos: string[];
}

function defaultRunCommand(command: string, args: readonly string[]): CommandResult {
  const res = spawnSync(command, [...args], { encoding: "utf8" });
  return {
    status: res.status,
    stdout: res.stdout ?? "",
    stderr: res.stderr ?? "",
    error: res.error,
  };
}

function usageText(): string {
  return "Usage: node container/assemble-context.mts [context-dir]\n";
}

function isDirectory(targetPath: string): boolean {
  try {
    return statSync(targetPath).isDirectory();
  } catch {
    return false;
  }
}

export function buildRsyncArgs(srcDir: string, dstDir: string): string[] {
  const args = ["-a", "--delete"];
  for (const pattern of RSYNC_EXCLUDES) {
    args.push("--exclude", pattern);
  }
  const normalizedSrc = srcDir.endsWith(path.sep) ? srcDir : `${srcDir}${path.sep}`;
  const normalizedDst = dstDir.endsWith(path.sep) ? dstDir : `${dstDir}${path.sep}`;
  args.push(normalizedSrc, normalizedDst);
  return args;
}

export function assembleContext(options: AssembleContextOptions = {}): {
  exitCode: number;
  summary?: AssembleContextSummary;
} {
  const argv = options.argv ?? process.argv.slice(2);
  const env = options.env ?? process.env;
  const hereDir = options.hereDir ?? path.dirname(fileURLToPath(import.meta.url));
  const runCommand = options.runCommand ?? defaultRunCommand;
  const writeStdout = options.writeStdout ?? ((chunk: string) => process.stdout.write(chunk));
  const writeStderr = options.writeStderr ?? ((chunk: string) => process.stderr.write(chunk));

  if (argv.includes("-h") || argv.includes("--help")) {
    writeStderr(usageText());
    return { exitCode: 0 };
  }

  for (const arg of argv) {
    if (arg.startsWith("-")) {
      writeStderr(`assemble-context: unknown option: ${arg}\n${usageText()}`);
      return { exitCode: 2 };
    }
  }

  if (argv.length > 1) {
    writeStderr(`assemble-context: unexpected extra argument: ${argv[1]}\n${usageText()}`);
    return { exitCode: 2 };
  }

  const homeDir = env.HOME && env.HOME.length > 0 ? env.HOME : os.homedir();
  const ghRoot = env.GH && env.GH.length > 0 ? env.GH : path.join(homeDir, "github");
  const outDir = argv[0] && argv[0].length > 0 ? argv[0] : path.join(hereDir, "context");

  for (const [srcRel] of REQUIRED_REPOS) {
    const srcAbs = path.join(ghRoot, srcRel);
    if (!existsSync(srcAbs) || !isDirectory(srcAbs)) {
      writeStderr(`assemble-context: required repository directory not found: ${srcAbs}\n`);
      return { exitCode: 1 };
    }
  }

  mkdirSync(path.join(outDir, "cloud-itonami"), { recursive: true });
  mkdirSync(path.join(outDir, "kotoba-lang"), { recursive: true });

  const syncedRepos: string[] = [];

  const syncRepo = (srcAbs: string, dstAbs: string): number => {
    const res = runCommand("rsync", buildRsyncArgs(srcAbs, dstAbs));
    if (res.stdout) writeStdout(res.stdout);
    if (res.stderr) writeStderr(res.stderr);
    if (res.error) {
      writeStderr(`assemble-context: failed to execute rsync: ${res.error.message}\n`);
      return 1;
    }
    if (res.status !== 0) {
      return res.status ?? 1;
    }
    syncedRepos.push(dstAbs);
    return 0;
  };

  for (const [srcRel, dstRel] of REQUIRED_REPOS) {
    const status = syncRepo(path.join(ghRoot, srcRel), path.join(outDir, dstRel));
    if (status !== 0) return { exitCode: status };
  }

  for (const lib of OPTIONAL_STDLIB_LIBS) {
    const srcAbs = path.join(ghRoot, "kotoba-lang", lib);
    if (isDirectory(srcAbs)) {
      const status = syncRepo(srcAbs, path.join(outDir, "kotoba-lang", lib));
      if (status !== 0) return { exitCode: status };
    }
  }

  writeStdout(`context assembled: ${outDir}\n`);
  const duRes = runCommand("du", ["-sh", outDir]);
  if (duRes.stdout) writeStdout(duRes.stdout);
  if (duRes.stderr) writeStderr(duRes.stderr);
  if (duRes.error) {
    writeStderr(`assemble-context: failed to execute du: ${duRes.error.message}\n`);
    return { exitCode: 1 };
  }
  if (duRes.status !== 0) {
    return { exitCode: duRes.status ?? 1 };
  }

  return {
    exitCode: 0,
    summary: { ghRoot, outDir, syncedRepos },
  };
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return realpathSync(path.resolve(entry)) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return path.resolve(entry) === fileURLToPath(import.meta.url);
  }
}

if (isMainModule()) {
  const { exitCode } = assembleContext();
  process.exit(exitCode);
}
