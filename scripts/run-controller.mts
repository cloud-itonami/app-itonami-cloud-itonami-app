#!/usr/bin/env node
// Launch the packaged Murakumo JVM controller with an explicit data directory
// and JAVA_HOME. Preserves the contract previously provided by run-controller.sh.

import { spawn } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface ControllerLaunchSpec {
  command: string;
  args: string[];
  cwd: string;
  env: NodeJS.ProcessEnv;
}

export interface ControllerLaunchOptions {
  env?: NodeJS.ProcessEnv;
  scriptDir?: string;
}

function requireNonEmptyEnv(env: NodeJS.ProcessEnv, key: string, message: string): string {
  const value = env[key];
  if (!value || value.length === 0) {
    throw new Error(`${key}: ${message}`);
  }
  return value;
}

export function resolveControllerLaunch(options: ControllerLaunchOptions = {}): ControllerLaunchSpec {
  const env = options.env ?? process.env;
  const scriptDir = options.scriptDir ?? path.dirname(fileURLToPath(import.meta.url));

  requireNonEmptyEnv(env, "CLOUD_ITONAMI_DATA_DIR", "Set a dedicated controller data directory");
  const javaHome = requireNonEmptyEnv(env, "JAVA_HOME", "Set JAVA_HOME on the controller host");

  const classpathFile = path.join(scriptDir, "classpath.txt");
  if (!existsSync(classpathFile)) {
    throw new Error(`classpath.txt not found in ${scriptDir}`);
  }
  const classpath = readFileSync(classpathFile, "utf8").replace(/(?:\r?\n)+$/u, "");
  if (classpath.length === 0) {
    throw new Error(`classpath.txt is empty in ${scriptDir}`);
  }

  return {
    command: path.join(javaHome, "bin", "java"),
    args: ["-Xmx2g", "-cp", classpath, "clojure.main", "-m", "cloud.itonami.app.controller-entry"],
    cwd: scriptDir,
    env,
  };
}

function signalExitCode(signal: NodeJS.Signals): number {
  const signals = os.constants.signals as Record<string, number | undefined>;
  const num = signals[signal];
  return typeof num === "number" ? 128 + num : 1;
}

export function runController(options: ControllerLaunchOptions = {}): Promise<number> {
  let spec: ControllerLaunchSpec;
  try {
    spec = resolveControllerLaunch(options);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`run-controller: ${message}\n`);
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
      process.stderr.write(`run-controller: failed to execute ${spec.command}: ${err.message}\n`);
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
  const exitCode = await runController();
  process.exit(exitCode);
}
