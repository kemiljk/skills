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
    } else if ((routes.has(arg) || arg === "auto") && !requestedRoute) {
      requestedRoute = arg;
    } else {
      throw new Error(
        `Expected one route (auto, ${[...routes].join(", ")}) or --skills-dir <path>.`,
      );
    }
  }

  const required = new Set();
  const workflowRequired = new Set();
  const platforms = new Map();
  const conditional = new Set();
  const missingInternal = new Set();
  const skillLink = /\]\(\.\.\/\.\.\/(dxe(?:-[a-z-]+)?)\/SKILL\.md\)/g;
  if (!checkFile(join(stackDir, "scripts", "learning.mjs")))
    missingInternal.add("scripts/learning.mjs");
  if (!requestedRoute || requestedRoute === "auto") {
    for (const file of ["internals/auto.md", "internals/pr-evidence.md", "internals/visual-craft.md"]) {
      if (!checkFile(join(stackDir, file))) missingInternal.add(file);
    }
    if (!missingInternal.has("internals/auto.md")) {
      const source = readFileSync(join(stackDir, "internals/auto.md"), "utf8");
      for (const [, name] of source.matchAll(skillLink)) {
        workflowRequired.add(name);
        required.add(name);
      }
    }
  }
  for (const route of requestedRoute && requestedRoute !== "auto" ? [requestedRoute] : routes) {
    const playbook = join(stackDir, "playbooks", `${route}.md`);
    if (!checkFile(playbook)) {
      missingInternal.add(`playbooks/${route}.md`);
      continue;
    }
    const source = readFileSync(playbook, "utf8");
    const [steps, ...rest] = source.split(/^## Optional triggers$/m);
    for (const line of steps.split("\n")) {
      const platform = line.match(/^\s*-\s*(Web|Apple|Android):/);
      for (const [, name] of line.matchAll(skillLink)) {
        if (platform) {
          if (!platforms.has(route)) platforms.set(route, new Map());
          const options = platforms.get(route);
          if (!options.has(platform[1])) options.set(platform[1], []);
          options.get(platform[1]).push(name);
        } else {
          required.add(name);
        }
      }
    }
    for (const [, name] of rest.join("\n").matchAll(skillLink)) {
      conditional.add(name);
    }
    for (const [, file] of source.matchAll(
      /\]\(\.\.\/(internals\/[a-z-]+\.md)\)/g,
    )) {
      if (!checkFile(join(stackDir, file))) missingInternal.add(file);
    }
  }

  const present = (name) =>
    [...skillDirs].some((dir) => checkFile(join(dir, name, "SKILL.md")));
  const platformSkills = new Set(
    [...platforms.values()].flatMap((options) => [...options.values()].flat()),
  );
  for (const name of [...required, ...platformSkills]) conditional.delete(name);

  const missingRequired = [...required].sort().filter((name) => !present(name));
  const routesWithoutPlatform = [...platforms]
    .filter(([, options]) =>
      ![...options.values()].some((names) => names.every(present)),
    )
    .map(([route]) => route);
  const missingPlatform = [...platformSkills].sort().filter((name) => !present(name));
  const missingConditional = [...conditional]
    .sort()
    .filter((name) => !present(name));

  const scope = requestedRoute ?? "all routes";
  const total = required.size + platformSkills.size + conditional.size;
  const missingCount =
    missingRequired.length + missingPlatform.length + missingConditional.length;
  console.log(`kstack doctor (${scope})`);
  console.log(`Checked: ${[...skillDirs].join(", ")}`);
  console.log(`Public skills found: ${total - missingCount}/${total}`);
  if (missingInternal.size)
    console.log(`Missing kstack files: ${[...missingInternal].join(", ")}`);
  if (missingRequired.length)
    console.log(
      `Public skills absent from these directories: ${missingRequired.join(", ")}`,
    );
  if (routesWithoutPlatform.length)
    console.log(
      `No platform skill found for: ${routesWithoutPlatform.join(", ")}`,
    );
  if (missingPlatform.length)
    console.log(
      `Platform skills not installed (fine if you don't build for that platform): ${missingPlatform.join(", ")}`,
    );
  if (missingConditional.length)
    console.log(
      `Optional skills not installed (used only when a trigger applies): ${missingConditional.join(", ")}`,
    );
  const blocking = missingInternal.size ||
    (requestedRoute === "auto"
      ? missingRequired.some((name) => workflowRequired.has(name))
      : missingRequired.length || routesWithoutPlatform.length);
  if (missingCount || missingInternal.size) {
    console.log("No skills were installed or configured.");
    console.log("Optional full install from your project: npx skills add kemiljk/skills --skill '*'");
    console.log("If you choose to install, select the same agent.");
  }
  if (blocking) return 1;
  if (requestedRoute === "auto") {
    console.log("Auto workflow files and kickoff skills are present. Check the selected playbook to see which specialists this job needs.");
    return 0;
  }
  console.log(
    "Every skill this scope needs is present. Discovery depends on your agent.",
  );
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(`kstack doctor: ${error.message}`);
  process.exitCode = 2;
}
