# Refine a rendered surface

Use this when shaping the look of a screen, comparing visual directions, or bringing an existing interface up to the product’s standard. For a named defect, take only the part that helps diagnose or verify it.

**Start with something worth keeping.** Open the working surface at its intended size with representative content. Find the strongest relevant sibling, approved design, or piece of brand material. Name the concrete relationship worth carrying over. An editorial index might take its narrow date column and generous title measure from the publication’s contents page. A dense order list might take its aligned amounts and quiet status labels from the invoice itself. If the direction is new, make that choice from the content and the task. Personal taste helps decide between sound options.

**Read it at two scales.** Look at the whole screen first. What catches your eye, where do you look next, and does that sequence serve the task? Then inspect the troublesome area at actual size. Follow a line of text across a wrap, compare an icon’s visible weight and baseline with its label, and look at the gaps within a group and between groups. Pick the discrepancy with the largest effect. For example, a total can be hard to find because every amount has the same emphasis. Enlarging the heading would leave the problem in place.

When a finding depends on what fits before scrolling, inspect a viewport-sized capture at the starting scroll position or measure the element against the visible viewport there.

**Put the design under pressure.** Use the condition most likely to expose the weakness. Try a real long title at the width where wrapping changes, an empty image slot in a content grid, or a large value in a column of small ones. Where imagery carries the composition, inspect the subject and crop at those sizes. Where the design depends on colour, inspect text, controls, and state cues in the affected theme. For an interactive change, operate it at normal speed. Watch the handoff from input to feedback, including keyboard focus or reduced motion when those paths change.

**Check the actual material.** For translucent controls, compare foreground and background after the layers blend, including the hardest part of a gradient or image. Repeat in the affected states and themes. Check that an essential boundary survives forced colours where supported. For type, confirm the font and weight actually rendered, including fallback glyphs, before adjusting spacing. Keep the distinguishing part of a truncated value available to touch and keyboard users.

**Inspect the rim in sections when matching a material.** Compare a reference crop at actual size and magnify it to distinguish the outer contour, inset highlights, fill or tint, and shadow. Follow the top and bottom highlights around each corner to see where they fade and whether they meet. Compare the neutral surface and a tinted primary control, including an open panel when it shares the material. Tune thickness and inset independently. For example, a half-pixel highlight can sit one CSS pixel inside the contour and fade to clear at both ends. Check the rendered edge at the target pixel density and over light, dark, and detailed backgrounds when translucency makes them relevant.

**Make a change you can judge.** Capture the starting state or keep the approved reference open. Adjust the relationship you identified using the project’s type, components, and materials. Render again with the same content and conditions. Inspect the actual result, then refine again if the problem is still visible. If two treatments are genuinely close, compare them on the same content and choose by the user’s intended task.

Finish with the visible improvement, the evidence that shows it, and any condition still unverified. A useful result might be “At the narrow width, the invoice title now wraps above its metadata and the amount still aligns with the rows below.” A build or DOM check alone cannot establish that.

## Implement a supplied design

Identify the intended frame, content, viewport, and state. Match bound variables and component variants to their roles in the project. Record any approximation that changes wrapping, hierarchy, or behaviour. Preserve existing keyboard, loading, and error paths even when the image only shows success.

Render with the same content at each supplied size. Align the captures and compare the large regions first, then type, spacing, and controls. A difference across several rows may come from one font metric. Fix its source and repeat the comparison. Check an intermediate size where the design leaves reflow open. Separate verified matches from inferred states, substituted assets, and anything still running on fixture data.
