import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";

import {
  OPTIONAL_STDLIB_LIBS,
  REQUIRED_REPOS,
  RSYNC_EXCLUDES,
  assembleContext,
  buildRsyncArgs,
} from "../container/assemble-context.mts";
import {
  DEFAULT_APP_DIR,
  DEFAULT_CLI_DIR,
  DEFAULT_SHELL,
  resolveEntrypointCommand,
  runEntrypoint,
} from "../container/entrypoint.mts";
import { resolveControllerLaunch } from "../scripts/run-controller.mts";
import { resolveNativeResidentLaunch } from "../scripts/run-native-resident.mts";
import {
  classifyCodesignDisplay,
  findLatestBundleArtifact,
  parseVerifyArgs,
  runVerifyMacosBundle,
  type CommandResult,
  type CommandRunner,
} from "../scripts/verify-macos-bundle.mts";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tempDirs: string[] = [];

after(() => {
  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `itonami-zero-sh-${prefix}-`));
  tempDirs.push(dir);
  return dir;
}

function writeExecutable(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, { encoding: "utf8", mode: 0o755 });
  fs.chmodSync(filePath, 0o755);
}

// ============================================================================
// 0. Canonical Zero-.sh repository invariants
// ============================================================================

test("repository has zero tracked .sh files and all 5 migrated .mts scripts are executable", () => {
  const lsRes = spawnSync("git", ["ls-files", "*.sh"], { cwd: repoRoot, encoding: "utf8" });
  assert.equal(lsRes.status, 0, `git ls-files failed: ${lsRes.stderr}`);
  const shFiles = lsRes.stdout.trim().split("\n").filter(Boolean);
  assert.deepEqual(shFiles, [], `expected 0 tracked .sh files, found: ${shFiles.join(", ")}`);

  const migrated = [
    "container/assemble-context.mts",
    "container/entrypoint.mts",
    "scripts/run-controller.mts",
    "scripts/run-native-resident.mts",
    "scripts/verify-macos-bundle.mts",
  ];
  for (const rel of migrated) {
    const abs = path.join(repoRoot, rel);
    assert.ok(fs.existsSync(abs), `missing migrated script: ${rel}`);
    const st = fs.statSync(abs);
    assert.ok((st.mode & 0o111) !== 0, `migrated script is not executable: ${rel}`);
    const firstLine = fs.readFileSync(abs, "utf8").split("\n")[0];
    assert.equal(firstLine, "#!/usr/bin/env node", `expected Node shebang in ${rel}`);
  }
});

test("Containerfile and package-controller.py reference migrated .mts entrypoints with Node 24 image", () => {
  const containerfile = fs.readFileSync(path.join(repoRoot, "container/Containerfile"), "utf8");
  assert.match(containerfile, /^FROM docker\.io\/library\/node:24-bookworm-slim$/m);
  assert.match(containerfile, /^COPY entrypoint\.mts \/usr\/local\/bin\/entrypoint\.mts$/m);
  assert.match(containerfile, /^ENTRYPOINT \["node", "\/usr\/local\/bin\/entrypoint\.mts"\]$/m);
  assert.doesNotMatch(containerfile, /entrypoint\.sh|assemble-context\.sh/);

  const packager = fs.readFileSync(path.join(repoRoot, "scripts/package-controller.py"), "utf8");
  assert.match(packager, /run-controller\.mts/);
  assert.doesNotMatch(packager, /run-controller\.sh/);
});

// ============================================================================
// 1. container/assemble-context.mts
// ============================================================================

test("assemble-context.mts builds exact rsync exclude list and syncs required + present optional repos", () => {
  const args = buildRsyncArgs("/src/repo", "/dst/repo");
  assert.equal(args[0], "-a");
  assert.equal(args[1], "--delete");
  for (const excluded of RSYNC_EXCLUDES) {
    const idx = args.indexOf(excluded);
    assert.ok(idx > 1 && args[idx - 1] === "--exclude", `missing --exclude ${excluded}`);
  }
  assert.equal(args[args.length - 2], `/src/repo${path.sep}`);
  assert.equal(args[args.length - 1], `/dst/repo${path.sep}`);

  const ghRoot = makeTempDir("gh");
  const outDir = path.join(makeTempDir("out"), "ctx");

  for (const [rel] of REQUIRED_REPOS) {
    const repoDir = path.join(ghRoot, rel);
    fs.mkdirSync(path.join(repoDir, ".git"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, "node_modules"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, "target"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, "data"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, ".nbb"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, ".cpcache"), { recursive: true });
    fs.writeFileSync(path.join(repoDir, "keep.txt"), `from ${rel}\n`);
    fs.writeFileSync(path.join(repoDir, ".git", "HEAD"), "ref: refs/heads/main\n");
    fs.writeFileSync(path.join(repoDir, "node_modules", "ignored.js"), "// skip\n");
    fs.writeFileSync(path.join(repoDir, "target", "ignored.bin"), "skip\n");
    fs.writeFileSync(path.join(repoDir, "data", "secret.key"), "skip\n");
    fs.writeFileSync(path.join(repoDir, ".nbb", "cache.edn"), "skip\n");
    fs.writeFileSync(path.join(repoDir, ".cpcache", "cp.txt"), "skip\n");
  }

  // Create two optional stdlib siblings; leave the rest absent.
  for (const lib of ["json", "fs"] as const) {
    assert.ok(OPTIONAL_STDLIB_LIBS.includes(lib));
    const libDir = path.join(ghRoot, "kotoba-lang", lib);
    fs.mkdirSync(libDir, { recursive: true });
    fs.writeFileSync(path.join(libDir, "lib.cljk"), `(ns kotoba.${lib})\n`);
  }

  // Pre-seed a stale file in outDir to confirm rsync --delete removes it.
  const staleFile = path.join(outDir, "cloud-itonami", "cloud-itonami-app", "stale.txt");
  fs.mkdirSync(path.dirname(staleFile), { recursive: true });
  fs.writeFileSync(staleFile, "must be deleted\n");

  const res = spawnSync(
    process.execPath,
    [path.join(repoRoot, "container/assemble-context.mts"), outDir],
    {
      encoding: "utf8",
      env: { ...process.env, GH: ghRoot },
    },
  );
  assert.equal(res.status, 0, `assemble-context.mts failed: ${res.stderr}`);
  assert.match(res.stdout, new RegExp(`context assembled: ${outDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));

  for (const [, dstRel] of REQUIRED_REPOS) {
    const dst = path.join(outDir, dstRel);
    assert.ok(fs.existsSync(path.join(dst, "keep.txt")), `missing synced keep.txt in ${dstRel}`);
    for (const excluded of RSYNC_EXCLUDES) {
      assert.ok(!fs.existsSync(path.join(dst, excluded)), `excluded path ${excluded} leaked into ${dstRel}`);
    }
  }
  assert.ok(!fs.existsSync(staleFile), "stale destination file must be removed by --delete");
  assert.ok(fs.existsSync(path.join(outDir, "kotoba-lang", "json", "lib.cljk")));
  assert.ok(fs.existsSync(path.join(outDir, "kotoba-lang", "fs", "lib.cljk")));
  assert.ok(!fs.existsSync(path.join(outDir, "kotoba-lang", "edn")));
});

test("assemble-context.mts negative controls: missing required repo, unknown flag, extra arg, help", () => {
  const emptyGh = makeTempDir("empty-gh");
  const outDir = path.join(makeTempDir("unused-out"), "ctx");

  let stderr = "";
  const missing = assembleContext({
    argv: [outDir],
    env: { GH: emptyGh, HOME: emptyGh },
    writeStderr: (c) => {
      stderr += c;
    },
  });
  assert.equal(missing.exitCode, 1);
  assert.match(stderr, /required repository directory not found/);
  assert.ok(!fs.existsSync(outDir), "output directory must not be created when required repo is missing");

  let flagErr = "";
  const badFlag = assembleContext({
    argv: ["--bogus"],
    writeStderr: (c) => {
      flagErr += c;
    },
  });
  assert.equal(badFlag.exitCode, 2);
  assert.match(flagErr, /unknown option: --bogus/);

  let extraErr = "";
  const extraArg = assembleContext({
    argv: ["dir1", "dir2"],
    writeStderr: (c) => {
      extraErr += c;
    },
  });
  assert.equal(extraArg.exitCode, 2);
  assert.match(extraErr, /unexpected extra argument: dir2/);

  let helpOut = "";
  const helpRes = assembleContext({
    argv: ["--help"],
    writeStderr: (c) => {
      helpOut += c;
    },
  });
  assert.equal(helpRes.exitCode, 0);
  assert.match(helpOut, /Usage: node container\/assemble-context\.mts/);
});

// ============================================================================
// 2. container/entrypoint.mts
// ============================================================================

test("entrypoint.mts resolves serve, empty, cli, sh, and default fallback identically to entrypoint.sh", () => {
  const expectedServe = {
    command: "kbb",
    args: [
      "--backend",
      "sci",
      "--classpath",
      `${DEFAULT_APP_DIR}/bin`,
      `${DEFAULT_APP_DIR}/bin/cloud-itonami-server`,
    ],
  };

  assert.deepEqual(resolveEntrypointCommand([]), expectedServe);
  assert.deepEqual(resolveEntrypointCommand([""]), expectedServe);
  assert.deepEqual(resolveEntrypointCommand(["serve"]), expectedServe);
  assert.deepEqual(resolveEntrypointCommand(["serve", "ignored"]), expectedServe);

  assert.deepEqual(resolveEntrypointCommand(["cli", "status", "--json"]), {
    command: `${DEFAULT_CLI_DIR}/bin/itonami`,
    args: ["status", "--json"],
  });
  assert.deepEqual(resolveEntrypointCommand(["cli"]), {
    command: `${DEFAULT_CLI_DIR}/bin/itonami`,
    args: [],
  });
  assert.deepEqual(resolveEntrypointCommand(["sh"]), {
    command: DEFAULT_SHELL,
    args: [],
  });
  assert.deepEqual(resolveEntrypointCommand(["commands", "--verbose"]), {
    command: `${DEFAULT_CLI_DIR}/bin/itonami`,
    args: ["commands", "--verbose"],
  });
});

test("entrypoint.mts subprocess forwards args, exit codes, and SIGTERM; missing binary exits 127", async () => {
  const binDir = makeTempDir("entrypoint-bin");
  const kbbPath = path.join(binDir, "kbb");
  writeExecutable(
    kbbPath,
    `#!${process.execPath}
const mode = process.env.STUB_KBB_MODE || "echo";
if (mode === "echo") {
  console.log(JSON.stringify(process.argv.slice(2)));
  process.exit(Number(process.env.STUB_EXIT_CODE || "0"));
}
if (mode === "sleep") {
  process.on("SIGTERM", () => {
    console.log("RECEIVED_SIGTERM");
    process.exit(0);
  });
  console.log("READY");
  setTimeout(() => process.exit(99), 15000);
}
`,
  );

  // Normal serve invocation via CLI
  const okRes = spawnSync(
    process.execPath,
    [path.join(repoRoot, "container/entrypoint.mts"), "serve"],
    {
      encoding: "utf8",
      env: { ...process.env, PATH: `${binDir}:${process.env.PATH ?? ""}` },
    },
  );
  assert.equal(okRes.status, 0, `entrypoint serve failed: ${okRes.stderr}`);
  assert.deepEqual(JSON.parse(okRes.stdout.trim()), [
    "--backend",
    "sci",
    "--classpath",
    `${DEFAULT_APP_DIR}/bin`,
    `${DEFAULT_APP_DIR}/bin/cloud-itonami-server`,
  ]);

  // Non-zero exit code propagation
  const failRes = spawnSync(
    process.execPath,
    [path.join(repoRoot, "container/entrypoint.mts")],
    {
      encoding: "utf8",
      env: { ...process.env, PATH: `${binDir}:${process.env.PATH ?? ""}`, STUB_EXIT_CODE: "42" },
    },
  );
  assert.equal(failRes.status, 42);

  // SIGTERM forwarding to child process
  const sigChild = spawn(process.execPath, [path.join(repoRoot, "container/entrypoint.mts"), "serve"], {
    env: { ...process.env, PATH: `${binDir}:${process.env.PATH ?? ""}`, STUB_KBB_MODE: "sleep" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let sigStdout = "";
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout waiting for entrypoint SIGTERM test")), 10000);
    sigChild.stdout.on("data", (chunk: Buffer) => {
      sigStdout += chunk.toString("utf8");
      if (sigStdout.includes("READY")) {
        sigChild.kill("SIGTERM");
      }
    });
    sigChild.once("exit", (code) => {
      clearTimeout(timer);
      try {
        assert.equal(code, 0);
        assert.match(sigStdout, /RECEIVED_SIGTERM/);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  });

  // Negative control: ENOENT exits 127
  const enoentCode = await runEntrypoint(["cli", "status"], {
    cliDir: path.join(binDir, "nonexistent-cli"),
  });
  assert.equal(enoentCode, 127);
});

// ============================================================================
// 3 & 4. scripts/run-controller.mts and scripts/run-native-resident.mts
// ============================================================================

test("run-controller.mts validates env/classpath and launches JVM with exact flags", () => {
  const releaseDir = makeTempDir("controller-release");
  const javaHome = makeTempDir("fake-java-home");
  fs.writeFileSync(path.join(releaseDir, "classpath.txt"), "classpath/0:classpath/1.jar\n", "utf8");
  fs.copyFileSync(
    path.join(repoRoot, "scripts/run-controller.mts"),
    path.join(releaseDir, "run-controller.mts"),
  );

  writeExecutable(
    path.join(javaHome, "bin", "java"),
    `#!${process.execPath}
console.log(JSON.stringify({
  cwd: process.cwd(),
  args: process.argv.slice(2),
  dataDir: process.env.CLOUD_ITONAMI_DATA_DIR,
  murakumo: process.env.MURAKUMO_API_KEY ?? null,
  hasOpenRouter: Object.prototype.hasOwnProperty.call(process.env, "OPENROUTER_API_KEY"),
}));
process.exit(Number(process.env.STUB_JAVA_EXIT || "0"));
`,
  );

  const res = spawnSync(process.execPath, [path.join(releaseDir, "run-controller.mts")], {
    encoding: "utf8",
    env: {
      ...process.env,
      CLOUD_ITONAMI_DATA_DIR: "/tmp/controller-data",
      JAVA_HOME: javaHome,
    },
  });
  assert.equal(res.status, 0, `run-controller.mts failed: ${res.stderr}`);
  const payload = JSON.parse(res.stdout.trim()) as {
    cwd: string;
    args: string[];
    dataDir: string;
  };
  assert.equal(fs.realpathSync(payload.cwd), fs.realpathSync(releaseDir));
  assert.deepEqual(payload.args, [
    "-Xmx2g",
    "-cp",
    "classpath/0:classpath/1.jar",
    "clojure.main",
    "-m",
    "cloud.itonami.app.controller-entry",
  ]);
  assert.equal(payload.dataDir, "/tmp/controller-data");

  // Non-zero exit propagation
  const failRes = spawnSync(process.execPath, [path.join(releaseDir, "run-controller.mts")], {
    encoding: "utf8",
    env: {
      ...process.env,
      CLOUD_ITONAMI_DATA_DIR: "/tmp/controller-data",
      JAVA_HOME: javaHome,
      STUB_JAVA_EXIT: "17",
    },
  });
  assert.equal(failRes.status, 17);
});

test("run-controller.mts negative controls: missing env vars and missing/empty classpath.txt", () => {
  const releaseDir = makeTempDir("controller-neg");

  assert.throws(
    () => resolveControllerLaunch({ env: { JAVA_HOME: "/fake" }, scriptDir: releaseDir }),
    /Set a dedicated controller data directory/,
  );
  assert.throws(
    () => resolveControllerLaunch({ env: { CLOUD_ITONAMI_DATA_DIR: "/data" }, scriptDir: releaseDir }),
    /Set JAVA_HOME on the controller host/,
  );
  assert.throws(
    () =>
      resolveControllerLaunch({
        env: { CLOUD_ITONAMI_DATA_DIR: "/data", JAVA_HOME: "/fake" },
        scriptDir: releaseDir,
      }),
    /classpath\.txt not found/,
  );

  fs.writeFileSync(path.join(releaseDir, "classpath.txt"), "\n", "utf8");
  assert.throws(
    () =>
      resolveControllerLaunch({
        env: { CLOUD_ITONAMI_DATA_DIR: "/data", JAVA_HOME: "/fake" },
        scriptDir: releaseDir,
      }),
    /classpath\.txt is empty/,
  );

  // CLI negative control when env is unset
  const cliFail = spawnSync(process.execPath, [path.join(repoRoot, "scripts/run-controller.mts")], {
    encoding: "utf8",
    env: { PATH: process.env.PATH ?? "" },
  });
  assert.equal(cliFail.status, 1);
  assert.match(cliFail.stderr, /Set a dedicated controller data directory/);
});

test("run-native-resident.mts unsets OPENROUTER_API_KEY, loads scoped MURAKUMO_API_KEY, and chains to run-controller.mts", () => {
  const releaseDir = makeTempDir("native-release");
  const javaHome = makeTempDir("native-java");
  const credDir = makeTempDir("native-cred");
  const keyFile = path.join(credDir, "murakumo.key");
  fs.writeFileSync(keyFile, "scoped-test-token-value\n", { encoding: "utf8", mode: 0o600 });
  fs.writeFileSync(path.join(releaseDir, "classpath.txt"), "cp/a:cp/b.jar\n", "utf8");
  fs.copyFileSync(
    path.join(repoRoot, "scripts/run-controller.mts"),
    path.join(releaseDir, "run-controller.mts"),
  );

  writeExecutable(
    path.join(javaHome, "bin", "java"),
    `#!${process.execPath}
console.log(JSON.stringify({
  cwd: process.cwd(),
  args: process.argv.slice(2),
  murakumo: process.env.MURAKUMO_API_KEY,
  hasOpenRouter: Object.prototype.hasOwnProperty.call(process.env, "OPENROUTER_API_KEY"),
}));
`,
  );

  const res = spawnSync(process.execPath, [path.join(repoRoot, "scripts/run-native-resident.mts")], {
    encoding: "utf8",
    env: {
      ...process.env,
      CLOUD_ITONAMI_NATIVE_RELEASE: releaseDir,
      CLOUD_ITONAMI_DATA_DIR: "/tmp/owner-data",
      JAVA_HOME: javaHome,
      ITONAMI_MURAKUMO_KEY_FILE: keyFile,
      OPENROUTER_API_KEY: "must-be-stripped",
    },
  });
  assert.equal(res.status, 0, `run-native-resident.mts failed: ${res.stderr}`);
  const out = JSON.parse(res.stdout.trim()) as {
    cwd: string;
    args: string[];
    murakumo: string;
    hasOpenRouter: boolean;
  };
  assert.equal(fs.realpathSync(out.cwd), fs.realpathSync(releaseDir));
  assert.equal(out.murakumo, "scoped-test-token-value");
  assert.equal(out.hasOpenRouter, false, "OPENROUTER_API_KEY must be removed before exec");
  assert.deepEqual(out.args, [
    "-Xmx2g",
    "-cp",
    "cp/a:cp/b.jar",
    "clojure.main",
    "-m",
    "cloud.itonami.app.controller-entry",
  ]);
});

test("run-native-resident.mts negative controls: missing vars, missing release dir/controller, missing key file", () => {
  const releaseDir = makeTempDir("native-neg-release");
  const keyFile = path.join(releaseDir, "key.txt");
  fs.writeFileSync(keyFile, "k\n", "utf8");

  const baseEnv: NodeJS.ProcessEnv = {
    CLOUD_ITONAMI_NATIVE_RELEASE: releaseDir,
    CLOUD_ITONAMI_DATA_DIR: "/tmp/data",
    JAVA_HOME: "/tmp/java",
    ITONAMI_MURAKUMO_KEY_FILE: keyFile,
  };

  for (const [key, pattern] of [
    ["CLOUD_ITONAMI_NATIVE_RELEASE", /Set the immutable native release directory/],
    ["CLOUD_ITONAMI_DATA_DIR", /Set the existing owner data directory/],
    ["JAVA_HOME", /Set JAVA_HOME/],
    ["ITONAMI_MURAKUMO_KEY_FILE", /Set the existing scoped Murakumo credential path/],
  ] as const) {
    const envCopy = { ...baseEnv };
    delete envCopy[key];
    assert.throws(() => resolveNativeResidentLaunch({ env: envCopy }), pattern);
  }

  // Missing run-controller.mts inside releaseDir
  assert.throws(() => resolveNativeResidentLaunch({ env: baseEnv }), /run-controller\.mts not found/);

  // Missing releaseDir
  assert.throws(
    () =>
      resolveNativeResidentLaunch({
        env: { ...baseEnv, CLOUD_ITONAMI_NATIVE_RELEASE: path.join(releaseDir, "missing") },
      }),
    /directory not found/,
  );

  // Missing key file
  fs.writeFileSync(path.join(releaseDir, "run-controller.mts"), "// stub\n", "utf8");
  assert.throws(
    () =>
      resolveNativeResidentLaunch({
        env: { ...baseEnv, ITONAMI_MURAKUMO_KEY_FILE: path.join(releaseDir, "no-such-key") },
      }),
    /Failed to read ITONAMI_MURAKUMO_KEY_FILE/,
  );
});

// ============================================================================
// 5. scripts/verify-macos-bundle.mts
// ============================================================================

interface MockMacosScenario {
  identifier?: string;
  version?: string;
  minimum?: string;
  executable?: string;
  archs?: string;
  appCodesignDisplay?: string;
  appCodesignVerifyStatus?: number;
  spctlStatus?: number;
  appStapleStatus?: number;
  dmgHdiutilVerifyStatus?: number;
  dmgCodesignDisplay?: string;
  dmgCodesignVerifyStatus?: number;
  dmgStapleStatus?: number;
  dmgAttachStatus?: number;
  dmgDetachStatus?: number;
  dmgContainsApp?: boolean;
}

function runMockVerify(argv: string[], scenario: MockMacosScenario, env: NodeJS.ProcessEnv = {}) {
  const stdoutChunks: string[] = [];
  const stderrChunks: string[] = [];
  const detachedCalls: string[][] = [];
  const removedMounts: string[] = [];
  const mountPath = "/tmp/mock-verify-mount";

  const appPath = "/mock/Cloud Itonami.app";
  const dmgPath = "/mock/Cloud-Itonami.dmg";
  const execName = scenario.executable ?? "cloud-itonami";

  const runner: CommandRunner = (command, args): CommandResult => {
    if (command === "/usr/libexec/PlistBuddy") {
      const cmd = args[1] ?? "";
      if (cmd === "Print :CFBundleIdentifier") {
        return { status: 0, stdout: `${scenario.identifier ?? "cloud.itonami.app"}\n`, stderr: "" };
      }
      if (cmd === "Print :CFBundleShortVersionString") {
        return { status: 0, stdout: `${scenario.version ?? "0.4.2"}\n`, stderr: "" };
      }
      if (cmd === "Print :LSMinimumSystemVersion") {
        return { status: 0, stdout: `${scenario.minimum ?? "14.0"}\n`, stderr: "" };
      }
      if (cmd === "Print :CFBundleExecutable") {
        return { status: 0, stdout: `${execName}\n`, stderr: "" };
      }
    }
    if (command === "lipo") {
      return { status: 0, stdout: `${scenario.archs ?? "arm64 x86_64"}\n`, stderr: "" };
    }
    if (command === "/usr/bin/codesign" && args[0] === "-dv") {
      const target = args[args.length - 1];
      const display =
        target === appPath
          ? (scenario.appCodesignDisplay ?? "code object is not signed at all\n")
          : (scenario.dmgCodesignDisplay ?? "code object is not signed at all\n");
      return { status: 0, stdout: "", stderr: display };
    }
    if (command === "/usr/bin/codesign" && args[0] === "--verify") {
      const target = args[args.length - 1];
      const status =
        target === appPath
          ? (scenario.appCodesignVerifyStatus ?? 0)
          : (scenario.dmgCodesignVerifyStatus ?? 0);
      return { status, stdout: "", stderr: status === 0 ? "" : "invalid signature\n" };
    }
    if (command === "/usr/sbin/spctl") {
      const status = scenario.spctlStatus ?? 0;
      return { status, stdout: status === 0 ? "accepted\n" : "", stderr: status === 0 ? "" : "rejected\n" };
    }
    if (command === "xcrun" && args[0] === "stapler") {
      const target = args[args.length - 1];
      const status =
        target === appPath ? (scenario.appStapleStatus ?? 1) : (scenario.dmgStapleStatus ?? 1);
      return { status, stdout: "", stderr: "" };
    }
    if (command === "/usr/bin/hdiutil" && args[0] === "verify") {
      return { status: scenario.dmgHdiutilVerifyStatus ?? 0, stdout: "", stderr: "" };
    }
    if (command === "/usr/bin/hdiutil" && args[0] === "attach") {
      return { status: scenario.dmgAttachStatus ?? 0, stdout: "", stderr: "" };
    }
    if (command === "/usr/bin/hdiutil" && args[0] === "detach") {
      detachedCalls.push([...args]);
      if (args.includes("-force")) return { status: 0, stdout: "", stderr: "" };
      return { status: scenario.dmgDetachStatus ?? 0, stdout: "", stderr: "" };
    }
    if (command === "ls") {
      return { status: 0, stdout: "Cloud Itonami.app\n", stderr: "" };
    }
    throw new Error(`Unexpected command in mock: ${command} ${args.join(" ")}`);
  };

  const exitCode = runVerifyMacosBundle({
    argv: [...argv, "--app", appPath, "--dmg", dmgPath],
    env,
    runCommand: runner,
    writeStdout: (c) => stdoutChunks.push(c),
    writeStderr: (c) => stderrChunks.push(c),
    isDir: (p) => {
      if (p === appPath) return true;
      if (p === path.join(mountPath, "Cloud Itonami.app")) return scenario.dmgContainsApp ?? true;
      return false;
    },
    isFile: (p) => {
      if (p === dmgPath) return true;
      if (p === path.join(appPath, "Contents", "MacOS", execName)) return execName.length > 0;
      return false;
    },
    makeMountDir: () => mountPath,
    removeMountDir: (dir) => removedMounts.push(dir),
  });

  return {
    exitCode,
    stdout: stdoutChunks.join(""),
    stderr: stderrChunks.join(""),
    detachedCalls,
    removedMounts,
  };
}

const SIGNED_DISPLAY = [
  "Identifier=cloud.itonami.app",
  "Authority=Developer ID Application: Example Corp (TEAM123456)",
  "TeamIdentifier=TEAM123456",
].join("\n") + "\n";

const ADHOC_DISPLAY = ["Identifier=cloud.itonami.app", "Signature=adhoc"].join("\n") + "\n";

test("verify-macos-bundle.mts argument parsing, classification, and artifact auto-discovery", () => {
  assert.equal(classifyCodesignDisplay(SIGNED_DISPLAY), "signed");
  assert.equal(classifyCodesignDisplay(ADHOC_DISPLAY), "adhoc");
  assert.equal(classifyCodesignDisplay("code object is not signed at all\n"), "unsigned");

  assert.equal(parseVerifyArgs([], { CLOUD_ITONAMI_REQUIRE_SIGNATURE: "1" }).requireSignature, true);
  assert.equal(parseVerifyArgs([], { CLOUD_ITONAMI_REQUIRE_SIGNATURE: "true" }).requireSignature, true);
  assert.equal(parseVerifyArgs([], { CLOUD_ITONAMI_REQUIRE_SIGNATURE: "yes" }).requireSignature, true);
  assert.equal(parseVerifyArgs([], { CLOUD_ITONAMI_REQUIRE_SIGNATURE: "0" }).requireSignature, false);
  assert.deepEqual(parseVerifyArgs(["--strict"], {}), {
    strict: true,
    requireSignature: true,
    appPath: "",
    dmgPath: "",
    help: false,
  });

  // Auto-discovery picks lexicographically latest and ignores dotfiles
  const bundleRoot = makeTempDir("bundle-discovery");
  const aDir = path.join(bundleRoot, "aarch64-apple-darwin", "release", "bundle", "macos");
  const uDir = path.join(bundleRoot, "universal-apple-darwin", "release", "bundle", "macos");
  fs.mkdirSync(path.join(aDir, "Cloud Itonami.app"), { recursive: true });
  fs.mkdirSync(path.join(uDir, "Cloud Itonami.app"), { recursive: true });
  fs.mkdirSync(path.join(uDir, ".hidden.app"), { recursive: true });
  fs.writeFileSync(path.join(aDir, "Cloud-Itonami.dmg"), "a");
  fs.writeFileSync(path.join(uDir, "Cloud-Itonami.dmg"), "u");

  assert.equal(
    findLatestBundleArtifact(bundleRoot, ".app"),
    path.join(uDir, "Cloud Itonami.app"),
  );
  assert.equal(
    findLatestBundleArtifact(bundleRoot, ".dmg"),
    path.join(uDir, "Cloud-Itonami.dmg"),
  );
});

test("verify-macos-bundle.mts mode matrix: default CI, --require-signature, --strict, broken signature, and cleanup", () => {
  // 1. Default CI mode: unsigned + single-arch + unstapled -> WARN, exit 0, explicit status printed
  const ciUnsigned = runMockVerify([], { archs: "arm64" });
  assert.equal(ciUnsigned.exitCode, 0);
  assert.match(ciUnsigned.stdout, /INFO: signature \(app\): unsigned/);
  assert.match(ciUnsigned.stdout, /INFO: signature \(dmg\): unsigned/);
  assert.match(ciUnsigned.stdout, /INFO: spctl: skipped/);
  assert.match(ciUnsigned.stderr, /WARN: \(app\) unsigned/);
  assert.match(ciUnsigned.stderr, /WARN: \(dmg\) unsigned/);
  assert.match(ciUnsigned.stdout, /all required checks passed \[CI \(default; unsigned artifacts warn\)\]/);
  assert.deepEqual(ciUnsigned.removedMounts, ["/tmp/mock-verify-mount"]);

  // 2. Broken (but present) signature ALWAYS fails, even in default CI mode
  const ciBrokenSig = runMockVerify([], {
    appCodesignDisplay: SIGNED_DISPLAY,
    appCodesignVerifyStatus: 1,
  });
  assert.equal(ciBrokenSig.exitCode, 1);
  assert.match(ciBrokenSig.stderr, /FAIL: codesign --verify \(app\): signature present but invalid/);

  // 3. --require-signature: adhoc or unsigned fails; independent .app vs .dmg check never masks failures
  const reqAdhocDmg = runMockVerify(["--require-signature"], {
    appCodesignDisplay: SIGNED_DISPLAY,
    appCodesignVerifyStatus: 0,
    spctlStatus: 0,
    appStapleStatus: 0,
    dmgCodesignDisplay: ADHOC_DISPLAY,
    dmgStapleStatus: 0,
  });
  assert.equal(reqAdhocDmg.exitCode, 1);
  assert.match(reqAdhocDmg.stdout, /INFO: signature \(app\): signed/);
  assert.match(reqAdhocDmg.stdout, /INFO: signature \(dmg\): adhoc/);
  assert.match(reqAdhocDmg.stderr, /FAIL: \(dmg\) ad-hoc signature only/);

  // 4. --require-signature passes on signed + stapled single-arch (warns on arch)
  const reqPassSingleArch = runMockVerify(["--require-signature"], {
    archs: "arm64",
    appCodesignDisplay: SIGNED_DISPLAY,
    appCodesignVerifyStatus: 0,
    spctlStatus: 0,
    appStapleStatus: 0,
    dmgCodesignDisplay: SIGNED_DISPLAY,
    dmgCodesignVerifyStatus: 0,
    dmgStapleStatus: 0,
  });
  assert.equal(reqPassSingleArch.exitCode, 0);
  assert.match(reqPassSingleArch.stderr, /WARN: not universal/);
  assert.match(reqPassSingleArch.stdout, /all required checks passed \[require-signature\]/);

  // 5. --strict fails on single-arch, passes on universal
  const strictFailArch = runMockVerify(["--strict"], {
    archs: "arm64",
    appCodesignDisplay: SIGNED_DISPLAY,
    appCodesignVerifyStatus: 0,
    spctlStatus: 0,
    appStapleStatus: 0,
    dmgCodesignDisplay: SIGNED_DISPLAY,
    dmgCodesignVerifyStatus: 0,
    dmgStapleStatus: 0,
  });
  assert.equal(strictFailArch.exitCode, 1);
  assert.match(strictFailArch.stderr, /FAIL: not universal/);

  const strictPass = runMockVerify(["--strict"], {
    archs: "arm64 x86_64",
    appCodesignDisplay: SIGNED_DISPLAY,
    appCodesignVerifyStatus: 0,
    spctlStatus: 0,
    appStapleStatus: 0,
    dmgCodesignDisplay: SIGNED_DISPLAY,
    dmgCodesignVerifyStatus: 0,
    dmgStapleStatus: 0,
  });
  assert.equal(strictPass.exitCode, 0);
  assert.match(strictPass.stdout, /all required checks passed \[strict \(require-signature \+ universal\)\]/);

  // 6. Force-detach fallback + cleanup when dmg is missing Cloud Itonami.app
  const missingAppInDmg = runMockVerify([], {
    dmgContainsApp: false,
    dmgDetachStatus: 1,
  });
  assert.equal(missingAppInDmg.exitCode, 1);
  assert.match(missingAppInDmg.stderr, /FAIL: dmg does not contain Cloud Itonami\.app at its root/);
  assert.equal(missingAppInDmg.detachedCalls.length, 2);
  assert.deepEqual(missingAppInDmg.detachedCalls[1], ["detach", "-force", "/tmp/mock-verify-mount"]);
  assert.deepEqual(missingAppInDmg.removedMounts, ["/tmp/mock-verify-mount"]);

  // 7. Invalid Info.plist fields fail closed
  const badPlist = runMockVerify([], {
    identifier: "wrong.id",
    version: "0.0.1",
    minimum: "12.0",
  });
  assert.equal(badPlist.exitCode, 1);
  assert.match(badPlist.stderr, /FAIL: CFBundleIdentifier/);
  assert.match(badPlist.stderr, /FAIL: CFBundleShortVersionString/);
  assert.match(badPlist.stderr, /FAIL: LSMinimumSystemVersion/);
});

test("verify-macos-bundle.mts CLI negative controls: --help, unknown arg, missing flag values", () => {
  const script = path.join(repoRoot, "scripts/verify-macos-bundle.mts");

  const helpRes = spawnSync(process.execPath, [script, "--help"], { encoding: "utf8" });
  assert.equal(helpRes.status, 0);
  assert.match(helpRes.stderr, /usage: verify-macos-bundle\.mts/);

  const badArgRes = spawnSync(process.execPath, [script, "--not-a-flag"], { encoding: "utf8" });
  assert.equal(badArgRes.status, 2);
  assert.match(badArgRes.stderr, /unknown argument: --not-a-flag/);

  const missingAppVal = spawnSync(process.execPath, [script, "--app"], { encoding: "utf8" });
  assert.equal(missingAppVal.status, 1);
  assert.match(missingAppVal.stderr, /--app needs a path/);

  const missingDmgVal = spawnSync(process.execPath, [script, "--dmg"], { encoding: "utf8" });
  assert.equal(missingDmgVal.status, 1);
  assert.match(missingDmgVal.stderr, /--dmg needs a path/);
});

test("verify-macos-bundle.mts native macOS end-to-end check on synthetic .app and .dmg", {
  skip: process.platform !== "darwin",
}, () => {
  const workDir = makeTempDir("macos-e2e");
  const stageDir = path.join(workDir, "dmg-stage");
  const appDir = path.join(stageDir, "Cloud Itonami.app");
  const macosDir = path.join(appDir, "Contents", "MacOS");
  fs.mkdirSync(macosDir, { recursive: true });

  fs.writeFileSync(
    path.join(appDir, "Contents", "Info.plist"),
    `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleIdentifier</key>
  <string>cloud.itonami.app</string>
  <key>CFBundleShortVersionString</key>
  <string>0.4.2</string>
  <key>LSMinimumSystemVersion</key>
  <string>14.0</string>
  <key>CFBundleExecutable</key>
  <string>cloud-itonami</string>
</dict>
</plist>
`,
    "utf8",
  );
  // Copy a real Mach-O binary (/usr/bin/true) and strip Apple's signature so it
  // behaves like a genuinely unsigned build while lipo -archs still succeeds.
  const binPath = path.join(macosDir, "cloud-itonami");
  fs.copyFileSync("/usr/bin/true", binPath);
  fs.chmodSync(binPath, 0o755);
  const unsignRes = spawnSync("/usr/bin/codesign", ["--remove-signature", binPath], {
    encoding: "utf8",
  });
  assert.equal(unsignRes.status, 0, `codesign --remove-signature failed: ${unsignRes.stderr}`);

  const dmgPath = path.join(workDir, "Cloud-Itonami.dmg");
  const createDmg = spawnSync(
    "/usr/bin/hdiutil",
    ["create", "-volname", "Cloud Itonami", "-srcfolder", stageDir, "-ov", "-format", "UDZO", dmgPath],
    { encoding: "utf8" },
  );
  assert.equal(createDmg.status, 0, `hdiutil create failed: ${createDmg.stderr}`);

  const script = path.join(repoRoot, "scripts/verify-macos-bundle.mts");

  // Default CI mode: valid structure + unsigned -> exit 0 with explicit warnings
  const ciRes = spawnSync(process.execPath, [script, "--app", appDir, "--dmg", dmgPath], {
    encoding: "utf8",
  });
  assert.equal(ciRes.status, 0, `expected CI mode exit 0:\nstdout:\n${ciRes.stdout}\nstderr:\n${ciRes.stderr}`);
  assert.match(ciRes.stdout, /OK: CFBundleIdentifier=cloud\.itonami\.app/);
  assert.match(ciRes.stdout, /OK: hdiutil verify/);
  assert.match(ciRes.stdout, /OK: hdiutil attach \(read-only\)/);
  assert.match(ciRes.stdout, /OK: dmg contains Cloud Itonami\.app/);
  assert.match(ciRes.stdout, /INFO: signature \(app\): unsigned/);
  assert.match(ciRes.stdout, /INFO: signature \(dmg\): unsigned/);

  // Release mode (--require-signature): unsigned artifacts MUST fail closed
  const relRes = spawnSync(
    process.execPath,
    [script, "--require-signature", "--app", appDir, "--dmg", dmgPath],
    { encoding: "utf8" },
  );
  assert.equal(relRes.status, 1);
  assert.match(relRes.stderr, /FAIL: \(app\) unsigned/);
  assert.match(relRes.stderr, /FAIL: \(dmg\) unsigned/);
});
