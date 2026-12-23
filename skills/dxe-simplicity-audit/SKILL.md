---
name: dxe-simplicity-audit
description: Audit a project for code it can delete, behaviour its platform or framework already provides, and avoidable performance costs. Use for a project-wide simplicity review or a focused audit of a feature.
license: MIT
---

# Simplicity audit

Start with one question for every candidate. **What would a user or caller lose if we removed this?** Trace the answer before designing a replacement. Deliver findings by default. If the user asks for changes, capture the behaviour first, make the smallest supported change, and repeat the same check. Keep the visible UI and interaction intact unless the brief includes changing them.

## Trace the project

Map the entry points, main user flows, shared components, styling, and data ownership in the requested scope. Check framework versions, dependencies already in use, and supported browsers or runtimes. Follow representative flows from input to visible result. Use searches to locate candidates, then read callers, tests, and relevant configuration to understand why the code exists.

## Look for work the project can stop doing

- **Deletion and readability.** Trace unused branches, pass-through components, wrappers, and utilities to their consumers, including framework conventions and public entry points. Where behaviour is necessary, see whether expressing it directly would make the next change easier. Keep an abstraction that owns a meaningful contract.
- **Native behaviour and CSS.** Look for custom browser primitives or JavaScript that measures, toggles, or repositions UI to express a styling rule. For example, a resize listener that only changes a card's column count may collapse into a container query. Check the actual support target, focus behaviour, keyboard interaction, and other consumers of the measurement.
- **Framework and dependencies.** Compare hand-written routing, fetching, forms, caching, and lifecycle glue with features available in the installed versions. Identify exactly which code would disappear and which guarantees the replacement must preserve.
- **State and rendering.** Identify the source of truth. Trace mirrored state, synchronising effects, refs, and memoization to the render, event, or external system that needs them. Examine expensive computations and re-renders on frequent interactions. Retain caching or stable identity where a consumer depends on it.
- **Layout and feedback.** Follow an interaction through DOM writes, layout reads, requests, and the first visible response. Look for forced repeated layout, shifting content, and controls that appear inert while work completes. Consider immediate acknowledgement, reserved space, or an optimistic update when the failure and recovery behaviour is clear.

## Test the deletion

Suppose a card observes its width and sets a compact flag. Trace every read of that flag. If it only changes the column count, check whether a container query on the same sizing context can replace the observer, state, and class toggle. Resize the parent with the viewport held still and check both sides of the breakpoint with long content.

If a chart also uses the width to size its drawing buffer, keep that measurement. Moving just the columns to CSS might leave two copies of the breakpoint and all the original machinery. In that case, explain why you would leave it alone.

## Rank the findings

Lead with the highest-impact change. Weigh reach, frequency, user-visible cost, and maintenance burden against the effort and risk of the change. Prefer the smallest readable change that preserves the required behaviour. A shorter implementation alone is insufficient grounds for a recommendation.

For each finding, cite a file and line or symbol, describe the concrete flow or caller, explain what can go away and why, and give a focused way to verify the result. Group repeated instances of the same cause. For performance claims, distinguish observed work from measured cost. If the benefit depends on timing, identify the interaction and measurement that would settle it.

For a bug, identify the affected consumer and goal, prerequisites, reproduction steps, expected and actual behaviour, and impact. Label any unverified hypothesis. Finish with material coverage gaps or measurement limits. Omit speculative optimizations and categories with no credible finding.
