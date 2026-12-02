---
name: dxe-perceived-performance
description: "Make waits in a Figma design or Make experience feel honest, short, and interruptible: immediate feedback, loading states, optimistic updates, stale data, and slow or failed paths. Use when actions feel unresponsive, loading UI jumps or blocks the page, or people cannot tell whether something worked."
license: MIT
---

# Perceived Performance

Work within the selected or named scope and the user's request. Review requests produce findings without edits; implement changes when requested. Use available context, disclose inaccessible evidence, and preserve unrelated work.

People judge speed by feedback, not by milliseconds alone. Respond at once, show what is coming, and tell the truth when it is slow or fails.

## Find out what is slow

If the complaint is “this feels slow”, find the cause before choosing a fix:

- a real load, render, or network cost;
- a missing or late acknowledgement of input;
- an animation that delays the result;
- a loading state that blocks more than it needs to.

This skill owns late acknowledgement and blocking loading states. An animation that delays the result belongs to `dxe-ui-motion-polish`. Real cost needs measuring and fixing at its source; do not disguise it with a spinner.

## Process

1. List the user-visible waits in scope: first view, navigation, mutations, overlays, search, and retries.
2. Give every input an acknowledgement within about 100 ms: a pressed state, progress, or the local result.
3. Choose the loading form by what is known:
   - layout known → content-shaped placeholder;
   - duration known → determinate progress;
   - short and unknown → a small inline indicator;
   - long and unknown → an indeterminate indicator with a status line and a way to cancel or leave.
   Show any indicator or skeleton only after about 300–500 ms, then keep it up for at least about 500 ms, so fast responses do not flash.
4. Keep stale content usable during refresh when acting on it is safe. Say when data may be out of date.
5. Use optimistic updates only when rollback is safe and visible. Define what happens on failure first.
6. Make long waits cancellable or escapable where the platform allows.
7. Write honest slow and failure paths: timeouts, partial results, and retry that keeps entered data.
8. Recheck on a constrained network or device and with reduced motion. Record what you could not test.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| Immediate press feedback | Silent taps while work starts |
| Content-shaped loading that matches the result | Full-screen blockers for a small fetch |
| Keeping context during refresh | Clearing the page into a spinner |
| Optimistic UI with a visible rollback | Fake success that cannot be undone |
| Honest slow-path messaging and retry | Infinite skeletons with no failure state |
| Delaying an indicator for fast responses | Spinners or skeletons that flash for 50 ms |

## Figma Design

Inspect the selected flow for the states a wait creates: pressed, loading, refreshing with stale content, slow, partial, failed, and retry. Missing frames or variants are findings; a flow that jumps from tap to success hides the wait.

Build loading placeholders from the same components and auto layout as the loaded state, so the swap does not shift layout. Use component variants or interactive components for pressed and loading states rather than separate one-off frames. In the prototype, use delays or After delay triggers to show where an indicator appears, and annotate the timing, cancel, and rollback behaviour the canvas cannot demonstrate.

## Make

Wire feedback to real state: pressed and pending states on the control, placeholders that match the rendered result, and errors that keep entered data and offer retry. If the preview fakes latency to show a state, keep the simulated delay clearly labelled and easy to remove.

Keep existing content on screen during refresh, and avoid animations that hold back a result people are waiting for. Exercise fast, slow, and failed responses where the environment allows, and check the reduced-motion path.

## Review checklist

- [ ] Does every primary action respond perceptibly at once?
- [ ] Does loading UI match the eventual layout closely enough to avoid large shifts?
- [ ] Can people keep working, cancel, or leave during long waits?
- [ ] Are failure and retry reachable without reloading, and is entered data kept?
- [ ] Does any animation delay a result people are waiting for?

## Boundaries

- Gesture physics and continuity belong to `dxe-fluid-design`; easing, duration, and whether to animate belong to `dxe-ui-motion-polish`.
- What a retry, cancel, or optimistic update promises belongs to `dxe-interaction-contracts`.
- Loading, error, and timeout wording can use `dxe-interface-copy`.
- Bundle size, caching, and server performance are engineering work outside this skill.

## Deliver

List each wait in scope with its acknowledgement, loading form, and slow and failure paths. Report which states you designed or changed, which behaviour you observed in a running prototype or Make preview, and which timing or network conditions you could not test. Keep simulated delays separate from claims about production speed.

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
