# Visual judgement pilot

## What we compared

The baseline was `c6bfe294bf4df6b6fd19063414b47a16ad207c64`. The candidate added [the visual judgement method](../../internals/visual-judgement.md) to `explore` and `critique`. The two snapshots otherwise matched, so the separate changes to write-first design were outside this comparison.

Four fresh Codex sessions ran the same three briefs in the same order, with two sessions per condition, the same inherited model settings, and the same limit of one initial pass and one evidenced revision per case. Each had a local Chromium renderer and the same starting materials. Independent Codex reviewers received anonymous renders and the task briefs. They judged visual fit before seeing the authors’ rationales. Each matched pair reversed which condition appeared first. An automated Chromium pass independently checked the working controls, horizontal overflow, and axe at 1200×900 and 390×844.

The handoff and repair-club briefs used synthetic but complete HTML fixtures. The editorial brief paired four published articles with three of Karl’s illustrations. One article intentionally had no image. These cases differ from the teaching examples in the new guidance.

## What the sessions produced

### Shift handoff

All four runs brought the active incident, owner, and next step forward and moved the shift counts below the queue. At 390px the last of those three text spans starts at 634px in the original. The baseline revisions place it at 303px and 292px. The candidate revisions place it at 305px and 281px. Those coordinates establish placement. The anonymous render reviews separately favoured the candidate narrowly in pass one for emphasis and in pass two for keeping the title and status together and giving the owner and next action more room. The original four incident dialogs and the filters worked in all four revisions.

Two additional read-only sessions saw the original screen with three briefs. Both kept the counts first for a supervisor reviewing the finished shift and prioritised the active incident for both phrasings of the handoff task. This demonstrated sensitivity to the task in both conditions.

### Illustrated issue

Every run recommended a lead-story treatment and produced a second way to browse the issue. In pass one, the reviewer narrowly preferred the candidate. Its illustrated folio put the drawings in charge of the composition, and its recommended layout made the remaining stories easier to scan as a set. The baseline gave the publication a stronger masthead and showed the first supporting title earlier on the phone. Pass two was a tie. The candidate gave readers a direct jump to the contents and a compact grid alternate, while the baseline surfaced the first supporting story earlier and offered an orderly ruled index.

Both reviewers corrected initial claims about phone visibility after checking the actual 390×844 captures. All four recommendations showed the complete first supporting title in that viewport and placed that story’s title before its image. Placement claims need a viewport-sized capture or a measured position alongside the full-page render.

### Repair-club notice

All four sessions left the notice byte for byte. Both reviewers found the paper layout supported the brief at both widths, and the local reservation, confirmation, and later-sessions disclosure worked in Chromium.

### Verification

All 12 artifacts passed the functional checks exercised. Both directions in each editorial artifact preserved the four article targets and three supplied images and could be reached from the keyboard. Article links were checked offline. Automated audits found no horizontal overflow at either width. Of 32 rendered state and width combinations, 28 had no axe findings. The four findings came from the same baseline editorial implementation, where its comparison control sat outside a landmark in both directions and widths.

A separate fresh routing walkthrough used the updated write-first guidance. The explicit read-only audit and the inferred one-line copy fix began with a short kickoff and proceeded without interview questions. The conflicting past-due invoice briefs prompted a focused question about the amount versus the deadline, while the mockup inspection could continue. A direct build reused an approved option, and doctor ran as diagnostics. All nine kstack tests and all 26 Figma edition checks passed.

## Conclusion

The independent Codex render reviewers preferred the candidate in three matched comparisons and called the other three ties. The clearest benefit was a better emphasis and grouping in the handoff. Both conditions already recognised and fixed the central layout problem, handled the audience change, and preserved the strong control. The editorial executions covered similar ground, with one candidate folio providing a materially different way to browse. Keep the method in the two pilot routes. A human review and a second model would provide the next evidence about preference and transfer.

Frozen inputs, captures, audits, author notes, and the anonymous review sheet are in `.research/visual-judgement-pilot/` in the checkout used for this run.
