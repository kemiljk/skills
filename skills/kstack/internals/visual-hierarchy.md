# Visual hierarchy (kstack internal)

Not a separately invocable skill. Use only when a playbook step loads this module.

Decide scanning order, grouping, type scale, density, and contrast so the primary task is obvious. This is structure in service of comprehension, not decorative taste.

## Steps

1. Name the primary task and the first thing a user must notice to start it.
2. Order the remaining information by decision dependency: what must be understood before the next action.
3. Group related controls and content; separate unrelated ones with space or structure, not chrome for its own sake.
4. Set a restrained type and weight scale: one dominant signal, clear supporting text, quiet metadata.
5. Check density: enough information to act, not so much that equal-weight blocks compete.
6. Verify contrast and resting-state clarity without hover or animation. If motion or delight is needed later, leave that to `dxe-fluid-design`, `dxe-ui-motion-polish`, or `dxe-product-delight`.
7. Prefer representative content when judging hierarchy. If placeholders are hiding structure, load `dxe-real-content-design` instead of guessing.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| One clear entry point into the task | Equal-weight card or button forests |
| Grouping that matches the decision order | Decorative separators that invent false groups |
| Type scale tied to meaning | Novelty sizes or display type that outrank the task |
| Calm negative space that isolates the primary action | Filling empty regions because they look unfinished |
| Hierarchy that survives narrow widths | Desktop-only scanning order |

## Acceptance

- A colleague can state the primary action after a three-second look.
- Secondary actions read as secondary at resting state.
- Long or short real content does not collapse the order of importance.
- Narrow and wide layouts preserve the same reading priority.

## Boundaries

- Cutting unexplained chrome belongs to `dxe-subtractive-design`.
- Platform control choice belongs to `dxe-semantic-html-first` or the native platform skill.
- Do not invent a parallel design system; use existing tokens and type roles when present.
