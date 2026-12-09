# Auto mode

Run [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) first on every auto task, before choosing a playbook. Use the evidence and any focused questions to establish the intended result, surface, and deliverable. A clear brief, narrow fix, or read-only check can start with a single working sentence. Carry that initial decision into each playbook, and revisit it when the evidence or the user's direction changes.

For a review or a plan, return findings or a plan. For implementation, carry the change through verification. For an explicit `kstack auto` implementation in a Git project, prepare a local PR handoff by default. Honour narrower requests such as “patch only” or “skip the PR”. Also prepare the handoff whenever a user asks for a PR in ordinary language. Open [the PR evidence workflow](pr-evidence.md) before the first edit so you can capture the starting state. For work outside Git, deliver the change and evidence directly.

## Choose and revisit the route

1. Before editing, identify each distinct outcome in the request, what the project already demonstrates, and the check that would establish each consequential result. Start with the playbook that owns the first unresolved decision or change. An approved direction goes straight to implementation. A focused fix can stay in one playbook.
2. Open the chosen playbook and follow the router's run steps. At a handoff or when evidence changes the diagnosis, check the full [route table](../SKILL.md#routes) again. Ask which outcomes remain and who owns the next decision. Switch when the remaining work has a different purpose, such as settling a direction, testing a design assumption, building the chosen option, or repairing a shared contract. Keep one active playbook and carry the agreed direction, evidence, and unfinished checks forward.
3. Before reporting, revisit each requested outcome against the evidence. Run outstanding checks on the final result where feasible. An earlier check counts if the relevant code, state, and conditions still match. If a later change can affect an earlier result, repeat that check.

## Match verification to the claim

| What you need to establish | Evidence to collect |
| --- | --- |
| A design decision serves the intended task | Use realistic content and the decisive state or viewport. For visual choices, compare matched renders and check the condition most likely to break the chosen relationship. For claims about what people find or understand, use relevant user evidence or leave the claim open. |
| An interaction works or recovers | Start from the real entry point. Exercise the named input, outcome, and relevant interruption or failure. Where persistence matters, read it back after reload or from a new view. State which dependencies were simulated. |
| A shared change works beyond the screen that exposed it | Check that screen and a representative caller with a meaningful difference in theme, layout, or state. |

Use the evidence a playbook already collects. Keep routine checks small. A passing build supports a build claim. When runtime, design, or participant evidence is unavailable, say exactly which claim is still open and why.

| User request | How to choose |
| --- | --- |
| “Make this invoice easier to scan and prepare a PR.” | Capture the invoice, run `polish`, compare the renders, and prepare the PR. |
| “Build the saved-search flow and make sure a failed save can be retried.” | Use `build` for the real save path. Hand the working flow to `harden` if recovery still needs implementation or proof. |
| “Review checkout and fix what you find.” | Start with `review`. Fix a bounded issue there. Use `system` if the evidence shows the shared control needs to change, then recheck checkout and a representative caller. |
| “This works, but it misses the feel of the reference. Find out why and improve it.” | Start with `critique`. Establish the intended effect, compare both surfaces, then revise and recheck the most consequential gap. |
| “Show me options.” | Use `explore` and deliver the comparison. If asked to choose and implement, use the brief, personal preferences, and rendered evidence to pick a direction, explain the choice briefly, and continue to `build`. |
| “Will people understand that this edit is still a draft?” | Use `validate` if the user wants evidence or a test plan. Ask participants what they expect on returning or sharing, and check how their interpretation compares with the actual state. |

Auto delegates workflow choices to the agent. Respect any decision the user reserves, such as choosing their own design direction. Stop when the requested outcome is demonstrated or when a named dependency prevents further progress. For a completed PR handoff, return the draft or local package with the evidence a reviewer can inspect.

Report the playbooks actually used and a short reason for each handoff on multi-playbook work. Keep a single-route fix to its result and the check that supports it. For any open verification, name the missing condition beside the affected outcome.
