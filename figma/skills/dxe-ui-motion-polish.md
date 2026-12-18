---
name: dxe-ui-motion-polish
description: "Fix motion that makes a Figma design or Make experience feel cheap, laggy, or decorative: animation frequency, easing, duration, scale origins, and interruptible gestures. Use when prototypes feel sluggish, animations use ease-in, or several elements move together."
license: MIT
---

# UI Motion Polish

Work within the selected or named scope and the user's request. Review requests produce findings without edits; implement changes when requested. Use available context, disclose inaccessible evidence, and preserve unrelated work.

## Decide what should move

For an audit, follow real tasks and group repeated effects by the component that owns them. Which state change is hard to follow? Which animation makes someone wait? Compare the interaction at normal speed with a quieter or instant version where possible. Keep useful feedback, identify delays to remove, and propose additions only for a specific gap. Separate observed failures from optional ideas. Respect a findings-only request.

Give frequent actions and shortcuts an immediate result. For a menu with many rows, compare opening it with one item and with fifty. Check when the first action works and when the last item becomes available. Avoid stacking an entrance on the container with a delay on every child. Move related parts together, keep stable landmarks still, and avoid replaying an entrance on initial render or unrelated updates.

## Choose the timing and origin

Start with the project’s motion settings. For standard controls, try a quick response that settles gently. A 150–250ms menu is a starting point. Judge the whole sequence, including delays. A tooltip group can wait on the first hover and respond immediately when moving between neighbours. An anchored panel should grow from its actual attachment point, including when placement flips.

For a new entrance, try an ease-out so the response starts promptly. Compare a short press (around 100–160ms) with an immediate change. A moving object already on screen may benefit from acceleration as well as deceleration. Keep the response near its final size when scaling. Give hover feedback only where the input supports it and check the equivalent focus and touch paths.

Check the distance an edge travels. At 97% scale a centred 40px control shrinks by 0.6px on each side, while a 400px row shrinks by 6px. A fill change may give the row clearer press feedback. Check the hit area and text rendering during the press.

## Test interruption and reduced motion

Reverse early and late. Try opening, closing, and reopening before the first exit finishes, or select a third tab while the indicator moves. Retarget from the displayed value. Prefer a reversible transition or spring when restarting a fixed sequence would jump. After earlier callbacks would have fired, check which content is visible, where focus landed, what accepts a tap, and what the control reports. A stale completion must never hide the reopened panel or release a modal’s background too early.

Replace large spatial movement with quieter feedback under reduced motion. Repeat with reduced motion and with the transition skipped. Keep state, focus, and cleanup correct even when no completion event fires. When removing motion, remove dependent waits and unused listeners as well. Keep the feedback that tells someone a change succeeded.

## Figma Design

Use the existing motion, components, and prototype settings. Set Smart Animate or prototype easing and duration to express the chosen timing. Show the resting state, the press or enter state, and any reduced-motion alternative. Annotate interruptible gestures, flick dismiss, tooltip delay, and performance constraints the canvas cannot demonstrate.

## Make

Connect motion to real state changes rather than timers that always complete. Prefer CSS transitions or springs over keyframes for gestures. Prefer transforms and opacity where appropriate. Check a runtime trace before claiming a performance improvement. Provide a reduced-motion path that preserves meaning. Identify simulated delays clearly.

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
