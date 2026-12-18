# Playbook: polish

Refine an existing surface. Start with the reported behaviour, layout, or feel.

## Steps

1. Reproduce the issue at the relevant input, width, theme, or device. When matching an existing design, choose an accepted sibling before editing. Capture both at the same width, theme, and interaction state, and name the parts that should match, such as containers, controls, and spacing.
2. Edit the affected surface, preserving the existing design and behaviour outside the fix.
3. Read [`dxe`](../../dxe/SKILL.md) in `quick` mode for scoped verification. Repeat the original interaction. For a sibling match, compare the final render with the original reference under the same conditions. Use an image diff of the matching region when exact parity is requested. Check a nearby state or consumer when it shares the changed behaviour.

## Optional triggers

| Trigger | Read |
| --- | --- |
| A target jumps during loading or input, or a layout fails between widths | [Check layout stability](../internals/layout-stability.md) before changing the constraint |
| The request is about visual quality, finish, or fitting the product’s visual language | [Refine a rendered surface](../internals/visual-craft.md) before choosing the edit and again when judging the result |
| Reading order is unclear, type breaks at the target width, or an image crop obscures the intended focal point | [`dxe-visual-hierarchy`](../../dxe-visual-hierarchy/SKILL.md) |
| The surface is busy, repetitive, or carries chrome without a job | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md), before reordering what remains |
| Labels, buttons, or empty, error, or loading messages are vague or wrong | [`dxe-interface-copy`](../../dxe-interface-copy/SKILL.md) |
| It feels slow, unresponsive, or people get feedback too late | Measure first, then [`dxe-perceived-performance`](../../dxe-perceived-performance/SKILL.md); go to motion guidance only if an animation is the delay |
| Springs, gestures, interruptible movement, reordering, or shared-element and layout continuity affect the interaction | [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) |
| Motion needs coordinating or removing, feels abrupt, or leaves the wrong state after interruption | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| A transition differs from a running reference, or it flashes, ghosts, jumps, or stalls | [`dxe-interrogate-animation`](../../dxe-interrogate-animation/SKILL.md) |
| The shape, label, or state of a control obscures what someone can do | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |
| A narrow viewport, zoom level, or direction breaks the web layout | [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md). Test the failing viewport or direction and a nearby working case. |
| Focus, keyboard input, accessible state, or reduced motion needs attention | Choose [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md), [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md), or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) for the affected platform |
| The interaction’s state changes or interruption behaviour are unclear | [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) |
| Placeholder or uniform content hides the real problem | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) |
| Useful care could improve anticipation or reliability | [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) |

## Mutation

Edit only what the polish job requires. Do not open design-system migration or hiring skills.
