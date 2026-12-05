# Playbook: explore

Use a reference to test a design idea on new content, or compare directions and finish with a choice.

## Steps

1. For a request about the person’s own taste, use [Discover a personal design preference](../internals/personal-taste.md) first. A discovery-only request ends with the comparison and their response, or the question awaiting it.
2. If product intent is unclear, read [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) and settle a brief first.
3. When a reference is supplied to establish visual direction, run the [reference study](../internals/reference-study.md). If the user only wants the study, deliver its specimen and findings here.
4. Read [`explore-directions`](../internals/explore-directions.md) and run it fully. For visual directions, [inspect the rendered options](../internals/visual-craft.md) with the same content and viewport before presenting them. Give a recommendation tied to what the comparison showed.
5. If the user reserved the choice, present the comparison and pause. If they delegated it, choose from the evidence and record why.
6. Hand the chosen direction to `build` when implementation was requested.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Representative content is missing and layouts cannot be judged | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) before finishing variants |
| Variants are drowning in chrome | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md) to quiet the comparison |

## Mutation

May create an exploration artifact in the project’s conventional scratch location. Do not edit production UI within `explore`. A selected direction can proceed to an authorised `build` phase.
