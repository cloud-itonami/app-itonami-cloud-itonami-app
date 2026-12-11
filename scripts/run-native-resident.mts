#!/usr/bin/env node
// Launch the immutable native resident release with explicit release/data/Java
// paths and a scoped Murakumo credential file. Never forwards OPENROUTER_API_KEY.

import { spawn } from "node:child_process";
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface NativeResidentLaunchSpec {
  command: string;
  args: string[];
  cwd: string;
  env: NodeJS.ProcessEnv;
}

export interface NativeResidentLaunchOptions {
  env?: NodeJS.ProcessEnv;
  nodeExecPath?: string;
}

function requireNonEmptyEnv(env: NodeJS.ProcessEnv, key: string, message: string): string {
  const value = env[key];
  if (!value || value.length === 0) {
    throw new Error(`${key}: ${message}`);
  }
  return value;
}

export function resolveNativeResidentLaunch(
  options: NativeResidentLaunchOptions = {},
): NativeResidentLaunchSpec {
  const sourceEnv = options.env ?? process.env;

  const releaseDir = requireNonEmptyEnv(
    sourceEnv,
    "CLOUD_ITONAMI_NATIVE_RELEASE",
    "Set the immutable native release directory",
  );
  requireNonEmptyEnv(sourceEnv, "CLOUD_ITONAMI_DATA_DIR", "Set the existing owner data directory");
  requireNonEmptyEnv(sourceEnv, "JAVA_HOME", "Set JAVA_HOME");
  const keyFile = requireNonEmptyEnv(
    sourceEnv,
    "ITONAMI_MURAKUMO_KEY_FILE",
    "Set the existing scoped Murakumo credential path",
  );

  let releaseIsDir = false;
  try {
    releaseIsDir = statSync(releaseDir).isDirectory();
  } catch {
    releaseIsDir = false;
  }
  if (!releaseIsDir) {
    throw new Error(`CLOUD_ITONAMI_NATIVE_RELEASE directory not found: ${releaseDir}`);
  }

  const controllerEntry = path.join(releaseDir, "run-controller.mts");
  if (!existsSync(controllerEntry)) {
    throw new Error(`run-controller.mts not found in release directory: ${releaseDir}`);
  }

  let murakumoKey: string;
  try {
    murakumoKey = readFileSync(keyFile, "utf8").replace(/(?:\r?\n)+$/u, "");
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code ?? "ERR";
    throw new Error(`Failed to read ITONAMI_MURAKUMO_KEY_FILE (${code}): ${keyFile}`);
  }

  const childEnv: NodeJS.ProcessEnv = { ...sourceEnv };
  delete childEnv.OPENROUTER_API_KEY;
  childEnv.MURAKUMO_API_KEY = murakumoKey;

  return {
    command: options.nodeExecPath ?? process.execPath,
    args: [controllerEntry],
    cwd: releaseDir,
    env: childEnv,
  };
}

function signalExitCode(signal: NodeJS.Signals): number {
  const signals = os.constants.signals as Record<string, number | undefined>;
  const num = signals[signal];
  return typeof num === "number" ? 128 + num : 1;
}

export function runNativeResident(options: NativeResidentLaunchOptions = {}): Promise<number> {
  let spec: NativeResidentLaunchSpec;
  try {
    spec = resolveNativeResidentLaunch(options);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`run-native-resident: ${message}\n`);
    return Promise.resolve(1);
  }

  return new Promise<number>((resolve) => {
    const child = spawn(spec.command, spec.args, {
      cwd: spec.cwd,
      env: spec.env,
      stdio: "inherit",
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
      process.stderr.write(`run-native-resident: failed to execute ${spec.command}: ${err.message}\n`);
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
  const exitCode = await runNativeResident();
  process.exit(exitCode);
}
