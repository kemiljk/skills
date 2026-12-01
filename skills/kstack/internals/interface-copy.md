# Interface copy (kstack internal)

Not a separately invocable skill. Use only when a playbook step loads this module.

Treat labels, CTAs, empty/error/auth text, and helper copy as product behaviour. Words decide what people think they can do.

## Steps

1. List every user-facing string in scope: titles, labels, buttons, links, empty states, errors, success, permissions, and helper text.
2. For each string, state the job: orient, decide, act, recover, or reassure.
3. Write the shortest line that still tells the truth. Prefer specific verbs and objects over vague encouragement.
4. Match tone to consequence: calm and direct for irreversible or failing paths; warmer only where care reduces anxiety without hiding cost.
5. Align copy with UI state. Disabled, loading, and error views need their own honest wording.
6. Remove copy that repeats what the layout or control already shows.
7. If the product decision behind the words is still open, stop and use `dxe-write-first-design` before polishing sentences.

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| “Save changes” / “Discard draft” | “Submit” / “Click here” with no object |
| Error that names the problem and next step | Blaming the user or dumping raw codes |
| Empty state that explains what appears here and how to start | Cute emptiness with no action |
| Auth copy that states the requirement | Marketing filler before the gate |
| One term per concept across the flow | Synonym hopping for the same action |

## Acceptance

- A new user can predict the result of the primary CTA from its label alone.
- Empty, error, and auth strings remain usable without surrounding explanation.
- No string contradicts the control’s actual behaviour.
- British English for product prose unless the product’s existing locale rules say otherwise.

## Boundaries

- Long-form articles, newsletters, and social voice are out of scope.
- Accessibility names and roles still follow the platform skill; this module owns the visible wording those names should match.
