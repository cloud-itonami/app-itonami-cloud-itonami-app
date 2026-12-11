#!/usr/bin/env node
// itonami agent container entrypoint (JUN-77)
//   serve (default)  -> resident host (bin/cloud-itonami-server) in the foreground
//   cli <args...>    -> itonami CLI against the resident (CLOUD_ITONAMI_* env)
//   sh               -> debug shell

import { spawn } from "node:child_process";
import { realpathSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const DEFAULT_APP_DIR = "/opt/itonami/cloud-itonami/cloud-itonami-app";
export const DEFAULT_CLI_DIR = "/opt/itonami/cloud-itonami/cloud-itonami-cli";
export const DEFAULT_SHELL = "/bin/bash";

export interface EntrypointOptions {
  appDir?: string;
  cliDir?: string;
  shellPath?: string;
  env?: NodeJS.ProcessEnv;
}

export interface EntrypointCommand {
  command: string;
  args: string[];
}

export function resolveEntrypointCommand(
  argv: readonly string[],
  options: EntrypointOptions = {},
): EntrypointCommand {
  const appDir = options.appDir ?? DEFAULT_APP_DIR;
  const cliDir = options.cliDir ?? DEFAULT_CLI_DIR;
  const shellPath = options.shellPath ?? DEFAULT_SHELL;
  const mode = argv[0] && argv[0].length > 0 ? argv[0] : "serve";

  switch (mode) {
    case "serve":
      return {
        command: "kbb",
        args: ["--backend", "sci", "--classpath", `${appDir}/bin`, `${appDir}/bin/cloud-itonami-server`],
      };
    case "cli":
      return {
        command: `${cliDir}/bin/itonami`,
        args: argv.slice(1),
      };
    case "sh":
      return {
        command: shellPath,
        args: [],
      };
    default:
      return {
        command: `${cliDir}/bin/itonami`,
        args: [...argv],
      };
  }
}

export function signalExitCode(signal: NodeJS.Signals): number {
  const signals = os.constants.signals as Record<string, number | undefined>;
  const num = signals[signal];
  return typeof num === "number" ? 128 + num : 1;
}

export function runEntrypoint(
  argv: readonly string[] = process.argv.slice(2),
  options: EntrypointOptions = {},
): Promise<number> {
  const { command, args } = resolveEntrypointCommand(argv, options);

  return new Promise<number>((resolve) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      env: options.env ?? process.env,
    });

    const forwardedSignals: readonly NodeJS.Signals[] = ["SIGINT", "SIGTERM", "SIGHUP"];
    const handlers = new Map<NodeJS.Signals, () => void>();
    for (const sig of forwardedSignals) {
      const handler = () => {
        if (!child.killed) {
          child.kill(sig);
        }
      };
      handlers.set(sig, handler);
      process.on(sig, handler);
    }

    const cleanup = () => {
      for (const [sig, handler] of handlers) {
        process.off(sig, handler);
      }
    };

    child.once("error", (err: NodeJS.ErrnoException) => {
      cleanup();
      process.stderr.write(`entrypoint: failed to execute ${command}: ${err.message}\n`);
      if (err.code === "ENOENT") {
        resolve(127);
      } else if (err.code === "EACCES") {
        resolve(126);
      } else {
        resolve(1);
      }
    });

    child.once("exit", (code, signal) => {
      cleanup();
      if (signal) {
        resolve(signalExitCode(signal));
      } else {
        resolve(code ?? 1);
      }
    });
  });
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
  const exitCode = await runEntrypoint();
  process.exit(exitCode);
}
