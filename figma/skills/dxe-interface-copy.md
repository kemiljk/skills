---
name: dxe-interface-copy
description: "Write or revise the words inside a Figma design or Make interface, such as labels, buttons, empty, error, loading, permission, and confirmation text, so each string says what people can do and what happened. Use when UI strings are vague, inconsistent, or contradict behaviour. Not for marketing or long-form writing."
license: MIT
---

# Interface Copy

Work within the selected or named scope and the user's request. Review requests produce findings without edits; implement changes when requested. Use available context, disclose inaccessible evidence, and preserve unrelated work.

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

## Figma Design

Inspect text layers across the selected frames and every relevant state: default, disabled, loading, empty, error, success, and confirmation. Missing states are findings; a happy-path frame cannot show whether the error copy works.

Edit strings through component text properties and instance overrides so the library stays intact. If a component's default label is wrong everywhere, say so and propose changing the main component rather than overriding every instance. Keep one term per concept across frames, variants, and prototype states.

Check that strings fit at narrow widths and with longer languages without clipping or truncating meaning. Annotate accessible names when an icon-only control needs one, and keep them consistent with the visible wording around it.

## Make

Read strings where the code defines them, including conditional messages for errors, empty results, and loading. Follow the project's existing string files or localisation setup when one exists; do not hard-code new copy beside it. Make accessible names, alt text, and button labels match the visible wording.

Trigger the states the preview can reach, such as an empty list, a validation error, or a failed request, and read the copy in context. Identify states you could not reach.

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

## Deliver

List changed strings as before and after, grouped by state, with the job each one does. Flag strings that depend on an unsettled product decision or unverified behaviour. Report which states you read in context, on the canvas or in a running preview, and which you could not reach.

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
