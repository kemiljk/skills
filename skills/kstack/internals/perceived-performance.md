# Perceived performance (kstack internal)

Not a separately invocable skill. Use only when a playbook step loads this module.

Make waiting feel honest, short, and interruptible. This covers feedback latency and loading truthfulness, not motion taste or backend optimisation as ends in themselves.

## Steps

1. List user-visible waits in scope: first paint, navigation, mutations, overlays, and retries.
2. For each wait, decide the feedback within ~100ms of the initiating action: pressed state, progress, or an immediate local result.
3. Prefer skeletons or content-shaped placeholders when layout is known; prefer determinate progress when duration is knowable; use spinners only for short indeterminate work.
4. Keep stale content usable while refresh runs when that does not risk damaging decisions. Say when data may be out of date.
5. Ensure waits are cancellable or escapable where the platform allows (close overlay, navigate away, undo).
6. Tell the truth in slow and failure paths: timeouts, partial results, and retries need clear copy (hand wording to `interface-copy` when needed).
7. Recheck with reduced motion and on a constrained viewport or network when available. Record limits when you cannot.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| Immediate press/hover feedback | Silent taps while work starts |
| Content-shaped loading | Decorative full-screen blockers for small fetches |
| Optimistic UI only when rollback is safe and clear | Fake success that cannot be undone |
| Preserving context during refresh | Clearing the page into a spinner |
| Honest slow-path messaging | Infinite skeletons with no failure state |

## Acceptance

- Every primary action shows a perceptible response quickly.
- Loading UI matches the eventual layout closely enough to avoid large shifts where practical.
- Failure and retry paths are reachable without refreshing the whole app by habit.
- Reduced-motion users can still complete the task.

## Boundaries

- Gesture physics, springs, and continuity belong to `dxe-fluid-design`.
- Cheap easing and decorative motion belong to `dxe-ui-motion-polish`.
- Auth, empty, and resilience product decisions belong to `dxe-prototype-to-production`.
