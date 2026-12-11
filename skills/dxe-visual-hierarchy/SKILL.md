---
name: dxe-visual-hierarchy
description: "Decide what someone notices first on a screen and in what order: scanning order, grouping, type scale, spacing, density, and emphasis. Use when a screen is hard to scan, everything competes for attention, or the primary action is unclear."
license: MIT
---

# Visual Hierarchy

Hierarchy is structure in service of comprehension. The primary task should be obvious at rest, before hover, motion, or explanation.

## Process

1. Name the primary task and the first thing someone must notice to start it.
2. Order the remaining information by decision dependency: what must be understood before the next action.
3. Group related controls and content. Separate unrelated groups with space or structure before reaching for borders, cards, or dividers.
4. Assign emphasis deliberately: one dominant signal per region, clear supporting text, quiet metadata.
5. Check density against the task. Frequent, expert, or comparative work can carry more on screen; first-run and high-stakes decisions need less.
6. Verify with representative content and at narrow and wide sizes. Stop when the order of importance survives both.

## Emphasis tools, in order of preference

1. **Position and grouping.** Placement and proximity carry most of the order.
2. **Size and weight.** Use the project's existing type roles. A restrained scale (for example a small size for metadata, body, a step up for section titles, and one display size) reads better than many close sizes.
3. **Contrast and colour.** Reserve strong colour for the primary action, status, and selection. Muted text must still meet contrast requirements.
4. **Space.** Generous space isolates what matters; uniform padding flattens everything to the same weight.
5. **Chrome.** Borders, shadows, and cards come last, when grouping cannot be expressed by space alone.

## When several elements need a common grid

Start with a relationship someone needs to see. On an invoice, people read each description with its amount and compare amounts down the page. Set the descriptions in the actual typeface, allow room for the longest realistic amount, and align the amounts on a common end edge. Let wrapped descriptions determine row height. The same principle can support an expressive composition: a photograph can span several fields while its caption shares a text edge with nearby copy.

Build from the project's existing margins, gutters, and type metrics. Add a division when it resolves a recurring placement problem. Check a second view with different content to see which edges or baselines are worth carrying across. If a narrow viewport or enlarged text breaks the arrangement, let the tracks change and keep each label with its value. Leave a simple flow alone when it already communicates the relationships.

This adapts Josef Müller-Brockmann’s grid method to variable product content. His worked examples combine fields into different text and picture areas after establishing their relative importance. [Grid Systems in Graphic Design](https://www.midwayart.org/library/record/11588/) · [Müller-Brockmann on order and variation](https://www.eyemagazine.com/feature/article/reputations-josef-muller-brockmann)

## When type or imagery carries the design

Put the intended focal point into words, then inspect a representative composition at actual size. Compare it with the approved reference when there is one. With type-led work, inspect real wraps, leading, numeral alignment, and the way the face sits beside controls. On a running surface, try the fallback font if swapping fonts could move or clip the content. With image-led work, decide which detail the viewer needs to recognise. Compare the crop at the widest and narrowest placements, including any text overlay. For a product detail such as a maker’s mark, preserving that mark may justify a different crop at the narrow size. Keep a treatment that already works.

## Typography that serves hierarchy

- Keep body text at a comfortable reading size and line length (roughly 45–75 characters for prose).
- Use tabular numerals where numbers are compared or update in place.
- Tie each size and weight to a meaning; do not introduce one-off sizes for a single heading.
- Let long titles wrap instead of truncating meaning; truncate metadata first.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| One clear entry point into the task | Equal-weight card or button forests |
| Grouping that matches the decision order | Decorative separators that invent false groups |
| Type scale tied to meaning | Novelty sizes that outrank the task |
| Colour reserved for action, status, and selection | Accent colour on everything that might be interesting |
| Calm space that isolates the primary action | Filling empty regions because they look unfinished |
| Hierarchy that survives narrow widths | Desktop-only scanning order |

## Review checklist

- [ ] After a three-second look, can a colleague name the primary action?
- [ ] Do secondary actions read as secondary at rest?
- [ ] Does long, short, and missing content keep the same order of importance?
- [ ] Do narrow and wide layouts preserve reading priority?
- [ ] Does muted text still meet contrast in every theme the product ships?
- [ ] Is any border, card, or shadow doing work that space could do?

## Boundaries

- Cutting unexplained elements belongs to `dxe-subtractive-design`; this skill orders what remains.
- Placeholder content hiding structure belongs to `dxe-real-content-design`.
- Theme systems, colour tokens, and dark-mode token architecture belong to `dxe-design-system-evolution`.
- Control choice belongs to `dxe-semantic-html-first` or the native platform skill.
- Use the project's existing tokens and type roles. Do not invent a parallel design system.
