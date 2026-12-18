# Playbook: system

Document or evolve shared components, tokens, variants, or APIs with compatibility in mind.

## Steps

For a requested guide or component index, trace public exports into working callers. Show how to find and import the right primitive, choose a variant and semantic tokens, and recognise any deprecated path. Verify an example against the current API and representative usage. For guidance alone, stop after checking the examples and leave components, lint rules, and installed skills unchanged.

1. Read [`dxe-design-system-evolution`](../../dxe-design-system-evolution/SKILL.md) and decide the bounded change, compatibility stance, and migration shape.
2. Read [`dxe-design-engineering`](../../dxe-design-engineering/SKILL.md) and map the change onto existing tokens, primitives, and code structure.
3. When the change touches behaviour or states, read [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) and lock what the shared piece promises. Skip it for token-only or visual-only changes.
4. Read [`dxe`](../../dxe/SKILL.md) and run a bounded verify pass on in-scope consumers (not an exhaustive product audit unless requested).

## Optional triggers

| Trigger | Read |
| --- | --- |
| A shared visual change affects composition or legibility across consumers | [Inspect representative renders](../internals/visual-craft.md) in the callers most likely to diverge, such as a toolbar and a dense table using the same button |
| Theming, dark mode, or colour tokens are the shared change | Keep it in [`dxe-design-system-evolution`](../../dxe-design-system-evolution/SKILL.md)'s token guidance, then check emphasis and contrast in each theme with [`dxe-visual-hierarchy`](../../dxe-visual-hierarchy/SKILL.md) |
| Web control semantics are part of the shared API | [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md) |
| Native platform API shape is the shared surface | matching [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md) or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) |
| Repeated consumer setup is the migration pain | [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) |
| A shared component is being sized or constrained by examples that don’t represent its real callers | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) to test long labels, missing data, and other relevant caller content |

## Mutation

Only the requested guidance, authorised shared-model change, and necessary consumer updates in scope. Do not widen into a full visual redesign.
