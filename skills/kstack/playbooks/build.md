# Playbook: build

Implement a chosen or already-clear UI direction.

## Steps

1. Read [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md). Use the existing brief or chosen exploration when there is one.
2. Read [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) and shape structure with representative content.
3. Read [`visual-hierarchy`](../internals/visual-hierarchy.md) and set scanning order, grouping, and scale.
4. Read [`interface-copy`](../internals/interface-copy.md) and write the user-facing strings in scope.
5. Read the guidance for the platform you’re building on:
   - Web: [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md) then [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md)
   - Apple: [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md)
   - Android: [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md)
6. Read [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) and resolve consequential behaviour (interruption, persistence, recovery).
7. Read [`dxe-design-engineering`](../../dxe-design-engineering/SKILL.md) and map intent to tokens, primitives, and code structure already in the project.
8. Read [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) and check discoverability across relevant inputs.
9. Read [`dxe-prototype-to-production`](../../dxe-prototype-to-production/SKILL.md) and cover empty, error, auth, and validation paths that the scope touches.
10. Read [`dxe`](../../dxe/SKILL.md) and run a **bounded** verify pass on the touched surfaces (`dxe` review or `dxe fix` only if the user asked to fix during verify). Prefer representative sampling over exhaustive mode.

## Optional triggers

| Trigger | Read |
| --- | --- |
| No direction has been chosen yet and options would change the build | [`explore-directions`](../internals/explore-directions.md) then pause; do not build unpicked variants |
| Gestures, springs, shared-element, or interruptible motion | [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) |
| Motion feels cheap, laggy, or decorative | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| A clear opportunity for useful care/polish | [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) |
| Draft looks generative or template-like | [`dxe-ai-output-judgement`](../../dxe-ai-output-judgement/SKILL.md) |
| Recurring setup, waiting, or interruption makes repeated work costly | [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) |
| The change reaches an existing shared component and its callers | [`dxe-design-system-evolution`](../../dxe-design-system-evolution/SKILL.md) to check reuse and compatibility |

## Mutation

Implement within the requested scope. Preserve unrelated work and existing design-system materials.
