import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const bundled = fileURLToPath(new URL("../skills/kstack/", import.meta.url));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "kstack-learning-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const installed = join(root, "installed-kstack");
  const store = join(root, "user-lessons");
  cpSync(bundled, installed, { recursive: true });
  function run(...args) {
    const result = spawnSync(
      process.execPath,
      [join(installed, "scripts/learning.mjs"), ...args],
      {
        cwd: root,
        env: {
          ...process.env,
          HOME: root,
          XDG_CONFIG_HOME: join(root, "config"),
          KSTACK_LEARNING_DIR: store,
        },
        encoding: "utf8",
      },
    );
    if (result.error) throw result.error;
    return result;
  }
  function ok(...args) {
    const result = run(...args);
    assert.equal(result.status, 0, result.stderr || result.stdout);
    return result.stdout;
  }
  return { root, store, installed, run, ok };
}

test("recall is read-only and returns global lessons plus the selected route", (t) => {
  const { ok, store } = fixture(t);
  ok("list", "polish");
  assert.equal(existsSync(store), false);
  ok("remember", "all", "examples", "Use a working example.");
  ok("remember", "polish", "playback", "Synchronise the playback controls.");
  ok("remember", "build", "content", "Build with a real invoice.");

  const polish = ok("list", "polish");
  assert.match(polish, /Use a working example/);
  assert.match(polish, /Synchronise the playback controls/);
  assert.doesNotMatch(polish, /Build with a real invoice/);
  assert.equal(ok("list", "polish"), polish);
  assert.match(ok("list"), /Build with a real invoice/);
});

test("retry preserves a correction, revise changes it, and forget removes only that entry", (t) => {
  const { store, run, ok } = fixture(t);
  const key = ["polish", "playback"];
  const original = "Let me step through the animation.";
  ok("remember", ...key, original);
  ok("remember", ...key, original);
  ok("remember", "all", "playback", "Keep the shared playhead.");
  assert.equal(ok("list", "polish").split(original).length - 1, 1);
  writeFileSync(join(store, "polish", "playback.md"), "Add a pause control.\n");
  assert.notEqual(run("remember", ...key, original).status, 0);
  const saved = ok("list", "polish");
  assert.match(saved, /Add a pause control/);
  assert.doesNotMatch(saved, /Let me step/);

  ok("revise", ...key, "Pause on the first bad frame.");
  const revised = ok("list", "polish");
  assert.match(revised, /Pause on the first bad frame/);
  assert.doesNotMatch(revised, /Add a pause control/);
  ok("forget", ...key);
  const remaining = ok("list", "polish");
  assert.match(remaining, /Keep the shared playhead/);
  assert.doesNotMatch(remaining, /Pause on the first bad frame/);
});

test("revise and forget keep history, and restore undoes the latest change", (t) => {
  const { store, run, ok } = fixture(t);
  const key = ["polish", "focus"];
  assert.notEqual(run("restore", ...key).status, 0);
  ok("remember", ...key, "Keep the focus ring outside the border.");
  ok("revise", ...key, "Use the system focus ring.");
  ok("restore", ...key);
  assert.match(ok("list", "polish"), /outside the border/);
  ok("restore", ...key);
  assert.match(ok("list", "polish"), /system focus ring/);

  ok("forget", ...key);
  assert.doesNotMatch(ok("list", "polish"), /focus ring/);
  assert.doesNotMatch(ok("list"), /focus ring/);
  assert.equal(existsSync(join(store, ".history", ...key)), true);
  ok("restore", ...key);
  assert.match(ok("list", "polish"), /system focus ring/);
  assert.notEqual(run("restore", ...key, "extra").status, 0);
});

test("a clean package replacement fixes the bundled playbook and keeps each user's lessons private", (t) => {
  const first = fixture(t);
  const second = fixture(t);
  const playbook = "playbooks/polish.md";
  const updated = readFileSync(join(bundled, playbook), "utf8");
  writeFileSync(join(first.installed, playbook), "An older bundled playbook.\n");
  first.ok("remember", "polish", "comparison", "Use side-by-side examples.");
  second.ok("remember", "polish", "comparison", "Use a single switchable preview.");
  const beforeUpdate = first.ok("list", "polish");

  rmSync(first.installed, { recursive: true });
  cpSync(bundled, first.installed, { recursive: true });
  assert.equal(readFileSync(join(first.installed, playbook), "utf8"), updated);
  const afterUpdate = first.ok("list", "polish");
  assert.equal(afterUpdate, beforeUpdate);
  assert.match(afterUpdate, /Use side-by-side examples/);
  assert.doesNotMatch(afterUpdate, /single switchable preview/);
  assert.match(second.ok("list", "polish"), /single switchable preview/);
});

test("invalid routes and lesson IDs cannot cross the store boundary", (t) => {
  const { root, run, ok } = fixture(t);
  ok("remember", "polish", "safe", "Keep me.");
  const before = ok("list");
  for (const [route, id] of [
    ["../escaped", "x"],
    ["polish", "../../escaped"],
    ["unknown-route", "x"],
  ]) {
    assert.notEqual(run("remember", route, id, "Outside.").status, 0);
  }
  assert.equal(existsSync(join(root, "escaped")), false);
  assert.equal(existsSync(join(root, "escaped.md")), false);
  assert.equal(ok("list"), before);
});
