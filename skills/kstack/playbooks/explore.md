# Playbook: explore

Compare directions and finish with a choice or a decision for the user.

## Steps

1. If product intent is unclear, read [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) and settle a brief first.
2. Read [`explore-directions`](../internals/explore-directions.md) and run it fully. For visual directions, [inspect the rendered options](../internals/visual-craft.md) with the same content and viewport before presenting them. Give a recommendation tied to what the comparison showed.
3. If the user reserved the choice, present the comparison and pause. If they delegated it, choose from the evidence and record why.
4. Hand the chosen direction to `build` when implementation was requested.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Representative content is missing and layouts cannot be judged | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) before finishing variants |
| Variants are drowning in chrome | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md) to quiet the comparison |

## Mutation

May create an exploration artifact in the project’s conventional scratch location. Do not edit production UI within `explore`. A selected direction can proceed to an authorised `build` phase.
