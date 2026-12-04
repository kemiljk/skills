# Playbook: explore

Compare directions, then wait for a pick before implementation.

## Steps

1. If product intent is unclear, read [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) and settle a brief first.
2. Read [`explore-directions`](../internals/explore-directions.md) and run it fully. For visual directions, [inspect the rendered options](../internals/visual-craft.md) with the same content and viewport before presenting them. Give a recommendation tied to what the comparison showed.
3. Pause for the user’s pick. Do not start production implementation in this playbook.
4. When the user chooses a direction or asks to build one, say that `build` is the next playbook and stop unless they already asked to continue.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Representative content is missing and layouts cannot be judged | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) before finishing variants |
| Variants are drowning in chrome | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md) to quiet the comparison |

## Mutation

May create an exploration artifact in the project’s conventional scratch location. Do not edit production UI until a later `build` run (or an explicit build ask in the same message after a pick).
