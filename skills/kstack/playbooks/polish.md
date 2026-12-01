# Playbook: polish

Refine an existing surface. Start with the reported behaviour, layout, or feel.

## Steps

1. Reproduce the issue at the relevant input, width, theme, or device. Use only the guidance below that can change the outcome.
2. Edit the affected surface, preserving the existing design and behaviour outside the fix.
3. Read [`dxe`](../../dxe/SKILL.md) in `quick` mode for scoped verification. Repeat the original interaction. Check a nearby state or consumer when it shares the changed behaviour.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Springs, gestures, or interruptible movement affect the interaction | [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) |
| Existing motion feels abrupt, laggy, or decorative | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| The shape, label, or state of a control obscures what someone can do | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |
| A narrow viewport, zoom level, or direction breaks the web layout | [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md). Test the failing viewport or direction and a nearby working case. |
| Focus, keyboard input, accessible state, or reduced motion needs attention | Choose [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md), [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md), or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) for the affected platform |
| The interaction’s state changes or interruption behaviour are unclear | [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) |
| Users wait or get feedback too late | [`perceived-performance`](../internals/perceived-performance.md) |
| Useful care could improve anticipation or reliability | [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) |
| A label or loading or error message needs revision | [`interface-copy`](../internals/interface-copy.md) |

## Mutation

Edit only what the feel/polish job requires. Do not open design-system migration or hiring skills.
