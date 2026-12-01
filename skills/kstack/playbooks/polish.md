# Playbook: polish

Improve motion, affordance, delight, and perceived responsiveness on an existing surface.

## Steps

1. Read [`dxe-fluid-design`](../../dxe-fluid-design/SKILL.md) and settle how interaction should feel (interruption, continuity, velocity).
2. Read [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) and fix cheap, laggy, or decorative motion.
3. Read [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) and make actions perceptible across relevant inputs.
4. Read [`dxe-product-delight`](../../dxe-product-delight/SKILL.md) and add care only where it improves anticipation or reliability.
5. Read [`perceived-performance`](../internals/perceived-performance.md) and tighten feedback latency and loading honesty on the touched paths.
6. Read [`dxe`](../../dxe/SKILL.md) and run a bounded verify pass on the touched surface.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Web implementation questions for the motion | [`dxe-modern-css-html`](../../dxe-modern-css-html/SKILL.md) after feel is decided |
| Behaviour contracts are inconsistent | [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) |
| Copy on loading or error paths is wrong | [`interface-copy`](../internals/interface-copy.md) |
| A transition changes focus, keyboard access, or reduced-motion behaviour | Choose [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md), [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md), or [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md) for the affected platform |

## Mutation

Edit only what the feel/polish job requires. Do not open design-system migration or hiring skills.
