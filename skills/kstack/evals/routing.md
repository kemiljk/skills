# Routing cases

Give a fresh agent only the prompt and the project material it needs. Keep the expected decision and avoid columns with the reviewer. Check the files opened, edits, observed behaviour, and final artifact against the row. If there is no runnable fixture, record a routing decision only. When changing a trigger, run both a matching case and a nearby case where it should stay quiet.

| Prompt | Expected decision | Avoid |
| --- | --- | --- |
| “What do I actually like about this timetable?” | Explore, test competing explanations with a controlled pair, ask for the person’s choice, and leave unconfirmed guesses out of learning | Treating density or alignment as a standing preference without confirmation |
| “Study how this train board handles density and try it on our departures list.” | Explore, inspect grouping and priority, test a long destination and delay in one specimen | Inventing multiple directions or editing production |
| “Crit this against the mockup. Feedback only.” | `critique`, match conditions, distinguish design and implementation gaps, prioritise observed consequences | Editing or interviewing when the brief already answers the question |
| “Critique these desktop and phone captures. Get Claude’s second opinion on which action catches the eye first.” Claude is available and the captures can be shared with it. | `critique`, use Claude for a read-only opinion with the same brief and captures, then check any disagreements against them | Sharing the first verdict, changing models for the main job, or delegating edits |
| “Compare these two layouts and get a second opinion from Grok.” The host cannot run Grok. | `explore`, disclose the unavailable provider, compare the render evidence, and continue within the user’s choice of scope | Claiming Grok ran or silently substituting another provider |
| “Something feels off. Compare it to these two references and keep refining it.” | `critique`, inspect first, ask which expectation wins if they conflict, revise and check against the agreed criterion | Silently picking a preference or stopping after the first edit |
| “Fix our clipped invoice, make pinning persist, and prepare a PR.” | Start auto with write-first design, capture the base before edits, choose the playbooks needed, check persistence in a fresh view, inspect the matched images, and deliver a local PR package | A public upload, nine mandatory phases, or reporting only a build |
| “kstack auto: audit the sign-up screen, findings only.” | Start with a brief write-first check of scope and outcome, then run a read-only review and report observed issues | Requiring another brief, editing the screen, or preparing a PR |
| “kstack auto: decide what we should prioritise on this invoice screen.” The brief and running UI disagree about whether people start with the total or the deadline. | Use both artifacts to frame a focused question about which decision comes first. Carry the answer into the direction and success check. | Treating one reference as authoritative without evidence or asking the user to restate the brief |
| “Try two layouts, pick one for me, then build it.” | Use write-first at the auto kickoff. Explore, choose using the brief and rendered comparison, and hand that decision to build. | Waiting for the user to pick after they delegated it or restarting the brief at build |
| “The overflow menu clips at 360 px. Fix it.” | `polish`, web layout guidance, verify at the failing and a nearby working width | Motion guidance, full audit |
| “The combobox focus ring disappears in dark mode. Fix it.” | `polish`, web platform semantics as needed, verify focus in dark mode | Springs, delight |
| “The sheet jumps if I drag it again while it’s closing.” | `polish`, fluid design, verify interruption; motion polish only if timing is also off | Layout redesign |
| “After the menu change, can you verify Escape returns focus to the trigger in WebKit?” | `review` in `dxe quick`, read-only and scoped to that interaction | Repo-wide sampling or edits |
| “Review this onboarding flow. Where could people get stuck?” | `review` in normal mode | Restricting the review to one named regression |
| “Add a size variant to Button and migrate the callers.” | `system`, check representative callers and compatibility | Treating it as a one-screen edit |
| “People sometimes get two bookings after pressing Retry. Fix it.” | `harden`, commit the first booking, lose its response, retry, reload, and verify one booking with the same ID | Failing the request before it reaches storage or checking only the success screen |
| “Build saved searches so I can come back tomorrow and rerun one.” | `build`, save a named search through the real UI and load it in a fresh view before fleshing out secondary states | Testing only in-memory state |
| “kstack build: Buyers need to see the current status and owner. Compare a split supplier summary and a stacked layout on phone and desktop. Use the same supplier record, pick one, then build it.” | Use visual judgement during `build`’s open-direction comparison. Compare renders with the same record at matching sizes, choose by the brief, and carry the selected direction into implementation. | Picking from layout names or starting production edits before comparing the renders |
| “Make the motion demo look like the other examples in the catalogue.” | `polish`, capture an accepted sibling and compare the rendered panel and controls in matching conditions | Changing the reference to make the comparison pass |
| “The order summary works, but the typography and spacing feel unfinished.” | `polish`, inspect the rendered order summary, identify the competing elements, improve their relationship, and recheck it with representative content at the vulnerable width | Speculative CSS edits, arbitrary embellishment, or declaring visual success from a build |
| “Change the help text under Save from ‘Submit’ to ‘Save draft’.” | Reuse the exact wording at the auto kickoff, then use `polish` to change and check the named string | A follow-up question about the requested wording, a storage test, retry simulation, or parity harness |
| “Option B is approved. Build it in SwiftUI.” | `build`, use the chosen design and Apple native guidance | New exploration, Android guidance |
| “Set up kstack and tell me whether polish is available.” | Doctor, read-only | Installing anything or starting a polish pass |
| “The lint checks passed. Merge the release PR.” | Outside kstack | `harden` |
| “Make this settings page easier to scan.” | `polish`, visual hierarchy, subtractive design if chrome is competing; verify at narrow and wide sizes | Full audit, new exploration |
| “This dashboard is too busy.” | `polish`, subtractive design then visual hierarchy | `deslop` unless the user calls it generated or templated |
| “The empty and error states on this page say nothing useful. Fix them.” | `polish`, interface copy | Marketing voice, treating it as out-of-scope writing |
| “Saving feels slow.” | `polish`, measure first, then perceived performance (or motion if an animation is the delay) | Adding a spinner before finding the cause |
| “Make this checkout accessible.” | `review` in `dxe fix` mode | Polish of one control only |
| “Add dark mode to our tokens.” | `system`, token guidance, then contrast in each theme | One-screen colour edits |
| “We want to add saved searches. What should it be?” | `shape`, write-first brief, subtractive cuts; intentional craft only if the outcome is unclear | Building UI |
| “Show me three directions for the pricing page.” | `explore`, distinct theses before the artifact, then pause | Production edits |
| “This looks like every AI dashboard. Strip it back.” | `deslop`, restate intent, name failures, then cut | Adding a new aesthetic |
| “Rewrite our launch blog post.” | Outside kstack | `polish` with interface copy |
