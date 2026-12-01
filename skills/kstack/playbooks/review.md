# Playbook: review

Audit an existing surface or repository. Do not re-implement `dxe` routing.

## Steps

1. Resolve mode from the request: `quick`, `review` (default), `fix`, or `exhaustive`. Honour any path scope.
2. Read [`dxe`](../../dxe/SKILL.md) and run that mode end to end.
3. Prepend the kstack header (playbook + spine) to the native `dxe` report. Do not rewrite its findings format.

## Optional triggers

| Trigger | Action |
| --- | --- |
| Hierarchy is the named defect and `dxe` has not already loaded a sufficient lens | Read [`visual-hierarchy`](../internals/visual-hierarchy.md) and fold any extra cuts into the report as nice-to-have or should-fix with evidence |

## Mutation

Read-only unless the user asked for `dxe fix` or equivalent. Then allow only the bounded fixes `dxe` permits.
