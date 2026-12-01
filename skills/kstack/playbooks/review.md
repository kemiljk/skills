# Playbook: review

Audit an existing surface or repository. Do not re-implement `dxe` routing.

## Steps

1. Resolve mode from the request. Default to `review` for an open-ended assessment. Use `quick` for a named regression check. Use `fix` when the user requests audit and repair together, or `exhaustive` when they ask for exhaustive coverage. Honour any path scope.
2. Read [`dxe`](../../dxe/SKILL.md) and run that mode. For a named check, use the diff or stated change to reproduce the affected interaction, input, theme, viewport, or device. Compare with the previous behaviour when available. Say which evidence you could collect.
3. Prepend the kstack header (`kstack · review · [scope]`) to the native `dxe` report. Do not rewrite its findings format.

## Optional triggers

| Trigger | Action |
| --- | --- |
| Hierarchy is the named defect and `dxe` has not already loaded a sufficient lens | Read [`visual-hierarchy`](../internals/visual-hierarchy.md) and fold any extra cuts into the report as nice-to-have or should-fix with evidence |

## Mutation

Read-only unless the user asked for `dxe fix` or equivalent. Then allow only the bounded fixes `dxe` permits.
