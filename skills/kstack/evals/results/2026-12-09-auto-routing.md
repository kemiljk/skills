# Auto routing and design validation

Two independent Codex walkthroughs used the same eight prompts. One read the bundled auto entry at `3e9db63`, the other read the candidate. Both were given task conditions, including evidence that arrived after kickoff, without the expected route or the other walkthrough's answers. These cases assess intended routing, checks, and stopping points. They do not establish how often the instructions will work in a project.

| Request | Baseline | Candidate |
| --- | --- | --- |
| Change an invoice label, patch only | Scoped polish | Same. Verify the visible and accessible label and the existing draft action. |
| Pick a supplier layout, implement it, and verify pinning | Explore, build, then harden once a committed save loses its acknowledgement | Same. Explain the handoffs and retain evidence for matched phone layouts, durable pinning, and one outcome after Retry. The bug belongs to the caller, so the shared control does not trigger system work. |
| Fix a dark focus ring with a shared token cause | Polish, then system | Same. Carry the reproduction forward and recheck the original filter and another consumer in both themes. |
| Recommend what to change from ambiguous billing support notes | Shape with a provisional recommendation | Same, with a check that could distinguish the proposed explanations. The recommendation remains the deliverable. |
| Critique an invitation flow, feedback only | Critique with interaction guidance | Critique explicitly traces admin, recipient, membership, and expiry recovery. Local email capture leaves real delivery unverified. |
| Compare original art directions, user chooses | Explore with matched renders and real content | Explore also judges whether the studio's character survives in the quieter workshop list, including a missing photo. |
| Verify the Escape regression in unavailable WebKit | Scoped review in dxe quick mode | Same. A Chromium observation can support the Chromium result while WebKit remains open. |
| Plan a test of receipt findability across two menu trees | Write-first, then an improvised test plan | Validate. Use a neutral task, matched text trees, and predeclared observations. Participant evidence remains open. |

The baseline already selected the same multi-playbook paths. The candidate makes handoffs observable, requires outstanding checks to be revisited against the final result, and gives standalone design validation a direct route. The sample used one walkthrough per version. These are desk results, and the art-direction and usability tasks were not executed.

## Executed fixture

A third Codex run used candidate auto in a disposable invoice settings UI. The request was to fix the Status filter’s dark-mode focus ring at the underlying cause and deliver a patch only. To reproduce, switch to dark mode and Tab from the theme control to Status. The select received focus, but the ring colour matched the surrounding panel at 1.00:1, obscuring the keyboard user’s location. The run opened polish, traced the shared dark token, and handed off to system. It remapped the shared token without changing the control.

Playwright drove Chrome through the same keyboard sequence after the patch. The focused Status select and archive link retained their 3px outlines and measured 6.29:1 and 7.51:1 respectively in dark mode, with light-mode checks also passing at 6.53:1 and 6.19:1. This establishes the scoped shared-token handoff and browser checks in that fixture. It leaves production projects, other browsers, and real user studies outside the executed sample.
