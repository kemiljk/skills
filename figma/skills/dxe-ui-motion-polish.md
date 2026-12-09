---
name: dxe-ui-motion-polish
description: "Fix motion that makes a Figma design or Make experience feel cheap, laggy, or decorative: animation frequency, easing, duration, scale origins, and interruptible gestures. Use when prototypes feel sluggish, animations use ease-in, or polish is needed without adding spectacle."
license: MIT
---

# UI Motion Polish

Work within the selected or named scope and the user's request. Review requests produce findings without edits; implement changes when requested. Use available context, disclose inaccessible evidence, and preserve unrelated work.

Cheap-feeling interfaces usually fail on timing, easing, and restraint, not on missing decoration. Motion should make the product feel native and immediate.

## Animate only what earns it

Frequency decides motion. Do not animate actions people trigger many times a day, and never animate keyboard-triggered actions. Instant snap beats delight in power tools. Every animation needs a job: feedback, spatial context, or a state change. Cut pure decoration.

## Timing and easing

- Never use ease-in for UI. A slow start makes the interface feel laggy at the moment people are watching.
- Use ease-out for entering and exiting elements so motion starts fast and feels instant.
- Use ease-in-out only when elements already on screen move or morph position.
- Prefer a strong ease-out over weak default curves.
- Keep standard chrome such as buttons, menus, and tooltips under 300ms. A 180ms dropdown feels far snappier than 400ms. Larger layout transitions belong to `dxe-fluid-design`.
- Match duration to size: buttons 100–160ms, tooltips 125–200ms, dropdowns 150–250ms.
- A faster-spinning loader makes waits feel shorter even when the load time is identical.
- Delay the first tooltip to prevent accidents, then open adjacent tooltips with no delay.

## Origins and physics

- Never animate from a zero scale. Real objects do not spawn from nothing; start around 95% scale.
- Give buttons a slight press scale, around 97%, for immediate tactile confirmation.
- Scale popovers from their trigger; keep dialogs and modals centered.
- Soften awkward crossfades with a slight blur so two states blend into one morph.

## Interruptible, performant motion

Use transitions or springs, not locked keyframe sequences that restart mid-flight. Gestures should keep velocity when reversed or cancelled, and drawers should dismiss on flick or distance with friction past the boundary. Animate only transform and opacity during interaction. In Make, do not update a parent CSS variable while dragging; it recalculates every child's styles.

## Edge cases and defaults

Gate hover effects so taps never stick. Honor reduced motion by cutting spatial travel while keeping clear fades. Pause transient timers when a surface is hidden, and keep stacked notifications visually continuous.

Default easing, timing, and styling must ship sharp; most people never tweak them. Review motion at 2–5× slow motion, then again the next day. Taste is trained by studying products that feel native and naming why a short curve works, not by stopping at "vibes."

## Figma Design

Use the existing motion, components, and prototype settings. Set Smart Animate or prototype easing and duration to match the rules above. Show the resting state, the press or enter state, and any reduced-motion alternative. Annotate interruptible gestures, flick dismiss, tooltip delay, and performance constraints the canvas cannot demonstrate.

## Make

Connect motion to real state changes rather than timers that always complete. Prefer CSS transitions or springs over keyframes for gestures. Keep interaction animations on transform and opacity. Provide a reduced-motion path that preserves meaning. Identify simulated delays clearly.

## Verify

Exercise enter, exit, press, repeated use, interruption, and reduced motion where the environment allows. Confirm frequent and keyboard actions stay instant. Capture and inspect every recorded frame from trigger to settled state when reviewing or changing motion in a runnable prototype. Review entry, exit, and interruption where relevant, then repeat the capture after tuning. Identify the first frame that shows a jump, flash, or mismatch between elements. If only design frames are available, describe the intended transitions and mark runtime frame verification as pending. Report observed prototype behaviour separately from intended production behaviour.

## Sources

Distilled from Emil Kowalski's timing, easing, and polish guidance, as compiled in [Kartik's post](https://x.com/1kartikkabadi1/status/2126699052217843994) and its [source notes](https://x.com/1kartikkabadi1/status/2126699055229395020):

- [You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)
- [7 Practical Animation Tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- [Developing Taste](https://emilkowal.ski/ui/developing-taste)
- [Good vs Great Animations](https://emilkowal.ski/ui/good-vs-great-animations)
- Why Animations Matter (emilkowal.ski, 2024)
- [Building a Toast Component](https://emilkowal.ski/ui/building-a-toast-component)
- [Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)

## License notice

MIT License

Copyright (c) 2026 Karl Koch

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
