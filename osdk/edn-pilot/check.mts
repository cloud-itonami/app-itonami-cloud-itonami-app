import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { canonicalEdnHash, inspectEdnStructure, parseEdnAll } from "./edn-parser.mts";
import { classifyCandidatePath, isForbiddenPath } from "./exclusions.mts";
import { GENERATED_MODULE_PATHS, PILOT_PACKAGE_METADATA } from "./index.mts";

const repository = fileURLToPath(new URL("../../", import.meta.url));
const mode = "mts-canonical-edn-retained";
const localPath = /(?:^|[\s"'<>])(?:\/(?:Users|Volumes|home|root|tmp|private|opt|etc|mnt|var|workspace|workspaces)\/|[a-z]:[\\/])/im;

function git(...args: string[]): Buffer {
  return execFileSync("git", args, { cwd: repository, maxBuffer: 16 * 1024 * 1024 });
}

function snapshot(ref: string): Map<string, string> {
  assert.match(ref, /^[a-f0-9]{40}$/, "Expected a full Git object ID");
  const files = new Map<string, string>();
  for (const entry of git("ls-tree", "-rz", "--full-tree", ref).toString().split("\0").filter(Boolean)) {
    const tab = entry.indexOf("\t");
    const [permissions, type, hash] = entry.slice(0, tab).split(" ");
    if (type === "blob" && (permissions === "100644" || permissions === "100755")) {
      files.set(entry.slice(tab + 1), hash);
    }
  }
  return files;
}

function requireAllowedContent(contents: string, label: string) {
  assert.ok(!localPath.test(contents), label + " contains an absolute local path");
  assert.ok(!isForbiddenPath(contents), label + " contains an out-of-scope reference");
}

const [base, head] = process.argv.slice(2);
assert.ok(base && head && process.argv.length === 4, "Usage: check.mts <base Git SHA> <head Git SHA>");
const packageFiles = await readdir(new URL("./data/", import.meta.url), { withFileTypes: true });
const expectedModules = [...GENERATED_MODULE_PATHS].sort();
assert.deepEqual(packageFiles.map(({ name }) => "data/" + name).sort(), expectedModules);
assert.equal(PILOT_PACKAGE_METADATA.moduleCount, expectedModules.length);
assert.equal(PILOT_PACKAGE_METADATA.dualMaintenanceMode, mode);
assert.ok(expectedModules.length > 0);

for (const name of ["index.mts", "ontology.mts"]) {
  requireAllowedContent(await readFile(new URL(name, import.meta.url), "utf8"), name);
}

const seen = new Set<string>();
const definitions = [];
for (const modulePath of expectedModules) {
  assert.match(modulePath, /^data\/[A-Za-z0-9._-]+\.osdk\.mts$/);
  assert.ok(packageFiles.some((entry) => "data/" + entry.name === modulePath && entry.isFile()));
  const url = new URL(modulePath, import.meta.url);
  requireAllowedContent(await readFile(url, "utf8"), modulePath);
  const definition = await import(url.href);
  const metadata = definition.SOURCE_METADATA;
  const path = metadata.relativePath;
  assert.match(path, /^[a-zA-Z0-9._/-]+$/);
  assert.ok(path.split("/").every((part: string) => part && part !== "." && part !== ".."));
  assert.deepEqual(classifyCandidatePath(path), { allow: true, kind: "edn-data" });
  assert.ok(!seen.has(path), "Duplicate EDN source path");
  seen.add(path);
  assert.equal(metadata.repoId, PILOT_PACKAGE_METADATA.repoId);
  assert.equal(metadata.dualMaintenanceMode, mode);
  assert.match(metadata.sourceSha256, /^[a-f0-9]{64}$/);
  assert.ok(Array.isArray(definition.CANONICAL_EDN_FORMS));
  assert.ok(Array.isArray(definition.OSDK_OBJECT_API_NAMES));
  assert.ok(Array.isArray(definition.OSDK_SEED_RECORDS));
  const objectTypes = new Set(definition.OSDK_OBJECT_API_NAMES);
  for (const { objectApiName, record } of definition.OSDK_SEED_RECORDS) {
    assert.ok(objectTypes.has(objectApiName) && typeof record?.recordId === "string");
  }
  definitions.push(definition);
}

for (const [label, ref] of [["base", base], ["head", head]]) {
  const files = snapshot(ref);
  const sensitiveCount = [...files.keys()].filter((path) => {
    const decision = classifyCandidatePath(path);
    return !decision.allow && decision.reason === "sensitive-file";
  }).length;
  let formCount = 0;
  for (const definition of definitions) {
    const { SOURCE_METADATA, CANONICAL_EDN_FORMS, EDN_KEY_MAPPING, EDN_TAGGED_VALUES } = definition;
    const path = SOURCE_METADATA.relativePath;
    const blob = files.get(path);
    assert.ok(blob, label + " is missing the regular EDN file " + path);
    const raw = git("cat-file", "blob", blob);
    const sha = createHash("sha256").update(raw).digest("hex");
    assert.equal(sha, SOURCE_METADATA.sourceSha256, label + " EDN byte drift at " + path);
    const contents = raw.toString("utf8");
    requireAllowedContent(contents, path);
    const forms = parseEdnAll(contents);
    assert.equal(forms.length, SOURCE_METADATA.formCount, "Form count mismatch at " + path);
    assert.equal(canonicalEdnHash(forms), canonicalEdnHash(CANONICAL_EDN_FORMS), "Canonical form mismatch at " + path);
    const structure = inspectEdnStructure(forms);
    assert.deepEqual(EDN_KEY_MAPPING, structure.keys, "Key mapping mismatch at " + path);
    assert.deepEqual(EDN_TAGGED_VALUES, structure.taggedValues, "Tag metadata mismatch at " + path);
    formCount += forms.length;
  }
  console.log(label + " " + ref + " matched " + definitions.length + " modules (" + formCount + " top-level forms); " +
    sensitiveCount + " sensitive paths excluded before blob reads");
}
