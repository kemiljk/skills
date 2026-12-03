# Playbook: polish

Refine an existing surface. Start with the reported behaviour, layout, or feel.

## Steps

1. Reproduce the issue at the relevant input, width, theme, or device. Use only the guidance below that can change the outcome.
2. Edit the affected surface, preserving the existing design and behaviour outside the fix.
3. Read [`dxe`](../../dxe/SKILL.md) in `quick` mode for scoped verification. Repeat the original interaction. Check a nearby state or consumer when it shares the changed behaviour.

## Optional triggers

| Trigger | Read |
| --- | --- |
| The screen is hard to scan, everything competes, or the primary action is unclear | [`dxe-visual-hierarchy`](../../dxe-visual-hierarchy/SKILL.md) |
| The surface is busy, repetitive, or carries chrome without a job | [`dxe-subtractive-design`](../../dxe-subtractive-design/SKILL.md), before reordering what remains |
| Labels, buttons, or empty, error, or loading messages are vague or wrong | [`dxe-interface-copy`](../../dxe-interface-copy/SKILL.md) |
| It feels slow, unresponsive, or people get feedback too late | Measure first, then [`dxe-perceived-performance`](../../dxe-perceived-performance/SKILL.md); go to motion guidance only if an animation is the delay |
| Springs, gestures, interruptible movement, reordering, or shared-element and layout continuity affect the interaction | [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) |
| Existing motion feels abrupt, laggy, or decorative | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| A specific transition flashes, ghosts, or jumps and needs frame-by-frame diagnosis | [`dxe-interrogate-animation`](../../dxe-interrogate-animation/SKILL.md) |
| The shape, label, or state of a control obscures what someone can do | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |
| A narrow viewport, zoom level, or direction breaks the web layout | [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md). Test the failing viewport or direction and a nearby working case. |
| Focus, keyboard input, accessible state, or reduced motion needs attention | Choose [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md), [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md), or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) for the affected platform |
| The interaction’s state changes or interruption behaviour are unclear | [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) |
| Placeholder or uniform content hides the real problem | [`dxe-real-content-design`](../../dxe-real-content-design/SKILL.md) |
| Useful care could improve anticipation or reliability | [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) |

## Mutation

Edit only what the polish job requires. Do not open design-system migration or hiring skills.
