---
name: kstack
description: "Route design-engineering work into one coherent playbook over the public dxe skill suite. Use for kstack, /kstack, or when the task needs an ordered spine (shape, explore, build, polish, harden, system, deslop, review, portfolio) rather than a single specialist or an exhaustive dump of every skill."
license: MIT
---

# kstack

Match the request to **one** playbook, open its steps as the todo list, and run only that spine. Public leaf skills live adjacent at `../<skill-name>/SKILL.md`. Gap steps load from [`internals/`](internals/) in this folder. Internals are playbook modules, not separately invocable skills.

`dxe` remains the coordinated **review** engine. `kstack` sequences task-shaped work and calls `dxe` when a playbook needs verification.

## Hard rules

1. **One playbook per run.** Do not blend spines.
2. **Spine first.** Read only the named public skills and `internals/` modules in order.
3. **Triggers only when evidence or the request fires them.** No quota to touch every phase.
4. **Public `dxe*` only for leaf skills.** Never route `kk-*` or third-party UI skills.
5. **Internals stay inside kstack.** Load them by relative path from a playbook step. Do not tell the user to invoke them alone.
6. **Prefer an existing public skill** when it already owns the decision (for example motion → `dxe-fluid-design`).
7. **Mutation follows the playbook.** `review` and `portfolio` are read-only unless the user also asks to fix. Other playbooks may edit within the requested scope.
8. If a required public skill is missing from both discovery and `../<skill>/SKILL.md`, continue with what remains, disclose the gap, and do not invent that skill’s detailed guidance.

## Match a playbook

Infer from the request. An explicit `kstack <playbook>` wins. A path after `kstack` scopes the run.

| Signal | Playbook |
| --- | --- |
| review, dxe pass, audit | `review` |
| direction, intention, what should this be | `shape` |
| explore, options, directions, variants | `explore` |
| build, implement, add this UI | `build` |
| motion, feel, delight, laggy animation | `polish` |
| ship, harden, productionise, empty/error/auth | `harden` |
| design system, token, primitive, migration | `system` |
| deslop, AI slop, generic UI | `deslop` |
| portfolio, hiring manager bar | `portfolio` |

If two playbooks are equally plausible, ask once, then proceed. Large work that spans phases still picks the playbook for the **current** phase; do not open every playbook at once.

## How to run

1. Name the playbook and scope.
2. Open [`playbooks/<playbook>.md`](playbooks/) and copy its steps into the todo list verbatim.
3. For each step:
   - `dxe-*` or `dxe` → read `../<name>/SKILL.md` and follow it for that step only.
   - `internal:<name>` → read `internals/<name>.md` and follow it.
4. Load optional triggers only when the playbook’s trigger table matches evidence or an explicit ask.
5. End with the report contract below.

## Playbooks

| Playbook | File | Job |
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

```markdown
# kstack — [playbook] — [scope]

## Goal
## Spine followed
## Triggers loaded (or none)
## Internals used (or none)
## Outcome
## Verification
## Limits
```

For `review` and `portfolio`, keep that skill’s native report and prepend only the kstack header (playbook + spine).

## Done when

- Exactly one playbook ran.
- Every spine step was considered; only warranted triggers and internals were loaded.
- Public skills were resolved from adjacent paths when needed.
- The report names the spine, triggers, internals, verification, and limits.
