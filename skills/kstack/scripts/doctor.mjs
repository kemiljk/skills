import { readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const stackDir = dirname(dirname(fileURLToPath(import.meta.url)));
const localSkills = dirname(stackDir);

function checkFile(file) {
  try {
    return statSync(file).isFile();
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return false;
    throw error;
  }
}

function main(args) {
  const routeLinks = readFileSync(join(stackDir, "SKILL.md"), "utf8").matchAll(
    /\]\(playbooks\/([a-z-]+)\.md\)/g,
  );
  const routes = new Set(Array.from(routeLinks, ([, route]) => route));
  if (!routes.size) throw new Error("No playbooks are registered in kstack.");

  const skillDirs = new Set([localSkills]);
  let requestedRoute;
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (arg === "--skills-dir") {
      const dir = args[++index];
      if (!dir || dir.startsWith("-"))
        throw new Error("--skills-dir needs a path.");
      skillDirs.add(resolve(dir));
    } else if (routes.has(arg) && !requestedRoute) {
      requestedRoute = arg;
    } else {
      throw new Error(
        `Expected one route (${[...routes].join(", ")}) or --skills-dir <path>.`,
      );
    }
  }

  const specialists = new Set();
  const missingInternal = new Set();
  for (const route of requestedRoute ? [requestedRoute] : routes) {
    const playbook = join(stackDir, "playbooks", `${route}.md`);
    if (!checkFile(playbook)) {
      missingInternal.add(`playbooks/${route}.md`);
      continue;
    }
    const source = readFileSync(playbook, "utf8");
    for (const [, name] of source.matchAll(
      /\]\(\.\.\/\.\.\/(dxe(?:-[a-z-]+)?)\/SKILL\.md\)/g,
    )) {
      specialists.add(name);
    }
    for (const [, file] of source.matchAll(
      /\]\(\.\.\/(internals\/[a-z-]+\.md)\)/g,
    )) {
      if (!checkFile(join(stackDir, file))) missingInternal.add(file);
    }
  }

  const missing = [...specialists]
    .sort()
    .filter(
      (name) =>
        ![...skillDirs].some((dir) => checkFile(join(dir, name, "SKILL.md"))),
    );
  const scope = requestedRoute ?? "all routes";
  console.log(`kstack doctor (${scope})`);
  console.log(`Checked: ${[...skillDirs].join(", ")}`);
  console.log(
    `Public skills found: ${specialists.size - missing.length}/${specialists.size}`,
  );
  if (missingInternal.size)
    console.log(`Missing kstack files: ${[...missingInternal].join(", ")}`);
  if (missing.length) {
    console.log(
      `Public skills absent from these directories: ${missing.join(", ")}`,
    );
    console.log(
      "Some skills apply only when a playbook trigger or platform matches.",
    );
  }
  if (missingInternal.size || missing.length) {
    console.log("Full install: npx skills add kemiljk/skills --skill '*'");
    console.log(
      "Run in your project, or add -g to install globally. Choose the same agent.",
    );
    return 1;
  }
  console.log(
    "All referenced skill files are present. Discovery depends on your agent.",
  );
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(`kstack doctor: ${error.message}`);
  process.exitCode = 2;
}
