---
name: kstack
description: "Do design-engineering work by auto-routing through the public dxe skill suite. Use when the user asks for kstack, checks its installation, or asks for ordinary UI/product craft jobs (shaping direction, exploring options, building or refining an interface, polishing motion and feel, hardening a prototype, evolving a design system, cleaning generative UI, reviewing a surface, verifying a named UI change, or reviewing a portfolio) without requiring them to name a playbook or specialist."
license: MIT
---

# kstack

Infer the job from what the user asked for, pick **one** route, and run it. Do not ask them to choose a playbook, spine, or specialist unless two product jobs are truly ambiguous and the answer would change the work.

Resolve a public specialist from the current agent’s discovered skills or from `../<skill-name>/SKILL.md` relative to this file. A playbook’s links are relative to that playbook. Internal steps live in [`internals/`](internals/) and only run through a playbook.

`dxe` remains the coordinated **review** engine. `kstack` is the default way into task-shaped work; it calls `dxe` when the job is a review or needs verification.

## Hard rules

1. **Auto-route.** Match the user’s words and materials to one route below. Prefer ordinary language (“make this trustworthy”, “this feels cheap”, “strip the slop”) over requiring route names.
2. **One route per run.** Do not blend routes or load the whole suite.
3. **Follow the route in order.** Read only the named public skills and `internals/` modules for that route.
4. **Triggers only when evidence or the request fires them.** No quota to touch every phase.
5. **Public `dxe*` only for leaf skills.** Never route `kk-*` or third-party UI skills.
6. **Internals stay inside kstack.** Load them by relative path. Never tell the user to invoke them alone.
7. **Prefer an existing public skill** when it already owns the decision (for example motion → `dxe-fluid-design`).
8. **Mutation follows the route.** `review` and `portfolio` are read-only unless the user also asks to fix. Other routes may edit within the requested scope.
9. Check the skills needed for the chosen route as you reach them. If one is missing, name it, do the work the available guidance supports, and give the install command when helpful. If the route depends on one missing specialist for its main outcome (for example, review without `dxe`), say that the route could not be completed. Keep any independent observations clearly scoped.
10. **Stay quiet about machinery.** In user-facing replies, lead with the outcome. Mention the route name only when it helps (for example in a short header). Do not quiz the user about spines, internals, or which specialist to load.

## Check an installation

`kstack doctor [route]` (or `kstack setup [route]`) is a read-only check. Run `node scripts/doctor.mjs [route]` relative to this skill directory. Pass `--skills-dir <path>` for each additional directory the current host uses for skill discovery. If Node is unavailable, check the selected playbook and its referenced files directly. A path on disk confirms the file is available there. The host decides which skills it can invoke.

Doctor lists missing files and the install command. It does not install or configure anything. Conditional specialists in a route's inventory matter only when their trigger applies. Ordinary tasks go straight to routing and do not require a setup pass.

## Match a route

An explicit `kstack <route>` wins. A path after the route scopes the work. Otherwise infer from the requested outcome, even when the user mentions a skill, technology, or symptom that could fit several routes.

- A request to assess an existing screen is `review`. To check a named UI change or regression without edits, use `review` in `dxe quick` mode, scoped to the changed surface. Use `harden` for failures that threaten real use, such as lost input or broken recovery. Choose `system` when the shared contract must change, even if one screen exposed the problem.
- Use `shape` to settle what belongs in the product, `explore` to compare directions, and `build` once there is a direction to implement. Use `polish` for a bounded fix to an existing surface, including responsive layout, focus and input behaviour, or motion. Start with the reported state. If the fix requires changing a shared contract, hand off to `system`.
- A hiring assessment goes to `portfolio`. An explicit request to remove generative or generic interface residue goes to `deslop`.
- Leave standalone writing, PR merges, deployment, dependency updates, and other repository maintenance to the relevant workflow. “Ship this” goes to `harden` when the job is making an interface ready for real use.

| User intent (examples) | Route |
| --- | --- |
| review, audit, dxe pass, what’s wrong with this UI | `review` |
| verify a named UI change, check focus or a breakpoint after a fix | `review` in `dxe quick` mode |
| what should this be, settle direction, intention | `shape` |
| show options, explore directions, variants | `explore` |
| build, implement, add this UI, make this screen | `build` |
| fix this focus ring, menu alignment, responsive overflow, motion, or interaction feel | `polish` |
| harden the UI, productionise a prototype, fix recovery or data loss | `harden` |
| design system, token, primitive, shared component migration | `system` |
| deslop, AI slop, generic UI, template residue | `deslop` |
| portfolio, hiring manager bar | `portfolio` |

If two routes are equally plausible, ask **one** product question (for example “Do you want options to compare, or a single direction to build?”), then proceed. For multi-phase work, run only the route for the **current** phase.

Bare `kstack` with a concrete UI/product ask still auto-routes. Bare `kstack` with no task: ask what they want done.

## How to run

1. Open the chosen playbook and scan its steps and optional triggers before working. Load matching guidance before the decision or edit it informs. Recheck the triggers when new evidence changes the work.
2. Work through the playbook in order, staying inside the user’s requested scope. Treat a supplied brief or verified decision as the starting point. If an approved option is referenced, look for it in the supplied context before asking for it. For a narrow fix, skip steps that cannot change the edit or its verification.
   - Resolve and read each public skill as its step or trigger calls for it.
   - Open internal steps from `internals/` only at the point of use.
3. If the user has authorised a subsequent phase, finish the current route at its handoff, then start the next route with the agreed decision. Do not restart the brief.
4. Deliver the work. End with the compact report below when a report is useful; skip ceremony for tiny edits.

## Routes

| Route | File | Job |
| --- | --- | --- |
| `review` | [playbooks/review.md](playbooks/review.md) | Hand off to `dxe` |
| `shape` | [playbooks/shape.md](playbooks/shape.md) | Settle direction before build |
| `explore` | [playbooks/explore.md](playbooks/explore.md) | Compare directions, then wait for a pick |
| `build` | [playbooks/build.md](playbooks/build.md) | Implement a chosen or clear UI direction |
| `polish` | [playbooks/polish.md](playbooks/polish.md) | Refine an existing surface or interaction |
| `harden` | [playbooks/harden.md](playbooks/harden.md) | Make a prototype trustworthy |
| `system` | [playbooks/system.md](playbooks/system.md) | Evolve shared components, tokens, or APIs |
| `deslop` | [playbooks/deslop.md](playbooks/deslop.md) | Strip generative residue and rebuild what remains |
| `portfolio` | [playbooks/portfolio.md](playbooks/portfolio.md) | Hiring-manager portfolio review |

## Report

Keep this short and secondary to the actual deliverable:

```markdown
# kstack · [route] · [scope]

## Goal
## Path taken
## Extra lenses (or none)
## Outcome
## Verification
## Limits
```

“Path taken” may list public skills and internals for maintainers; do not require the user to care. For `review` and `portfolio`, keep that skill’s native report and prepend only the kstack header.

## Done when

- The user’s job was inferred and one route ran without unnecessary process questions.
- Only warranted skills and internals were loaded.
- The reply leads with useful outcome, not routing pedagogy.
