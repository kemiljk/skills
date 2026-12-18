---
name: dxe-ui-motion-polish
description: "Audit, coordinate, refine, or remove UI motion. Use for animation timing, repeated actions, overlapping entrances, interrupted transitions, and frame-by-frame checks of running motion."
license: MIT
---

# UI Motion Polish

Start with the action. What needs to stay visible, what can change immediately, and when can the person act again?

## Composition with other skills

- This skill owns **frequency, easing, duration, origins, and the anti-patterns that make motion feel cheap**.
- `dxe-fluid-design` owns **springs, physical continuity, gesture feel, and layout continuity**. Defer to it when a gesture or interruption is the problem.
- `dxe-perceived-performance` owns **feedback and loading states during waits**.
- `dxe-product-delight` owns **whether polish is care or novelty**.
- `dxe-modern-css-html` owns **the most native implementation** that can still deliver the motion.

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

## Diagnose cost

Prefer transforms and opacity where they express the effect. Check the rendering trace before assuming a property is cheap. Compare the same gesture in a short and a populated list. Look for repeated layout reads after writes, inherited styles invalidating a subtree, paint, or long tasks. Change one cause and repeat the trace under the same load.

For notifications, follow one operation from pending to its final outcome. Check that retry or remount doesn’t duplicate feedback, that another operation keeps its own message, and that leaving the tab doesn’t consume the time available to undo.

## Review the running animation frame by frame

Required when reviewing or changing an in-scope animation you can run. Capture the actual interaction from before the trigger until it settles. Include entry, exit, and a reversal or interruption when those paths are part of the change. Capture a baseline before tuning and repeat the same interaction after the fix.

1. **Keep the frame sequence intact.** Save each recorded frame in order at its original cadence, including the first visible change and the settled state. With FFmpeg, use `ffmpeg -i recording.mp4 -map 0:v:0 -fps_mode passthrough frames/%06d.png` after creating the output directory. Preserve original frame timestamps where the cadence varies. Review the frames directly or tile them into consecutive, numbered strips at a readable size.
2. **Find the first frame that explains the symptom.** Compare position, visible bounds, opacity, and the timing of related elements where relevant. Look for a jump, a layer disappearing early, or a backdrop moving ahead of the surface. Cite the frame or elapsed time, what changed, and the next adjustment. Use the same crop and scale before and after so a missing edge or a single-frame flash is easy to compare.
3. **Match the capture to the question.** A real-time recording shows how the interaction plays. If it misses a short transition or the capture environment throttles it, step the runtime timeline at known intervals and inspect rendered frames. If paused screenshots are stale, record computed values at those times and label them as measurements. Use a performance trace to verify a suspected dropped frame. A stepped sequence tests the motion curve and state changes.
4. **Verify after tuning.** Replay at normal speed and re-capture the same sequence. Report the evidence with the change. If the runtime or capture tooling is unavailable, name the missing check and mark the motion review as incomplete.

For a motion handoff, give the trigger, the observed failure and its owner, the behaviour to preserve, and the sequence that will prove the fix. Group shared fixes once and prioritise by consequence and frequency.

## Sources

See also [Emil Kowalski’s motion workflows](https://github.com/emilkowalski/skills) and [Jakub Krehel’s Better Motion](https://github.com/jakubkrehel/skills/tree/main/skills/better-motion).

Distilled from Emil Kowalski's timing, easing, and polish guidance, as compiled in [Kartik's post](https://x.com/1kartikkabadi1/status/2126699052217843994) and its [source notes](https://x.com/1kartikkabadi1/status/2126699055229395020):

- [You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)
- [7 Practical Animation Tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- [Developing Taste](https://emilkowal.ski/ui/developing-taste)
- [Good vs Great Animations](https://emilkowal.ski/ui/good-vs-great-animations)
- Why Animations Matter (emilkowal.ski, 2024)
- [Building a Toast Component](https://emilkowal.ski/ui/building-a-toast-component)
- [Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)
