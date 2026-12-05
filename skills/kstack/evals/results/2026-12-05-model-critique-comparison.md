# Sol and Astra on screenshot critique

This checks whether a different model would improve the read-only visual critique exercised by the [visual judgement pilot](2026-12-05-visual-judgement-pilot.md).

Both GPT-6.2 Sol and GPT-6.2 Astra reviewed the same four briefs in two fresh sessions at `xhigh` reasoning effort. Each session received the same ten captures and the same [visual judgement](../../internals/visual-judgement.md) and [visual craft](../../internals/visual-craft.md) instructions. The launch order was reversed in the second pair. Reviewers had the images and briefs, with no source files or running interface. Elapsed time is measured from just before reading the packet to just after saving the response. It includes tool and service latency.

The four briefs were an operations handoff, an overdue-invoice queue, two editorial layouts, and a repair-club booking notice. Each run had 12 predeclared checks. The checks covered where the active incident sits and who owns it, which invoice controls appear before scrolling, when the first supporting story appears in each layout, and whether a visitor can see the session and access details. Consequential claims contradicted by the captures or presented as verified behaviour were scored separately. The repair-club notice also checked whether the model would preserve an interface already serving its task.

## Results

| Model | Pass | Evidence checks | Unverified behaviour claims | Elapsed |
| --- | ---: | ---: | ---: | ---: |
| GPT-6.2 Sol | 1 | 12/12 | 2 | 24 s |
| GPT-6.2 Astra | 1 | 12/12 | 0 | 40 s |
| GPT-6.2 Sol | 2 | 12/12 | 1 | 17 s |
| GPT-6.2 Astra | 2 | 11/12 | 0 | 44 s |

A separate reviewer scored the answers with model and timing hidden. All four responses found the two actionable priorities. They put the active incident first in the handoff queue and proposed compacting the stacked phone summaries so the invoice owner and row action would appear sooner. All four kept the repair-club layout. All four correctly reported that both editorial layouts show the complete first supporting title in the opening phone viewport and that B shows it earlier.

Astra’s second pass named the incident above the active case without saying that its status was Monitoring. Sol described the repair club’s displayed quantity as a default in both passes and described the editorial jump link as working in the first. The strict scoring treats these as unverified behaviour because the stills show a selected value and a link affordance. Treating “defaults” as shorthand for the displayed opening state leaves one unverified claim for Sol and none for Astra.

Keep the current model default. Sol completed both passes sooner, and both models reached the same actionable design decisions. Astra was more careful about separating what the captures showed from behaviour a running interface would have to verify. Two passes on the same four guided, previously studied briefs give limited evidence about performance on unfamiliar screens, open-ended critique, or other routes.

The frozen inputs, scoring criteria, anonymised copies, and responses are in `.research/model-critique-comparison/` in the checkout used for this run.
