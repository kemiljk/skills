# Playbook: review

Audit an existing surface or repository. Do not re-implement `dxe` routing.

## Steps

1. Resolve mode from the request. Use `review` for an open-ended assessment or “review this PR for UI regressions”. Scope the latter to the change and affected callers. Use `quick` for a specific check such as “does Escape still close the picker in this PR?” Use `fix` when the user requests audit and repair together (including “make this accessible”), or `exhaustive` when they ask for exhaustive coverage. Honour any path scope.
2. Read [`dxe`](../../dxe/SKILL.md) and run that mode. `dxe` loads its own specialists from evidence. For a named check, use the diff or stated change to reproduce the affected interaction, input, theme, viewport, or device. Compare with the previous behaviour when available. Say which evidence you could collect.
3. Prepend the kstack header (`kstack · review · [scope]`) to the native `dxe` report. Do not rewrite its findings format.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Finding code, state, or repeated work the project can remove while preserving behaviour | [`dxe-simplicity-audit`](../../dxe-simplicity-audit/SKILL.md). For a focused audit, keep the report to the requested implementation and its consumers. |
| Stress testing a component, its data, or reachable states | [Exercise the component](../internals/component-states.md) using the findings-only path |
| Auditing responsive layouts, clipping, or unexpected shifts | [Check layout stability](../internals/layout-stability.md) at the relevant sizes and moments |
| Assessing where motion helps, interferes, or breaks on interruption | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) for the audit, with [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) for direct manipulation |
| The user asks whether a surface feels finished as part of an audit | Use the inspection steps in [Refine a rendered surface](../internals/visual-craft.md) during the review. Tie each finding to a visible detail, its consequence, and the change you would try. Apply edits only in fix mode. |

## Mutation

Read-only unless the user asked for `dxe fix` or equivalent. Then allow only the bounded fixes `dxe` permits.
