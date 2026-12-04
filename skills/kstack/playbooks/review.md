# Playbook: review

Audit an existing surface or repository. Do not re-implement `dxe` routing.

## Steps

1. Resolve mode from the request. Default to `review` for an open-ended assessment. Use `quick` for a named regression check. Use `fix` when the user requests audit and repair together (including “make this accessible”), or `exhaustive` when they ask for exhaustive coverage. Honour any path scope.
2. Read [`dxe`](../../dxe/SKILL.md) and run that mode. `dxe` loads its own specialists from evidence. For a named check, use the diff or stated change to reproduce the affected interaction, input, theme, viewport, or device. Compare with the previous behaviour when available. Say which evidence you could collect.
3. Prepend the kstack header (`kstack · review · [scope]`) to the native `dxe` report. Do not rewrite its findings format.

## Optional triggers

| Trigger | Read |
| --- | --- |
| The user asks whether a surface feels finished or wants a visual critique | Use the inspection steps in [Refine a rendered surface](../internals/visual-craft.md) during the review. Tie each finding to a visible detail, its consequence, and the change you would try. Apply edits only in fix mode. |

## Mutation

Read-only unless the user asked for `dxe fix` or equivalent. Then allow only the bounded fixes `dxe` permits.
