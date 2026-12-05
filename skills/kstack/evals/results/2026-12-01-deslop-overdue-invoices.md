# kstack · deslop · overdue invoices fixture

## Goal

Turn a generic “AI finance dashboard” into a surface that helps finance ops clear overdue invoices, without shipping template residue.

## Spine followed

1. `dxe-ai-output-judgement`
2. `dxe-subtractive-design`
3. `dxe-write-first-design`
4. `dxe-real-content-design`
5. `internal:visual-hierarchy`
6. `internal:interface-copy`
7. Rebuild required elements only → [`overdue-invoices-after.html`](../fixtures/overdue-invoices-after.html)
8. Bounded `dxe` verify on source of the after fixture (rendered browser pass not run in this eval)

## Triggers loaded

- Platform control misuse → `dxe-semantic-html-first` (div “buttons”, hover-only row actions)
- Decorative motion → `dxe-ui-motion-polish` (`transition: all`, hover-gated actions)

## Internals used

- `visual-hierarchy`
- `interface-copy`

## Outcome

### Concrete median failures (before)

| Failure | Evidence |
| --- | --- |
| Wrong task | Hero, NPS, automation savings, and “customer health” dominate; overdue amount/age/owner absent |
| Generative copy | “Unlock actionable revenue insights”, “leverage synergies”, “Real-time magic” |
| Equal-weight chrome | Four vanity metrics, five time-range pills, three peer CTAs |
| Non-native controls | Primary actions are `div` with `onclick` |
| Hover-only actions | Row actions `opacity: 0` until hover |
| Fake chart | Decorative “Momentum” block with no data |
| Token/style residue | Gradient CTAs, 18px radius, heavy shadows, Inter defaults |

### Restated intent

We believe an overdue queue that surfaces amount, age, last reminder, and owner first will help finance ops decide whom to chase next, because those fields are what the chasing decision needs. Non-goals: general analytics, invite flows, NPS, decorative charts.

### Cuts

Removed: marketing hero, vanity stats, AI insight fluff, momentum chart, invite/customise CTAs, hover-only icon actions, gradient/glow chrome.

Kept / rebuilt: overdue total, count, oldest age; invoice rows with customer, amount, age, reminder, owner; resting-state actions; CSV export as secondary.

### Key copy

- Title: Overdue invoices
- Primary CTA: Send reminders to selected
- Secondary: Export overdue CSV
- Row actions: Send reminder / Mark promised / Open invoice
- Sort note: Sorted by age, oldest first

### Files

- Before: [`overdue-invoices-slop.html`](../fixtures/overdue-invoices-slop.html)
- After: [`overdue-invoices-after.html`](../fixtures/overdue-invoices-after.html)

## Verification

- Source check of after fixture: native `button` / `a` controls; actions visible at rest; overdue fields present; no hover gate; no `transition: all`.
- Rendered browser, keyboard sequence, and reduced-motion checks: **not run** in this eval (`environment-only` / `unverified` for runtime).

## Limits

- Synthetic invoice content; not production data.
- Selection checkboxes for bulk reminders are implied by the primary CTA but not implemented in the sample.
- Empty, failed-send, and auth states called out in the fixture note, not built.
- Full `dxe` evidence matrix not exercised against a running page.

## Rendered follow-up, 5 December 2026

Compared the existing before and after fixtures in Chromium at 1200 × 900 and 390 × 844. The revision makes the overdue queue clear and exposes the first invoice’s customer, amount, age, owner, and actions in the opening desktop view. On the phone, the three stacked summary cards leave room for the first customer, amount, age, and reminder history. The owner begins at the bottom edge of the opening view and the first row’s reminder action starts at 900px, so both require scrolling. Neither fixture had horizontal overflow at either width.

Tab reaches the two labelled page actions and then the first row’s reminder button in the revision. The fixture represents the controls visually and in the keyboard order. Sending reminders, saving state, and reduced-motion behaviour remain unverified.
