---
name: dxe-perceived-performance
description: "Make waits in an interface feel honest, short, and interruptible: immediate feedback, loading states, optimistic updates, stale data, and slow or failed paths. Use when actions feel unresponsive, loading UI jumps or blocks the page, or people cannot tell whether something worked."
license: MIT
---

# Perceived Performance

People judge speed by feedback, not by milliseconds alone. Respond at once, show what is coming, and tell the truth when it is slow or fails.

## Measure first

If the complaint is “this feels slow”, find out what is slow before choosing a fix:

- a real load, render, or network cost (measure it; use the project's profiling or web-performance tooling);
- a missing or late acknowledgement of input;
- an animation that delays the result;
- a loading state that blocks more than it needs to.

This skill owns late acknowledgement and blocking loading states. An animation that delays the result belongs to `dxe-ui-motion-polish`. Fix real cost at its source; do not disguise it with a spinner.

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
- Bundle size, caching, and server performance are engineering work outside this skill; measure and fix them directly.
