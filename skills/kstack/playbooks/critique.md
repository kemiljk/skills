# Playbook: critique

Judge how well a design serves its intended task and how faithfully the implementation delivers it. Preserve decisions that already work. Return a critique by default. When asked to improve the result, use the critique to guide and verify revisions.

## Steps

For visual critique, use [Make a visual judgement](../internals/visual-judgement.md) to decide which relationship is worth testing.

1. Establish the comparison. Identify the audience, the task, the surface, and the intended experience from the brief, references, existing product, and relevant personal lessons. Say what each reference establishes (for example, hierarchy from the mockup and keyboard behaviour from a working sibling). Treat deliberate platform or accessibility adaptations as design decisions. Where there is no reference, use the task and established product conventions as provisional criteria and label them.
2. Inspect before interviewing. Walk the task with representative content. Compare the reference and the running implementation at matching dimensions, theme, and state. Inspect the source behind meaningful differences. Use [Refine a rendered surface](../internals/visual-craft.md) for hierarchy, typography, spacing, and composition. Use [interaction contracts](../../dxe-interaction-contracts/SKILL.md) to check the consequential input, focus, feedback, and recovery states. With only a mockup, critique what it shows and identify what needs a runnable build. With only code, distinguish an observed implementation decision from its predicted visual effect.
3. Revisit the brief if inspection reveals a choice that would change the judgement. Show the tension between the intended effect and the observed result. If the user says it feels wrong, offer two plausible readings grounded in the artifact. Use their answer to revise the criteria.
4. Prioritise the gaps by consequence for the task. For each material finding, give the expected experience, what actually happens, the evidence or reproduction, and the change worth trying. Identify whether the design decision itself needs work or whether a sound decision was lost in implementation. Mark taste judgements and unverified hypotheses. Call out specific strengths worth preserving. For feedback alone, finish with the most valuable next revision and how to judge it.
5. When revisions are requested, capture the baseline, make the highest-impact coherent change, and repeat the comparison under the original conditions. Exercise the affected interaction and a nearby state that could regress. If the revision misses the criterion, explain what the new evidence changed and try again. Finish when the agreed criteria hold and remaining suggestions are discretionary, or name the missing evidence or user decision that prevents a verdict. Deliver matched evidence, changes, and remaining trade-offs.

## Optional triggers

| Trigger | Read |
| --- | --- |
| The user asks for a second visual opinion | [Ask for a second visual opinion](../internals/second-opinion.md) once the brief and evidence are ready, before settling the verdict |
| Inspection leaves the intended priority or experience open and the answer would change the verdict | [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) to resolve that choice |
| The wrong element wins attention | [Visual hierarchy](../../dxe-visual-hierarchy/SKILL.md) |
| Labels or example content obscure the task | [Interface copy](../../dxe-interface-copy/SKILL.md) or [real content](../../dxe-real-content-design/SKILL.md), according to the finding |
| A transition differs from the reference in motion | [Interrogate animation](../../dxe-interrogate-animation/SKILL.md) and compare recordings at the decisive frames |
| The mismatch originates in a shared component | [Design system evolution](../../dxe-design-system-evolution/SKILL.md) and inspect representative callers before changing the contract |
| The promised outcome continues across screens, channels, or roles | [Trace the journey](../internals/journey.md) and identify which handoff the evidence supports challenging |
