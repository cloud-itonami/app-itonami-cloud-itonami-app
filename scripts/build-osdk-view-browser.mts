// Builds the browser-runnable OSDK view bundle (`osdk-view/dist/browser/`)
// and the Tauri consent-brokered runtime frontend (`osdk-view/dist/tauri/`)
// for headless-Chrome runtime UI verification. Does not alter app behaviour,
// permissions, descriptors, or consent semantics.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../", import.meta.url));
const osdkDir = path.join(root, "osdk");
const osdkViewDir = path.join(root, "osdk-view");
const browserOutDir = path.join(osdkViewDir, "dist", "browser");
const tauriOutDir = path.join(osdkViewDir, "dist", "tauri");

function runPnpm(cwd: string, args: string[]): void {
  execFileSync("pnpm", args, { cwd, stdio: "inherit" });
}

if (!existsSync(path.join(osdkDir, "node_modules"))) {
  runPnpm(osdkDir, ["install", "--frozen-lockfile"]);
}
runPnpm(osdkDir, ["run", "build:sdk"]);

if (!existsSync(path.join(osdkViewDir, "node_modules"))) {
  runPnpm(osdkViewDir, ["install", "--frozen-lockfile"]);
}
runPnpm(osdkViewDir, ["run", "build"]);

await rm(browserOutDir, { recursive: true, force: true });
await mkdir(browserOutDir, { recursive: true });

await build({
  absWorkingDir: osdkViewDir,
  bundle: true,
  format: "esm",
  platform: "browser",
  target: ["chrome120"],
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  nodePaths: [
    path.join(osdkViewDir, "node_modules"),
    path.join(osdkDir, "node_modules"),
  ],
  stdin: {
    contents: [
      'import { createElement } from "react";',
      'import { createRoot } from "react-dom/client";',
      'import { ItonamiAppView } from "./dist/osdk-view/src/ItonamiAppView.js";',
      'const mount = document.getElementById("root");',
      'if (!mount) throw new Error("Missing #root mount element");',
      'createRoot(mount).render(createElement(ItonamiAppView, { demo: true, endpoint: window.location.origin }));',
    ].join("\n"),
    resolveDir: osdkViewDir,
    loader: "js",
  },
  outfile: path.join(browserOutDir, "app.js"),
});

const browserCsp = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "connect-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

await writeFile(
  path.join(browserOutDir, "index.html"),
  `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${browserCsp}">
  <title>Itonami セッション管理 — OSDK View</title>
</head>
<body>
  <main id="root"></main>
  <script type="module" src="/app.js"></script>
</body>
</html>
`,
);

// Build the Tauri consent-brokered runtime frontend from mobile/data/command-tables.json
// and tauri/vendor pins. If mobile/dist does not have a compiled Amu bundle (which requires
// external Amu/DDS/nbb-engine checkouts), stage mobile/index.template.html with inert
// placeholder js/main.js and dds.css in a temporary directory without touching mobile/dist.
const mobileDist = path.join(root, "mobile", "dist");
let stagedDir: string | null = null;
let mobileSource = mobileDist;
try {
  const hasCompiledMobile =
    existsSync(path.join(mobileDist, "index.html")) &&
    existsSync(path.join(mobileDist, "js", "main.js")) &&
    existsSync(path.join(mobileDist, "dds.css"));
  if (!hasCompiledMobile) {
    stagedDir = await mkdtemp(path.join(tmpdir(), "itonami-tauri-stage-"));
    await mkdir(path.join(stagedDir, "js"), { recursive: true });
    await cp(path.join(root, "mobile", "index.template.html"), path.join(stagedDir, "index.html"));
    await writeFile(path.join(stagedDir, "dds.css"), "/* test staging stylesheet */\n");
    await writeFile(
      path.join(stagedDir, "js", "main.js"),
      "document.getElementById('app').dataset.tauriReady = 'true';\n",
    );
    mobileSource = stagedDir;
  }
  execFileSync(process.execPath, [path.join(root, "tauri", "scripts", "build.mjs")], {
    cwd: path.join(root, "tauri"),
    env: { ...process.env, MOBILE_DIST: mobileSource, TAURI_DIST: tauriOutDir },
    stdio: "inherit",
  });
} finally {
  if (stagedDir) await rm(stagedDir, { recursive: true, force: true });
}

console.log(`Built OSDK browser view at ${path.relative(root, browserOutDir)} and Tauri runtime at ${path.relative(root, tauriOutDir)}`);
