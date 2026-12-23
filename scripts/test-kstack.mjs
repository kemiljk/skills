import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const skills = fileURLToPath(new URL("../skills/", import.meta.url));
const kstack = join(skills, "kstack");

function doctor(stack, ...args) {
  const result = spawnSync(
    process.execPath,
    [join(stack, "scripts/doctor.mjs"), ...args],
    {
      encoding: "utf8",
    },
  );
  if (result.error) throw result.error;
  return result;
}

test("the collection and each playbook resolve their referenced files", () => {
  assert.equal(doctor(kstack).status, 0);
  for (const route of [
    "review",
    "critique",
    "shape",
    "validate",
    "explore",
    "build",
    "polish",
    "harden",
    "system",
    "deslop",
    "portfolio",
  ]) {
    const result = doctor(kstack, route);
    assert.equal(result.status, 0, result.stdout || result.stderr);
    assert.doesNotMatch(result.stdout, /Public skills found: 0\/0/);
  }
});

test("explore discovers UI research without requiring it for other explorations", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-explore-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  const basic = doctor(installed, "explore");
  assert.equal(basic.status, 0, basic.stdout || basic.stderr);
  assert.match(basic.stdout, /Optional skills not installed .*dxe-ui-research/);

  const research = "dxe-ui-research";
  cpSync(join(skills, research), join(root, research), { recursive: true });
  const ready = doctor(installed, "explore");
  assert.equal(ready.status, 0, ready.stdout || ready.stderr);
  assert.doesNotMatch(ready.stdout, /Optional skills not installed .*dxe-ui-research/);
});

test("review works with dxe alone and discovers the optional simplicity audit", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-review-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  cpSync(join(skills, "dxe"), join(root, "dxe"), { recursive: true });
  const basic = doctor(installed, "review");
  assert.equal(basic.status, 0, basic.stdout || basic.stderr);
  assert.match(basic.stdout, /Optional skills not installed .*dxe-simplicity-audit/);

  const audit = "dxe-simplicity-audit";
  cpSync(join(skills, audit), join(root, audit), { recursive: true });
  const ready = doctor(installed, "review");
  assert.equal(ready.status, 0, ready.stdout || ready.stderr);
  assert.doesNotMatch(ready.stdout, /Optional skills not installed .*dxe-simplicity-audit/);
});

test("missing state and layout guidance only blocks routes that use it", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-coverage-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  for (const [file, routes, unaffected] of [
    ["component-states.md", ["review", "harden", "explore"], "polish"],
    ["layout-stability.md", ["review", "harden", "polish"], "explore"],
  ]) {
    const path = join(installed, "internals", file);
    rmSync(path);
    for (const route of routes) {
      const result = doctor(installed, route, "--skills-dir", skills);
      assert.equal(result.status, 1, result.stdout || result.stderr);
      assert.ok(result.stdout.includes(`internals/${file}`), result.stdout);
    }
    const other = doctor(installed, unaffected, "--skills-dir", skills);
    assert.equal(other.status, 0, other.stdout || other.stderr);
    cpSync(join(kstack, "internals", file), path);
  }
});

test("validate is bundled and works with a selective write-first install", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-validate-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  cpSync(join(skills, "dxe-write-first-design"), join(root, "dxe-write-first-design"), { recursive: true });
  const result = doctor(installed, "validate");
  assert.equal(result.status, 0, result.stdout || result.stderr);
  assert.match(result.stdout, /Public skills found: 1\/1/);
});

test("a router-only install reports its actual gaps and accepts another skill directory", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  const missing = doctor(installed, "review");
  assert.equal(missing.status, 1);
  assert.match(
    missing.stdout,
    /Public skills absent from these directories: dxe/,
  );
  const ready = doctor(installed, "review", "--skills-dir", skills);
  assert.equal(ready.status, 0, ready.stdout || ready.stderr);
  const missingKickoff = doctor(installed, "auto");
  assert.equal(missingKickoff.status, 1);
  assert.match(missingKickoff.stdout, /Public skills absent from these directories: .*dxe-write-first-design/);
  const kickoff = "dxe-write-first-design";
  cpSync(join(skills, kickoff), join(root, kickoff), { recursive: true });
  const auto = doctor(installed, "auto");
  assert.equal(auto.status, 0, auto.stdout || auto.stderr);
  assert.match(auto.stdout, /Check the selected playbook/);
  assert.match(auto.stdout, /Public skills found: 1\//);
  rmSync(join(installed, "internals", "pr-evidence.md"));
  const incomplete = doctor(installed, "auto");
  assert.equal(incomplete.status, 1);
  assert.match(incomplete.stdout, /Missing kstack files: internals\/pr-evidence\.md/);
});

test("doctor distinguishes a missing bundled file from an invalid route", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-broken-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  rmSync(join(installed, "internals", "explore-directions.md"));
  const missing = doctor(installed, "explore", "--skills-dir", skills);
  assert.equal(missing.status, 1);
  assert.match(
    missing.stdout,
    /Missing kstack files: internals\/explore-directions\.md/,
  );
  rmSync(join(installed, "scripts", "learning.mjs"));
  const withoutLearning = doctor(installed, "review", "--skills-dir", skills);
  assert.equal(withoutLearning.status, 1);
  assert.match(withoutLearning.stdout, /Missing kstack files: scripts\/learning\.mjs/);
  rmSync(join(installed, "internals", "visual-craft.md"));
  const polish = doctor(installed, "polish", "--skills-dir", skills);
  assert.equal(polish.status, 1);
  assert.match(polish.stdout, /internals\/visual-craft\.md/);
  const invalid = doctor(installed, "deployment");
  assert.equal(invalid.status, 2);
  assert.match(invalid.stderr, /Expected one route/);
});

test("a web-only install passes without native or optional skills", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-web-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  for (const name of [
    "dxe",
    "dxe-write-first-design",
    "dxe-real-content-design",
    "dxe-visual-hierarchy",
    "dxe-interface-copy",
    "dxe-semantic-html-first",
    "dxe-modern-css-html",
    "dxe-interaction-contracts",
    "dxe-prototype-to-production",
  ]) {
    cpSync(join(skills, name), join(root, name), { recursive: true });
  }
  const result = doctor(installed, "build");
  assert.equal(result.status, 0, result.stdout || result.stderr);
  assert.match(result.stdout, /Platform skills not installed .*dxe-android-native-ui/);
  assert.match(result.stdout, /Optional skills not installed/);
});

test("a build install without any platform skill fails", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-noplatform-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  for (const name of [
    "dxe",
    "dxe-write-first-design",
    "dxe-real-content-design",
    "dxe-visual-hierarchy",
    "dxe-interface-copy",
    "dxe-interaction-contracts",
    "dxe-prototype-to-production",
  ]) {
    cpSync(join(skills, name), join(root, name), { recursive: true });
  }
  const result = doctor(installed, "build");
  assert.equal(result.status, 1);
  assert.match(result.stdout, /No platform skill found for: build/);
});
