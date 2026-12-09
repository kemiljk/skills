import {
  existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync,
  renameSync, rmdirSync, unlinkSync, writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join, resolve, sep } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const skill = dirname(dirname(fileURLToPath(import.meta.url)));
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validId = (value) => value?.length <= 64 && slug.test(value);
const routes = readdirSync(join(skill, "playbooks"))
  .filter((name) => name.endsWith(".md")).map((name) => name.slice(0, -3));

// Resolve symlinks even when the final directories don't exist yet.
function physicalPath(path) {
  if (existsSync(path)) return realpathSync(path);
  return join(physicalPath(dirname(path)), basename(path));
}

function storePath(scope) {
  const config = process.env.XDG_CONFIG_HOME;
  const base = config && isAbsolute(config) ? config : join(homedir(), ".config");
  const path = process.env.KSTACK_LEARNING_DIR ?? join(base, "kstack", "learning");
  if (!isAbsolute(path)) throw new Error("KSTACK_LEARNING_DIR must be absolute.");
  const store = physicalPath(resolve(path));
  let protectedDir = realpathSync(skill);
  for (let dir = protectedDir; dir !== dirname(dir); dir = dirname(dir)) {
    if (existsSync(join(dir, ".git"))) {
      protectedDir = dir;
      break;
    }
  }
  const target = join(store, scope ?? "");
  if (target === protectedDir || target.startsWith(protectedDir + sep))
    throw new Error("Choose a learning directory outside the installed skill and its repository.");
  return store;
}

function checkScope(dir) {
  const stat = lstatSync(dir, { throwIfNoEntry: false });
  if (stat && !stat.isDirectory()) throw new Error(`Expected a lesson directory at ${dir}`);
  return Boolean(stat);
}

function readLesson(file) {
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return undefined;
  if (!stat.isFile()) throw new Error(`Expected a regular Markdown file at ${file}`);
  return readFileSync(file, "utf8");
}

function list(store, route) {
  if (!existsSync(store)) return;
  const scopes = route ? [...new Set(["all", route])] :
    readdirSync(store, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && validId(entry.name))
      .map((entry) => entry.name).sort();
  for (const scope of scopes) {
    const dir = join(store, scope);
    if (!checkScope(dir)) continue;
    for (const name of readdirSync(dir).sort()) {
      if (!name.endsWith(".md") || !validId(name.slice(0, -3))) continue;
      const text = readLesson(join(dir, name));
      if (text !== undefined) console.log(`[${scope}/${name.slice(0, -3)}] ${text.trimEnd()}`);
    }
  }
}

// Keep each replaced or forgotten version so a change can be undone.
function history(store, scope, id) {
  return join(store, ".history", scope, id);
}

function archive(store, scope, id, text) {
  const dir = history(store, scope, id);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  for (let n = 0; ; n++) {
    try {
      writeFileSync(join(dir, `${stamp}-${String(n).padStart(3, "0")}.md`), text, { flag: "wx", mode: 0o600 });
      return;
    } catch (error) {
      if (error.code !== "EEXIST" || n >= 999) throw error;
    }
  }
}

function latestArchive(store, scope, id) {
  const dir = history(store, scope, id);
  if (!checkScope(dir)) return undefined;
  const name = readdirSync(dir).filter((entry) => /^[0-9TZ-]+\.md$/.test(entry)).sort().pop();
  return name && join(dir, name);
}

// Serialize edits to one lesson. Other lessons and readers remain independent.
async function acquire(lock) {
  for (let attempt = 0; ; attempt++) {
    try {
      mkdirSync(lock, { mode: 0o700 });
      return;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      if (attempt >= 50) throw new Error(`Lesson is busy. Retry. If a writer was interrupted, inspect ${lock}.`);
      await wait(20);
    }
  }
}

async function main([action, scope, id, lesson, ...extra]) {
  if (scope !== undefined && !validId(scope)) throw new Error("Invalid lesson scope.");
  const store = storePath(scope);
  const dir = join(store, scope ?? "");
  if (scope && scope !== "all" && !routes.includes(scope) &&
      (action === "remember" || !checkScope(dir))) throw new Error(`Unknown route: ${scope}`);
  if (action === "list" && id === undefined) return list(store, scope);
  const bare = action === "forget" || action === "restore";
  if (!["remember", "revise", "forget", "restore"].includes(action) || !scope || !validId(id) ||
      extra.length || (bare ? lesson !== undefined : !lesson?.trim()))
    throw new Error("Usage: list [route] | remember|revise <scope> <id> <text> | forget|restore <scope> <id>");
  if (lesson && (lesson.length > 4000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(lesson)))
    throw new Error("Use a lesson of at most 4000 characters without control codes.");
  if (!checkScope(dir)) {
    if (action !== "remember") throw new Error(`No such lesson: ${scope}/${id}`);
    mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
  const file = join(dir, id + ".md");
  const lock = join(dir, "." + id + ".lock");
  const draft = join(lock, "draft");
  await acquire(lock);
  try {
    const previous = readLesson(file);
    if (action === "restore") {
      const saved = latestArchive(store, scope, id);
      if (!saved) throw new Error(`No earlier version of ${scope}/${id} to restore.`);
      const text = readLesson(saved);
      if (previous !== undefined) archive(store, scope, id, previous);
      writeFileSync(draft, text, { flag: "wx", mode: 0o600 });
      renameSync(draft, file);
      unlinkSync(saved);
      return;
    }
    if (previous === undefined && action !== "remember") throw new Error(`No such lesson: ${scope}/${id}`);
    if (action === "forget") {
      archive(store, scope, id, previous);
      unlinkSync(file);
    } else {
      const next = lesson.trim() + "\n";
      if (previous?.trim() === next.trim()) return;
      if (previous !== undefined && action === "remember")
        throw new Error(`Lesson ${scope}/${id} already exists. Use revise to replace it.`);
      if (previous !== undefined) archive(store, scope, id, previous);
      writeFileSync(draft, next, { flag: "wx", mode: 0o600 });
      renameSync(draft, file);
    }
  } finally {
    if (existsSync(draft)) unlinkSync(draft);
    rmdirSync(lock);
  }
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(`kstack learning: ${error.message}`);
  process.exitCode = 1;
}
