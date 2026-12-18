# Playbook: build

Implement a chosen or already-clear UI direction.

## Steps

1. Start with the auto kickoff, supplied brief, chosen exploration, or clear request. Resolve any open choice that would change the build before implementing the affected part.
Steps 2–4 fill what the brief or approved design leaves open. Do not redo decisions it already settles.

2. Read [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) and test the structure with representative content.
3. Read [`dxe-visual-hierarchy`](../../dxe-visual-hierarchy/SKILL.md) and set any scanning order, grouping, and emphasis the design does not specify.
4. Read [`dxe-interface-copy`](../../dxe-interface-copy/SKILL.md) and write the user-facing strings the design leaves missing or as placeholders.
5. Read the guidance for the platform you’re building on:
   - Web: [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md) then [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md)
   - Apple: [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md)
   - Android: [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md)
6. Read [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) when the UI saves, submits, deletes, or can be interrupted, and resolve what it promises. If the feature spans UI and storage, implement one action through the real persistence boundary first. For example, save one named item through the UI, reload it in a fresh view, and check that the same item is there before building the remaining states. For a UI-only prototype, exercise the agreed prototype and identify the simulated boundary.
7. Read [`dxe-prototype-to-production`](../../dxe-prototype-to-production/SKILL.md) and cover the empty, error, auth, and validation paths the scope touches.
8. Read [`dxe`](../../dxe/SKILL.md) and run a **bounded** verify pass on the touched surfaces (`dxe quick` for one surface; `dxe fix` only if the user asked to fix during verify).

## Optional triggers

| Trigger | Read |
| --- | --- |
| The build depends on a UI primitive the project may already have | Check existing components and installed versions against the required behaviour, input methods, and accessibility. Prefer a proven project primitive. Explain any capability gap before proposing another dependency. |
| An unresolved product or design decision could change what gets built | [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) to settle that choice and record how to verify it |
| Building a user-visible screen or component where composition, typography, or imagery is part of the deliverable | [Refine a rendered surface](../internals/visual-craft.md) on the first working render and carry the result into verification |
| No direction has been chosen yet and options would change the build | Run [`explore-directions`](../internals/explore-directions.md). For visual options, use [visual judgement](../internals/visual-judgement.md) while forming them and compare their renders with the same content at matching viewport sizes before choosing. Continue with the chosen direction when the user picks or has delegated the choice. |
| A Figma or design source must map onto existing tokens, primitives, or components | [`dxe-design-engineering`](../../dxe-design-engineering/SKILL.md), then [match the design](../internals/visual-craft.md#implement-a-supplied-design) at the supplied sizes |
| The change reaches an existing shared component and its callers | [`dxe-design-system-evolution`](../../dxe-design-system-evolution/SKILL.md) to check reuse and compatibility |
| Custom controls, icon-only actions, or hover-revealed actions | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |
| Data loads, saves, or searches that people wait on | [`dxe-perceived-performance`](../../dxe-perceived-performance/SKILL.md) |
| The requested outcome depends on a handoff across screens, channels, or roles | [Trace the journey](../internals/journey.md) and verify the affected boundary from both sides |
| Gestures, springs, shared-element, or interruptible motion | [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) |
| Choosing, coordinating, or removing motion across UI elements | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| A clear opportunity for useful care | [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) |
| Draft looks generative or template-like | [`dxe-ai-output-judgement`](../../dxe-ai-output-judgement/SKILL.md) |
| Recurring setup, waiting, or interruption makes repeated work costly | [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) |

## Mutation

Implement within the requested scope. Preserve unrelated work and existing design-system materials.
