---
name: kstack
description: "Do design-engineering work by auto-routing through the public dxe skill suite. Use when the user asks for kstack, or for ordinary UI/product craft jobs (shaping direction, exploring options, building or refining an interface, polishing motion and feel, hardening a prototype, evolving a design system, cleaning generative UI, reviewing a surface, or reviewing a portfolio) without requiring them to name a playbook or specialist."
license: MIT
---

# kstack

Infer the job from what the user asked for, pick **one** route, and run it. Do not ask them to choose a playbook, spine, or specialist unless two product jobs are truly ambiguous and the answer would change the work.

Public leaf skills live adjacent at `../<skill-name>/SKILL.md`. Gap steps load from [`internals/`](internals/) in this folder. Internals are not separately invocable.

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
9. If a required public skill is missing from both discovery and `../<skill>/SKILL.md`, continue with what remains, disclose the gap briefly, and do not invent that skill’s detailed guidance.
10. **Stay quiet about machinery.** In user-facing replies, lead with the outcome. Mention the route name only when it helps (for example in a short header). Do not quiz the user about spines, internals, or which specialist to load.

## Match a route

An explicit `kstack <route>` or a clearly named mode wins. A path after `kstack` scopes the run. Otherwise infer:

| User intent (examples) | Route |
| --- | --- |
| review, audit, dxe pass, what’s wrong with this UI | `review` |
| what should this be, settle direction, intention | `shape` |
| show options, explore directions, variants | `explore` |
| build, implement, add this UI, make this screen | `build` |
| motion, feel, laggy, delight, polish the interaction | `polish` |
| ship it, harden, productionise, empty/error/auth gaps | `harden` |
| design system, token, primitive, shared component migration | `system` |
| deslop, AI slop, generic UI, template residue | `deslop` |
| portfolio, hiring manager bar | `portfolio` |

If two routes are equally plausible, ask **one** product question (for example “Do you want options to compare, or a single direction to build?”), then proceed. For multi-phase work, run only the route for the **current** phase.

Bare `kstack` with a concrete UI/product ask still auto-routes. Bare `kstack` with no task: ask what they want done.

## How to run

1. State the inferred route briefly to yourself; open [`playbooks/<route>.md`](playbooks/) and copy its steps into the todo list.
2. For each step:
   - `dxe-*` or `dxe` → read `../<name>/SKILL.md` and follow it for that step only.
   - `internal:<name>` → read `internals/<name>.md` and follow it.
3. Load optional triggers only when the playbook’s trigger table matches evidence or an explicit ask.
4. Deliver the work. End with the compact report below when a report is useful; skip ceremony for tiny edits.

## Routes

| Route | File | Job |
| --- | --- | --- |
| `review` | [playbooks/review.md](playbooks/review.md) | Hand off to `dxe` |
| `shape` | [playbooks/shape.md](playbooks/shape.md) | Settle direction before build |
| `explore` | [playbooks/explore.md](playbooks/explore.md) | Compare directions, then wait for a pick |
| `build` | [playbooks/build.md](playbooks/build.md) | Implement a chosen or clear UI direction |
| `polish` | [playbooks/polish.md](playbooks/polish.md) | Improve motion, affordance, and feel |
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
