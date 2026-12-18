# Find where the layout gives way

Use the section that matches the symptom. Start with the affected task, state, and content. For an audit, cover the requested routes and the states behind controls, including open menus, dialogs, errors, and banners. Record which templates share a layout and where you sampled.

## It breaks at some sizes

1. Find the media and container queries that actually change this layout. Render just below, at, and just above each relevant change. Measure the container itself. A sidebar can take a card across a threshold without changing the viewport.
2. Sweep between those sizes with representative content. Watch for the first wrap, obscured action, or lost alignment. Narrow a failure to the last good and first bad sizes. Reload at the failing width as well as resizing into it to catch logic that only runs on mount. Check a short viewport when height constrains the task.
3. Inspect the affected area at reading size. Document overflow can point to a culprit, but a clipped control may leave the page width unchanged. Check whether the intended scroll container exposes the whole row, whether focus stays visible under sticky chrome, and what happens when a long value sits beside a fixed action. Identify which child should give up space.
4. Where relevant, repeat with larger text, translated labels, or a mirrored layout. Check that a mixed-direction identifier still reads correctly. For mobile web, try the soft keyboard, changing browser bars, safe areas, and scrolling inside an overlay. Distinguish a resized desktop window from a device check.

## It moves while someone is using it

Replay from before the jump. For loading issues, compare a cold, constrained load with a warm one. For later shifts, repeat the trigger with a delayed response. Track the target's bounds and what occupies the intended tap point before and after. Try the original point with the relevant input. A touch browser can compensate for a near miss that fails with a mouse. Check whether the movement was requested, such as expanding a row, or happened later as another dependency resolved.

Use a recording or consecutive captures alongside measurements. On supporting browsers, collect buffered `layout-shift` entries early and inspect their times, affected nodes, and recent-input flags. Entries excluded from CLS can still explain a missed tap. Transformed elements can move without a reported shift. A node that moved may be the victim. Look immediately above it for a font swap, image, inserted message, or data changing shape.

## Verify the cause

For a repair, preserve the needed space or let the right content reflow. Match a placeholder to the loaded geometry, give media its aspect ratio, or make room for both button labels. Hiding overflow, delaying the page, or fading in a moving target can conceal the failure. Repeat the same sequence under matching conditions and inspect the adjacent working case. Report where it failed, what the person lost, and which widths or load conditions you actually checked.
