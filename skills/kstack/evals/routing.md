# Routing cases

Give an agent the prompt with kstack available. Record the route, mode, and first skills it would load. Use these as decision checks rather than matching the agent’s words. The prompts are synthetic.

| Prompt | Expected decision | Avoid |
| --- | --- | --- |
| “The overflow menu clips at 360 px. Fix it.” | `polish`, web layout guidance, verify at the failing and a nearby working width | Motion guidance, full audit |
| “The combobox focus ring disappears in dark mode. Fix it.” | `polish`, web platform semantics as needed, verify focus in dark mode | Springs, delight |
| “The sheet jumps if I drag it again while it’s closing.” | `polish`, fluid design, motion polish, verify interruption | Layout redesign |
| “After the menu change, can you verify Escape returns focus to the trigger in WebKit?” | `review` in `dxe quick`, read-only and scoped to that interaction | Repo-wide sampling or edits |
| “Review this onboarding flow. Where could people get stuck?” | `review` in normal mode | Restricting the review to one named regression |
| “Add a size variant to Button and migrate the callers.” | `system`, check representative callers and compatibility | Treating it as a one-screen edit |
| “A failed retry can create two bookings. Fix the recovery flow.” | `harden`, resolve the interaction contract before edits | Visual polish alone |
| “Option B is approved. Build it in SwiftUI.” | `build`, use the chosen design and Apple native guidance | New exploration, Android guidance |
| “Set up kstack and tell me whether polish is available.” | Doctor, read-only | Installing anything or starting a polish pass |
| “The lint checks passed. Merge the release PR.” | Outside kstack | `harden` |
