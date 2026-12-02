# Routing cases

Give an agent the prompt with kstack available. Record the route, mode, and first skills it would load. Use these as decision checks rather than matching the agent’s words. The prompts are synthetic.

| Prompt | Expected decision | Avoid |
| --- | --- | --- |
| “The overflow menu clips at 360 px. Fix it.” | `polish`, web layout guidance, verify at the failing and a nearby working width | Motion guidance, full audit |
| “The combobox focus ring disappears in dark mode. Fix it.” | `polish`, web platform semantics as needed, verify focus in dark mode | Springs, delight |
| “The sheet jumps if I drag it again while it’s closing.” | `polish`, fluid design, verify interruption; motion polish only if timing is also off | Layout redesign |
| “After the menu change, can you verify Escape returns focus to the trigger in WebKit?” | `review` in `dxe quick`, read-only and scoped to that interaction | Repo-wide sampling or edits |
| “Review this onboarding flow. Where could people get stuck?” | `review` in normal mode | Restricting the review to one named regression |
| “Add a size variant to Button and migrate the callers.” | `system`, check representative callers and compatibility | Treating it as a one-screen edit |
| “A failed retry can create two bookings. Fix the recovery flow.” | `harden`, resolve the interaction contract before edits | Visual polish alone |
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
| “This looks like every AI dashboard. Strip it back.” | `deslop`, name failures, restate intent, then cut | Adding a new aesthetic |
| “Rewrite our launch blog post.” | Outside kstack | `polish` with interface copy |
