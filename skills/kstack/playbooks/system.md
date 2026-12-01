# Playbook: system

Evolve shared components, tokens, variants, or APIs with compatibility in mind.

## Steps

1. Read [`dxe-design-system-evolution`](../../dxe-design-system-evolution/SKILL.md) and decide the bounded change, compatibility stance, and migration shape.
2. Read [`dxe-design-engineering`](../../dxe-design-engineering/SKILL.md) and map the change onto existing tokens, primitives, and code structure.
3. Read [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) and lock the behaviour the shared piece promises across states.
4. Read [`dxe`](../../dxe/SKILL.md) and run a bounded verify pass on in-scope consumers (not an exhaustive product audit unless requested).

## Optional triggers

| Trigger | Read |
| --- | --- |
| Web control semantics are part of the shared API | [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md) |
| Native platform API shape is the shared surface | matching [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md) or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) |
| Repeated consumer setup is the migration pain | [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) |
| A shared component is being sized or constrained by examples that don’t represent its real callers | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) to test long labels, missing data, and other relevant caller content |

## Mutation

Only the authorised shared-model change and necessary consumer updates in scope. Do not widen into a full visual redesign.
