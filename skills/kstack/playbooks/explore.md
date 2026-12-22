# Playbook: explore

Find visual references, research a UI decision, test a reference on new content, or compare directions and finish with a choice.

## Steps

For an explanation of a supplied effect, follow the [reference study](../internals/reference-study.md) through the explanation only. For a switchable preview of existing states, use [component states](../internals/component-states.md) and deliver the preview. When either is the whole request, stop there. If someone also asks for variants, carry the findings or selected state into the comparison.

When the user wants to find references or compare how products solve a UI problem, run the UI research trigger below first. For research alone, stop with the requested selection, moodboard, recommendation, or handoff. If asked to implement the recommendation directly, pass it and its checks to `build`. Continue below when the user wants to try the idea or compare directions.

For visual directions, use [Make a visual judgement](../internals/visual-judgement.md) while forming and comparing the options.

1. For a request about the person’s own taste, use [Discover a personal design preference](../internals/personal-taste.md) first. A discovery-only request ends with the comparison and their response, or the question awaiting it.
2. Use the auto kickoff or the supplied direction to frame the options. Settle any open decision that would change which options are worth exploring.
3. When a reference is supplied to establish visual direction, run the [reference study](../internals/reference-study.md). If the user only wants the study, deliver its specimen and findings here.
4. Read [`explore-directions`](../internals/explore-directions.md) and run it fully. For visual directions, [inspect the rendered options](../internals/visual-craft.md) with the same content and viewport before presenting them. Give a recommendation tied to what the comparison showed.
5. If the user reserved the choice, present the comparison and pause. If they delegated it, choose from the evidence and record why.
6. Hand the chosen direction to `build` when implementation was requested.

## Optional triggers

| Trigger | Read |
| --- | --- |
| The user wants visual references, a moodboard, UI precedents, or a comparison of existing patterns | [`dxe-ui-research`](../../dxe-ui-research/SKILL.md) to find work that shares a visible detail or compare how products handle a task. A supplied reference to try on new content can go straight to the reference study. |
| The user asks for a second opinion on the visual directions | [Ask for a second visual opinion](../internals/second-opinion.md) after rendering the options and before recommending one |
| The audience, task, or intended effect could change which directions are useful | [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) to resolve the specific choice before sketching |
| Representative content is missing and layouts cannot be judged | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) before finishing variants |
| Variants are drowning in chrome | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md) to quiet the comparison |

## Mutation

Research and explanation alone are read-only. For a requested moodboard, state preview, specimen, or variants, you may create an exploration artifact in the project’s conventional scratch location. Do not edit production UI within `explore`. A selected direction can proceed to an authorised `build` phase.
