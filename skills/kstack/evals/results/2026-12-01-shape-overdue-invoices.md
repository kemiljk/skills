# kstack · shape · overdue invoices queue

## Goal

Settle direction for a finance-ops surface whose job is clearing overdue invoices, before any build.

## Spine followed

1. `dxe-intentional-craft`
2. `dxe-write-first-design`
3. `internal:interface-copy` (words carry the decision)
4. `dxe-subtractive-design`

## Triggers loaded

- None. Needs hierarchy / humane functionalism not requested. Content-driven layout deferred until `build` / `explore`.

## Internals used

- `interface-copy`

## Outcome

### Intention

- Person: finance operations chasing unpaid invoices during the working day.
- Task: decide whom to contact next and send or record the chase.
- Feeling to support: confidence that the oldest, largest risks are visible and that a reminder was or was not sent.
- Observable promise: from the resting screen, an operator can name the next invoice to chase and the action available, without opening a dashboard of unrelated health metrics.

### Hypothesis

We believe a single overdue queue ordered by age, showing amount, last reminder, and owner, will produce faster, calmer chasing because those fields are the decision inputs. We will know it is working when operators stop asking for “the dashboard” to find who is overdue.

### Scope

- One queue view for overdue invoices.
- Row-level reminder and “promised to pay” actions.
- Honest empty and failed-send states (named, not designed in detail here).

### Non-goals

- Company-wide analytics, NPS, automation theatre, invite/teammate growth loops.
- Decorative charts or AI insight cards that do not change the next chase.
- Rebuilding the wider finance product shell.

### Critical copy draft

| Job | Copy |
| --- | --- |
| Orient | Overdue invoices |
| Decide | Sorted by age, oldest first |
| Act | Send reminder / Send reminders to selected |
| Act secondary | Mark promised / Open invoice / Export overdue CSV |
| Empty | No overdue invoices. New overdue items will appear here. |
| Recover | Reminder failed to send. Try again, or open the invoice to copy the contact details. |

### Cuts from a tempting larger product

Reject for now: revenue/NPS/automation stat strip; customer-health table; momentum chart; “customise experience”; invite teammates; marketing hero. None help the chase decision.

### What not to build yet

Visual variants, bulk-selection mechanics, and reminder templates. Next playbook when ready: `explore` if layout options are open, otherwise `build`.

## Verification

Direction-only playbook; no implementation or rendered checks.

## Limits

- Assumed finance-ops persona from the sample task; no stakeholder interview.
- Reminder policy (timing, tone, legal) unresolved and would change copy if supplied.
