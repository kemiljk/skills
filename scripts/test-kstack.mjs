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
    "shape",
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
});

test("doctor distinguishes a missing bundled file from an invalid route", (t) => {
  const root = mkdtempSync(join(tmpdir(), "kstack-broken-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "kstack");
  cpSync(kstack, installed, { recursive: true });
  rmSync(join(installed, "internals", "interface-copy.md"));
  const missing = doctor(installed, "shape", "--skills-dir", skills);
  assert.equal(missing.status, 1);
  assert.match(
    missing.stdout,
    /Missing kstack files: internals\/interface-copy\.md/,
  );
  const invalid = doctor(installed, "deployment");
  assert.equal(invalid.status, 2);
  assert.match(invalid.stderr, /Expected one route/);
});
