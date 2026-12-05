---
name: dxe-interrogate-animation
description: "Diagnose and fix a visible animation defect in Figma Design or Make by recording the interaction, stepping through the failing frames, and comparing a fresh capture after the edit. Use for a jump, flash, clip, or awkward handoff in a specific transition."
license: MIT
---

# Interrogate an animation

Find the moment the animation first breaks, work out which layer or state produces it, and fix the transition in the editable prototype or Make project. If the user asks for a review only, stop at the supported diagnosis and proposed edit.

## Record the interaction

Use a supplied clip when it shows the reported problem. Otherwise run the named interaction in the prototype player or Make preview and record it with the available capture tools. Start in the resting state, reproduce the input that triggers the issue, and keep recording until the interface settles. Note the starting variant or route, viewport, and gesture so you can repeat the run. If playback or recording is inaccessible, use supplied consecutive frames or ask for the short clip that would show the handoff.

## Find the first bad frame

Watch once at normal speed to see what catches the eye. Then step through the original recording one frame at a time around that moment. Follow a specific feature, such as the left edge of a selected tab or the top of a sheet, against a stationary neighbour. Record the last frame where it looks right, each frame through the fault, and the first frame where it recovers or settles. Give frame numbers or source timestamps and describe what changes between adjacent frames. For example, “the underline reaches the second tab, flashes back under the first, then returns to the second” gives you a particular handoff to investigate.

Use measured timestamps for timing claims. If the recorder skips part of the transition, capture it again before attributing a hitch to the prototype. A still of each endpoint can show the intended geometry, but the intervening motion needs its own evidence.

When matching a running reference, capture entry and exit separately at a comparable size, theme, and input. Follow the silhouette, anchor, contact between shapes, and when labels appear or disappear. For a morphing menu, check how long the trigger and panel share a contour, when they separate, and whether dismissal uses the same path. Compare those frames with the prototype before adjusting easing.

## Trace the cause and edit

In **Figma Design**, inspect the relevant prototype connection and both ends of the transition. If an element fades out and another fades in where one should travel, check how Smart Animate matches their layer names and hierarchy. If an edge disappears partway through, inspect its parent’s clipping and bounds. Follow the observed change to the responsible layer, constraint, variant, or connection, and edit it there.

In **Make**, trace the affected element from the input through the state change and the rendered transition. A duplicate edge during exit is a reason to check whether both the outgoing and incoming elements are visible. A jump on reversal is a reason to inspect which position the next transition starts from. Confirm the suspect in the implementation and make the smallest change that addresses what the frames show. If all you have is a recording, describe the visible failure and what you would inspect in the source to confirm the cause.

## Replay the fix

Record the same interaction at the original viewport and playback speed. Align the clips on the triggering input or the first shared visible change, then compare the failing phase frame by frame. Check the settled result and any path the edit affects, such as dismissing the overlay or reversing the drag. Replay at normal speed as a final check. If the symptom persists, use the new frames to revisit the cause.

Show the decisive before-and-after frames or timestamps alongside the edit and what you observed on replay. Identify the environment you verified and any missing capture that limits what you can conclude.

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
