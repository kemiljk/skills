---
name: dxe-interface-copy
description: "Write or revise the words inside a product interface, such as labels, buttons, empty, error, loading, permission, and confirmation text, so each string says what people can do and what happened. Use when UI strings are vague, inconsistent, or contradict behaviour. Not for marketing or long-form writing."
license: MIT
---

# Interface Copy

Words in an interface are behaviour. A label decides what people think a control will do; an error decides whether they can recover.

## Process

1. List every user-facing string in scope: titles, labels, buttons, links, helper text, empty states, errors, success, loading, permissions, and confirmations.
2. Give each string a job: orient, decide, act, recover, or reassure.
3. Write the shortest line that still tells the truth. Use specific verbs and objects.
4. Match tone to consequence: calm and direct for irreversible or failing paths; warmer only where care reduces anxiety without hiding cost.
5. Give disabled, loading, and error states their own honest wording.
6. Remove copy that repeats what the layout or control already shows.
7. If the product decision behind the words is still open, settle it first (`dxe-write-first-design`) rather than polishing sentences around it.

Trace each string to the place that owns it, such as the translation catalogue, service response, or component. Keep sentences whole for translation and exercise the locale’s plural forms. A toggle should describe what is true when enabled. For an empty list, distinguish a first visit from a filter with no matches or a failed request. Each needs a different next step.

## Patterns

| String | Says |
| --- | --- |
| Button | Verb + object: “Save changes”, “Send invite”. The result should be predictable from the label alone. |
| Destructive confirmation | What will be lost and whether it can be undone. The confirming button repeats the action (“Delete project”), not “OK”. |
| Error | What happened, in the person's terms, and the next step. Keep entered data. No blame, no raw codes unless support needs them. |
| Empty state | What appears here and how to start. One action when there is one. |
| Loading | What is happening when the wait is long enough to notice. Silence is fine for short waits. |
| Success | Only when the result is not already visible. Name what changed. |
| Permission or auth | The requirement and the reason, before the system prompt. |

## Prefer / Reject

| Prefer | Reject |
| --- | --- |
| “Save changes” / “Discard draft” | “Submit” / “Click here” |
| One term per concept across the flow | Synonym hopping for the same action |
| Error that names the problem and next step | Blame, jokes, or raw codes on failure |
| Empty state with a way forward | Cute emptiness with no action |
| The platform's capitalisation convention and the product's existing voice | A second voice invented for one screen |

## Review checklist

- [ ] Can a new user predict the primary action's result from its label?
- [ ] Do empty, error, and permission strings work without surrounding explanation?
- [ ] Does any string contradict what the control actually does?
- [ ] Is each concept named the same way everywhere in scope?
- [ ] Do accessible names match the visible wording?
- [ ] Will the strings survive translation and longer languages without breaking layout?

## Boundaries

- Marketing pages, articles, newsletters, and social copy are out of scope.
- Accessible names and roles follow the platform skill; this skill owns the visible wording they should match.
- Follow the product's existing locale, spelling, and style guide when one exists.
