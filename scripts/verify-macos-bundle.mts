#!/usr/bin/env node
// Verify a Tauri macOS .app bundle and its .dmg independently.
//
// The .app and the .dmg are signed separately (Tauri signs the .dmg file
// itself, and notarization stapling applies to the .app contents and to the
// .dmg file), so neither artifact's checks may substitute for the other's.
// Each artifact's signature status is always reported explicitly; an
// unsigned artifact never passes silently.
//
// Signature modes:
//   Default (CI / local): an unsigned or ad-hoc artifact is a WARNING, so
//     CI can verify structure on machines without a signing identity.
//     A signature that EXISTS but fails codesign --verify is always a
//     FAILURE (a broken signature is never OK).
//   --require-signature (or CLOUD_ITONAMI_REQUIRE_SIGNATURE=1): release
//     judgment mode. Unsigned or ad-hoc (non-Developer-ID) artifacts, a
//     failed spctl assessment, and a missing staple are FAILUREs.
//   --strict: implies --require-signature, and additionally requires a
//     universal (arm64 + x86_64) .app executable.
//
// Usage:
//   node scripts/verify-macos-bundle.mts [--require-signature] [--strict]
//                                        [--app <path>] [--dmg <path>]
//
// Without --app/--dmg, the newest matching artifact under
// tauri/src-tauri/target/*/release/bundle/macos is used.
// Exit code: 0 when every required check passes, 1 otherwise (2 on bad CLI arg).

import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, realpathSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type SignatureStatus = "signed" | "adhoc" | "unsigned";

export interface CommandResult {
  status: number | null;
  stdout: string;
  stderr: string;
  error?: Error;
}

export type CommandRunner = (command: string, args: readonly string[]) => CommandResult;

export interface ParsedVerifyArgs {
  strict: boolean;
  requireSignature: boolean;
  appPath: string;
  dmgPath: string;
  help: boolean;
}

export interface VerifyMacosBundleOptions {
  argv?: readonly string[];
  env?: NodeJS.ProcessEnv;
  repoRoot?: string;
  runCommand?: CommandRunner;
  writeStdout?: (chunk: string) => void;
  writeStderr?: (chunk: string) => void;
  isDir?: (p: string) => boolean;
  isFile?: (p: string) => boolean;
  makeMountDir?: () => string;
  removeMountDir?: (dir: string) => void;
}

export const EXPECTED_BUNDLE_IDENTIFIER = "cloud.itonami.app";
export const EXPECTED_SHORT_VERSION = "0.4.2";
export const EXPECTED_MINIMUM_SYSTEM_VERSION = "14.0";

export function usageText(): string {
  return [
    "usage: verify-macos-bundle.mts [--require-signature] [--strict] [--app <path>] [--dmg <path>]",
    "",
    "Modes (see header comment and docs/macos-distribution.md):",
    "  default              CI mode: unsigned/ad-hoc artifacts warn, exit 0 if",
    "                       structure is valid. A broken (but present) signature",
    "                       still fails.",
    "  --require-signature  Release mode: unsigned/ad-hoc, failed spctl, and",
    "                       missing staple all fail. Also enabled by",
    "                       CLOUD_ITONAMI_REQUIRE_SIGNATURE=1.",
    "  --strict             --require-signature plus universal (arm64+x86_64).",
    "",
    ".app and .dmg are judged separately; each artifact's signature status",
    "(signed / ad-hoc / unsigned) is always printed.",
    "",
  ].join("\n");
}

export class CliUsageError extends Error {
  readonly exitCode: number;
  readonly showUsage: boolean;

  constructor(message: string, exitCode: number, showUsage = true) {
    super(message);
    this.exitCode = exitCode;
    this.showUsage = showUsage;
  }
}

export function parseVerifyArgs(
  argv: readonly string[],
  env: NodeJS.ProcessEnv = process.env,
): ParsedVerifyArgs {
  let strict = false;
  let requireSignatureRaw = env.CLOUD_ITONAMI_REQUIRE_SIGNATURE ?? "0";
  let appPath = "";
  let dmgPath = "";

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    switch (arg) {
      case "--require-signature":
        requireSignatureRaw = "1";
        break;
      case "--strict":
        strict = true;
        requireSignatureRaw = "1";
        break;
      case "--app": {
        const val = argv[i + 1];
        if (!val || val.length === 0) {
          throw new CliUsageError("--app needs a path", 1, false);
        }
        appPath = val;
        i += 1;
        break;
      }
      case "--dmg": {
        const val = argv[i + 1];
        if (!val || val.length === 0) {
          throw new CliUsageError("--dmg needs a path", 1, false);
        }
        dmgPath = val;
        i += 1;
        break;
      }
      case "-h":
      case "--help":
        return {
          strict: false,
          requireSignature: false,
          appPath: "",
          dmgPath: "",
          help: true,
        };
      default:
        throw new CliUsageError(`unknown argument: ${arg}`, 2, true);
    }
  }

  const requireSignature =
    requireSignatureRaw === "1" ||
    requireSignatureRaw === "true" ||
    requireSignatureRaw === "yes";

  return {
    strict,
    requireSignature,
    appPath,
    dmgPath,
    help: false,
  };
}

export function findLatestBundleArtifact(bundleRoot: string, suffix: ".app" | ".dmg"): string {
  if (!existsSync(bundleRoot)) return "";
  let targetEntries: string[];
  try {
    targetEntries = readdirSync(bundleRoot);
  } catch {
    return "";
  }

  const matches: string[] = [];
  for (const targetTriple of targetEntries) {
    if (targetTriple.startsWith(".")) continue;
    const macosDir = path.join(bundleRoot, targetTriple, "release", "bundle", "macos");
    let bundleEntries: string[];
    try {
      bundleEntries = readdirSync(macosDir);
    } catch {
      continue;
    }
    for (const entry of bundleEntries) {
      if (entry.startsWith(".")) continue;
      if (entry.endsWith(suffix)) {
        matches.push(path.join(macosDir, entry));
      }
    }
  }

  if (matches.length === 0) return "";
  matches.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return matches[matches.length - 1] ?? "";
}

export function classifyCodesignDisplay(combinedOutput: string): SignatureStatus {
  if (combinedOutput.includes("Signature=adhoc")) {
    return "adhoc";
  }
  if (combinedOutput.includes("Authority=") && combinedOutput.includes("Identifier=")) {
    return "signed";
  }
  return "unsigned";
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

function defaultIsDir(targetPath: string): boolean {
  try {
    return statSync(targetPath).isDirectory();
  } catch {
    return false;
  }
}

function defaultIsFile(targetPath: string): boolean {
  try {
    return statSync(targetPath).isFile();
  } catch {
    return false;
  }
}

export function runVerifyMacosBundle(options: VerifyMacosBundleOptions = {}): number {
  const argv = options.argv ?? process.argv.slice(2);
  const env = options.env ?? process.env;
  const repoRoot =
    options.repoRoot ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const runCommand = options.runCommand ?? defaultRunCommand;
  const writeStdout = options.writeStdout ?? ((chunk: string) => process.stdout.write(chunk));
  const writeStderr = options.writeStderr ?? ((chunk: string) => process.stderr.write(chunk));
  const isDir = options.isDir ?? defaultIsDir;
  const isFile = options.isFile ?? defaultIsFile;
  const makeMountDir =
    options.makeMountDir ??
    (() => mkdtempSync(path.join(env.TMPDIR && env.TMPDIR.length > 0 ? env.TMPDIR : os.tmpdir(), "verify-macos-dmg.")));
  const removeMountDir =
    options.removeMountDir ?? ((dir: string) => rmSync(dir, { recursive: true, force: true }));

  let parsed: ParsedVerifyArgs;
  try {
    parsed = parseVerifyArgs(argv, env);
  } catch (err) {
    if (err instanceof CliUsageError) {
      writeStderr(`${err.message}\n`);
      if (err.showUsage) {
        writeStderr(usageText());
      }
      return err.exitCode;
    }
    throw err;
  }

  if (parsed.help) {
    writeStderr(usageText());
    return 0;
  }

  const bundleRoot = path.join(repoRoot, "tauri", "src-tauri", "target");
  const appPath = parsed.appPath || findLatestBundleArtifact(bundleRoot, ".app");
  const dmgPath = parsed.dmgPath || findLatestBundleArtifact(bundleRoot, ".dmg");

  let failures = 0;

  const note = (msg: string): void => {
    writeStdout(`== ${msg}\n`);
  };

  const fail = (msg: string): void => {
    writeStderr(`FAIL: ${msg}\n`);
    failures += 1;
  };

  const warnOrFailSignature = (msg: string): void => {
    if (parsed.requireSignature) {
      fail(msg);
    } else {
      writeStderr(`WARN: ${msg}\n`);
    }
  };

  const warnOrFailArch = (msg: string): void => {
    if (parsed.strict) {
      fail(msg);
    } else {
      writeStderr(`WARN: ${msg}\n`);
    }
  };

  const getCodesignDisplay = (target: string): string => {
    const res = runCommand("/usr/bin/codesign", ["-dv", "--verbose=4", target]);
    return `${res.stdout}${res.stderr}`;
  };

  const signatureStatus = (target: string): SignatureStatus =>
    classifyCodesignDisplay(getCodesignDisplay(target));

  const checkSignature = (label: string, target: string, verifyArgs: readonly string[]): SignatureStatus => {
    const display = getCodesignDisplay(target);
    const status = classifyCodesignDisplay(display);
    for (const line of display.split(/\r?\n/u)) {
      if (
        line.startsWith("Identifier=") ||
        line.startsWith("Authority=") ||
        line.startsWith("TeamIdentifier=")
      ) {
        writeStdout(`${line}\n`);
      }
    }
    writeStdout(`INFO: signature (${label}): ${status}\n`);

    switch (status) {
      case "signed": {
        const verifyRes = runCommand("/usr/bin/codesign", ["--verify", ...verifyArgs, target]);
        const combined = `${verifyRes.stdout}${verifyRes.stderr}`;
        if (combined.length > 0) writeStdout(combined);
        if (!verifyRes.error && verifyRes.status === 0) {
          writeStdout(`OK: codesign verify (${label})\n`);
        } else {
          fail(`codesign --verify (${label}): signature present but invalid`);
        }
        break;
      }
      case "adhoc":
        warnOrFailSignature(`(${label}) ad-hoc signature only, not Developer ID: ${target}`);
        break;
      default:
        warnOrFailSignature(
          `(${label}) unsigned: ${target} (run the signing build, or keep CI/default mode)`,
        );
        break;
    }
    return status;
  };

  const checkStaple = (label: string, target: string): void => {
    const res = runCommand("xcrun", ["stapler", "validate", target]);
    if (!res.error && res.status === 0) {
      writeStdout(`OK: stapled (${label}): ${target}\n`);
    } else {
      warnOrFailSignature(`not stapled (${label}) (run: xcrun stapler staple "${target}"): ${target}`);
    }
  };

  const readPlistKey = (plistPath: string, key: string): string => {
    const res = runCommand("/usr/libexec/PlistBuddy", ["-c", `Print :${key}`, plistPath]);
    if (res.error || res.status !== 0) return "";
    return res.stdout.replace(/(?:\r?\n)+$/u, "");
  };

  const verifyApp = (app: string): void => {
    note(`app: ${app}`);
    if (!isDir(app)) {
      fail(`app bundle not found: ${app}`);
      return;
    }

    const plist = path.join(app, "Contents", "Info.plist");
    const identifier = readPlistKey(plist, "CFBundleIdentifier");
    const version = readPlistKey(plist, "CFBundleShortVersionString");
    const minimum = readPlistKey(plist, "LSMinimumSystemVersion");
    const executable = readPlistKey(plist, "CFBundleExecutable");

    if (identifier === EXPECTED_BUNDLE_IDENTIFIER) {
      writeStdout(`OK: CFBundleIdentifier=${identifier}\n`);
    } else {
      fail(`CFBundleIdentifier: expected ${EXPECTED_BUNDLE_IDENTIFIER}, got '${identifier || "<missing>"}'`);
    }
    if (version === EXPECTED_SHORT_VERSION) {
      writeStdout(`OK: CFBundleShortVersionString=${version}\n`);
    } else {
      fail(`CFBundleShortVersionString: expected ${EXPECTED_SHORT_VERSION}, got '${version || "<missing>"}'`);
    }
    if (minimum === EXPECTED_MINIMUM_SYSTEM_VERSION) {
      writeStdout(`OK: LSMinimumSystemVersion=${minimum}\n`);
    } else {
      fail(`LSMinimumSystemVersion: expected ${EXPECTED_MINIMUM_SYSTEM_VERSION}, got '${minimum || "<missing>"}'`);
    }

    const binary = path.join(app, "Contents", "MacOS", executable);
    if (executable.length > 0 && isFile(binary)) {
      const lipoRes = runCommand("lipo", ["-archs", binary]);
      const archs = !lipoRes.error && lipoRes.status === 0
        ? lipoRes.stdout.replace(/(?:\r?\n)+$/u, "")
        : "";
      writeStdout(`INFO: lipo -archs ${binary}: ${archs || "<none>"}\n`);
      if (archs.includes("arm64") && archs.includes("x86_64")) {
        writeStdout("OK: universal (arm64 + x86_64)\n");
      } else {
        warnOrFailArch(`not universal (expected arm64 and x86_64, got: ${archs || "<none>"})`);
      }
    } else {
      fail(`main executable not found: Contents/MacOS/${executable || "<unknown>"}`);
    }

    checkSignature("app", app, ["--deep", "--strict", "--verbose=2"]);

    // spctl policy applies to executable bundles; an unsigned artifact is
    // handled by the signature mode above, so its spctl result is reported
    // (never hidden) but only judged in --require-signature / --strict mode.
    if (signatureStatus(app) === "signed") {
      const spctlRes = runCommand("/usr/sbin/spctl", ["--assess", "--type", "execute", "--verbose=2", app]);
      const combined = `${spctlRes.stdout}${spctlRes.stderr}`;
      if (combined.length > 0) writeStdout(combined);
      if (!spctlRes.error && spctlRes.status === 0) {
        writeStdout("OK: spctl assess (app)\n");
      } else if (parsed.requireSignature) {
        fail("spctl --assess --type execute (app)");
      } else {
        writeStderr("WARN: spctl --assess --type execute (app)\n");
      }
    } else {
      writeStdout("INFO: spctl: skipped (app is not signed; see signature status above, never silent)\n");
    }

    checkStaple("app", app);
  };

  const verifyDmg = (dmg: string): void => {
    note(`dmg: ${dmg}`);
    if (!isFile(dmg)) {
      fail(`dmg file not found: ${dmg}`);
      return;
    }

    const verifyRes = runCommand("/usr/bin/hdiutil", ["verify", dmg]);
    if (!verifyRes.error && verifyRes.status === 0) {
      writeStdout("OK: hdiutil verify\n");
    } else {
      fail("hdiutil verify");
    }

    // The .dmg is signed as its own file; the .app signature does not cover it.
    checkSignature("dmg", dmg, ["--verbose=2"]);
    checkStaple("dmg", dmg);

    // Inspect the contents read-only, then detach. The mountpoint is a fresh
    // temp dir and is removed on exit even if a check fails.
    const mountPoint = makeMountDir();
    let cleaned = false;
    const cleanup = (): void => {
      if (cleaned) return;
      cleaned = true;
      const detachRes = runCommand("/usr/bin/hdiutil", ["detach", mountPoint]);
      if (detachRes.error || detachRes.status !== 0) {
        runCommand("/usr/bin/hdiutil", ["detach", "-force", mountPoint]);
      }
      removeMountDir(mountPoint);
    };

    const onSignal = (sig: NodeJS.Signals): void => {
      cleanup();
      process.exit(128 + ((os.constants.signals as Record<string, number | undefined>)[sig] ?? 1));
    };
    const sigintHandler = () => onSignal("SIGINT");
    const sigtermHandler = () => onSignal("SIGTERM");
    process.on("SIGINT", sigintHandler);
    process.on("SIGTERM", sigtermHandler);

    try {
      const attachRes = runCommand("/usr/bin/hdiutil", [
        "attach",
        "-readonly",
        "-nobrowse",
        "-mountpoint",
        mountPoint,
        dmg,
      ]);
      if (!attachRes.error && attachRes.status === 0) {
        writeStdout("OK: hdiutil attach (read-only)\n");
        writeStdout("INFO: dmg contents:\n");
        const lsRes = runCommand("ls", ["-la", mountPoint]);
        if (lsRes.stdout) writeStdout(lsRes.stdout);
        if (lsRes.stderr) writeStderr(lsRes.stderr);
        if (isDir(path.join(mountPoint, "Cloud Itonami.app"))) {
          writeStdout("OK: dmg contains Cloud Itonami.app\n");
        } else {
          fail("dmg does not contain Cloud Itonami.app at its root");
        }
      } else {
        fail("hdiutil attach (read-only)");
      }
    } finally {
      process.off("SIGINT", sigintHandler);
      process.off("SIGTERM", sigtermHandler);
      cleanup();
    }
  };

  if (appPath.length > 0) {
    verifyApp(appPath);
  } else {
    fail(`no --app path given and none found under ${bundleRoot}/*/release/bundle/macos`);
  }

  if (dmgPath.length > 0) {
    verifyDmg(dmgPath);
  } else {
    fail(`no --dmg path given and none found under ${bundleRoot}/*/release/bundle/macos`);
  }

  if (failures > 0) {
    writeStderr(`verify-macos-bundle: ${failures} check(s) failed\n`);
    return 1;
  }

  let mode = "CI (default; unsigned artifacts warn)";
  if (parsed.requireSignature) {
    mode = "require-signature";
  }
  if (parsed.strict) {
    mode = "strict (require-signature + universal)";
  }
  writeStdout(`verify-macos-bundle: all required checks passed [${mode}]\n`);
  return 0;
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
  process.exit(runVerifyMacosBundle());
}
