# Auto mode

Run [`dxe-write-first-design`](../../dxe-write-first-design/SKILL.md) first on every auto task, before choosing a playbook. Use the evidence and any focused questions to establish the intended result, surface, and deliverable. A clear brief, narrow fix, or read-only check can start with a single working sentence. Carry that initial decision into each playbook, and revisit it when the evidence or the user's direction changes.

For a review or a plan, return findings or a plan. For implementation, carry the change through verification. For an explicit `kstack auto` implementation in a Git project, prepare a local PR handoff by default. Honour narrower requests such as “patch only” or “skip the PR”. Also prepare the handoff whenever a user asks for a PR in ordinary language. Open [the PR evidence workflow](pr-evidence.md) before the first edit so you can capture the starting state. For work outside Git, deliver the change and evidence directly.

Choose from the playbooks in the router. Start with the smallest set that can deliver the result. Run each selected playbook with its normal specialists, permissions, and personal lessons. Carry forward its decisions, artifacts, and verification. After each phase, ask what part of the requested outcome still lacks work or evidence. Switch playbooks only when that answer gives the next one a distinct job. A verification step already completed inside a playbook counts.

| User request | How to choose |
| --- | --- |
| “Make this invoice easier to scan and prepare a PR.” | Capture the invoice, run `polish`, compare the renders, and prepare the PR. |
| “Build the saved-search flow and make sure a failed save can be retried.” | Use `build` for the real save path. Hand the working flow to `harden` if recovery still needs implementation or proof. |
| “Review checkout and fix what you find.” | Start with `review`. Fix a bounded issue there. Use `system` if the evidence shows the shared control needs to change, then recheck checkout and a representative caller. |
| “This works, but it misses the feel of the reference. Find out why and improve it.” | Start with `critique`. Establish the intended effect, compare both surfaces, then revise and recheck the most consequential gap. |
| “Show me options.” | Use `explore` and deliver the comparison. If asked to choose and implement, use the brief, personal preferences, and rendered evidence to pick a direction, explain the choice briefly, and continue to `build`. |

Auto delegates workflow choices to the agent. Respect any decision the user reserves, such as choosing their own design direction. Stop when the requested outcome is demonstrated or when a named dependency prevents further progress. For a completed PR handoff, return the draft or local package with the evidence a reviewer can inspect.
