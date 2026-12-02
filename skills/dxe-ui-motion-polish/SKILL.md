---
name: dxe-ui-motion-polish
description: "Fix motion that makes a UI feel cheap, laggy, or decorative: animation frequency, easing, duration, scale origins, and compositor-friendly performance. Use when an interface feels sluggish, animations use ease-in or default CSS curves, or polish is needed without adding spectacle."
license: MIT
---

# UI Motion Polish

Cheap-feeling interfaces usually fail on timing, easing, and restraint, not on missing decoration. Motion should make the product feel native and immediate.

## Composition with other skills

- This skill owns **frequency, easing, duration, origins, and the anti-patterns that make motion feel cheap**.
- `dxe-fluid-design` owns **springs, physical continuity, gesture feel, and layout continuity**. Defer to it when a gesture or interruption is the problem.
- `dxe-perceived-performance` owns **feedback and loading states during waits**.
- `dxe-product-delight` owns **whether polish is care or novelty**.
- `dxe-modern-css-html` owns **the most native implementation** that can still deliver the motion.

## Animate only what earns it

- Frequency decides motion. Do not animate actions people trigger 100+ times a day.
- Never animate keyboard-triggered actions. Motion makes shortcuts feel delayed.
- Instant snap beats delight in power tools. Raycast has no open or close animation for this reason.
- Every animation needs a job: feedback, spatial context, or a state change. Cut pure decoration.

## Fix easing curves

- Never use ease-in for UI. A slow start makes the app feel laggy at the moment people are watching.
- Use ease-out for entering and exiting elements so motion starts fast and feels instant.
- Use ease-in-out only when elements already on screen move or morph position.
- Replace weak default CSS curves with a strong ease-out such as `cubic-bezier(0.23, 1, 0.32, 1)`.

## Keep standard UI under 300ms

- Stay under 300ms for standard chrome such as buttons, menus, tooltips, and popovers. Larger layout and route transitions follow `dxe-fluid-design` (about 200–350ms or a damped spring). A 180ms dropdown feels far snappier than 400ms.
- Match duration to size: buttons 100–160ms, tooltips 125–200ms, dropdowns 150–250ms.
- A faster-spinning loader makes waits feel shorter even when the load time is identical.
- Delay the first tooltip to prevent accidents, then open adjacent tooltips with no delay.

## Respect real-world physics

- Never animate from `scale(0)`. Real objects do not spawn from nothing; start around `scale(0.95)`.
- Add `transform: scale(0.97)` on button `:active` states for immediate tactile confirmation.
- Scale popovers from their trigger with `transform-origin`; keep dialogs and modals centered.
- Add a subtle 2px blur during awkward crossfades so two states blend into one morph.

## Make gestures interruptible

- Use CSS transitions or springs, not keyframes. Keyframes restart from zero mid-flight.
- Springs keep velocity when someone reverses a drag or presses Escape mid-motion.
- Dismiss drawers on flick velocity (about 0.11 px/ms, which is roughly 110 px/s) or distance, with friction past the boundary. `dxe-fluid-design` covers the gesture model in full.
- Capture pointer events on drag and ignore extra touch points so fingers never jump the UI.

## Never drop frames under load

- Animate only `transform` and `opacity` so motion stays GPU-bound and skips layout and paint.
- Never update a parent CSS variable during drag; it recalculates every child's styles.
- CSS animations of `transform` and `opacity` can run on the compositor and stay smooth during heavy main-thread work; other properties cannot.

## Handle edge cases invisibly

- Wrap hover effects in `@media (hover: hover) and (pointer: fine)` so taps never stick.
- Honor `prefers-reduced-motion` by cutting spatial travel while keeping clear fades.
- Pause transient timers when a tab is hidden, and keep stacked notifications visually continuous. Sonner's toast behaviour is a useful reference.

## Ship sharp defaults

- Most people never tweak config. Default easing, timing, and styling must ship sharp.
- Cut setup friction: one provider mount should be enough to call the API from anywhere.
- Test at 2–5× slow motion in DevTools, then review again the next day.

Taste is trained by studying products that feel native, using them daily, and naming why a 160ms curve works instead of stopping at "vibes." Unseen details compound. People rarely name the curve, but they feel cheap UI.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| Instant response on frequent or keyboard actions | Open/close animation on a command palette |
| Strong ease-out on enter and exit | `ease-in` or default `ease` on UI chrome |
| Durations under 300ms for standard UI | 400ms dropdowns and sluggish loaders |
| Enter from ~`scale(0.95)` | `scale(0)` entrances |
| Transitions or springs | Locked keyframe sequences mid-gesture |
| `transform` and `opacity` | Updating a parent CSS variable while dragging |

## Review checklist

- [ ] Is frequent or keyboard-triggered motion removed?
- [ ] Does every remaining animation have a job?
- [ ] Is ease-in absent from enter and exit?
- [ ] Are standard UI durations under 300ms and sized to the object?
- [ ] Do entrances start near `scale(0.95)`, and do buttons confirm press at `scale(0.97)`?
- [ ] Can gestures reverse mid-motion without restarting?
- [ ] Are only compositor-friendly properties animating during interaction?
- [ ] Is hover gated to fine pointers, and is there a reduced-motion path that keeps meaning?
- [ ] Have defaults been inspected at 2–5× slow motion?

## Sources

Distilled from Emil Kowalski's timing, easing, and polish guidance, as compiled in [Kartik's post](https://x.com/1kartikkabadi1/status/2126699052217843994) and its [source notes](https://x.com/1kartikkabadi1/status/2126699055229395020):

- [You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)
- [7 Practical Animation Tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- [Developing Taste](https://emilkowal.ski/ui/developing-taste)
- [Good vs Great Animations](https://emilkowal.ski/ui/good-vs-great-animations)
- Why Animations Matter (emilkowal.ski, 2024)
- [Building a Toast Component](https://emilkowal.ski/ui/building-a-toast-component)
- [Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)
