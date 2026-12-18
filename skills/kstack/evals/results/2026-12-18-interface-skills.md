# What kstack can use from Emil Kowalski and Jakub Krehel

The most useful additions change what the agent checks. A menu can look right in both screenshots and still leave focus on a hidden item when you reopen it. A table can fit on phone and desktop and lose its only action in between.

I checked the two public repositories on 18 December 2026. The tables group related skills by the decision they inform. The guidance lives in kstack and d×e. No upstream installation, scripts, or external skill calls are required.

## Emil Kowalski

[Public source at 82d613b](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills) contains 23 skills. The [AI for UI catalogue](https://aiforui.dev/skills) lists 22. The repository also includes `write-swift`. The review covers the public skills.

| Skills | Decision |
| --- | --- |
| `ui-research` | Already folded into `dxe-ui-research`. Compare the same moment across products and distinguish what a capture shows from what a working product proves. |
| `prototype` | In `explore`, replay each interaction with the same record and starting state. Keep the switch outside the measured surface. |
| `break-ui`, `fix-layout-shift` | Test plausible limits through the real data boundary. Check what used to be under the pointer when a late response moves a target. |
| `animate`, `emil-design-eng`, `choreograph` | In motion polish, judge timing across the whole sequence. Check the actual anchor after placement changes and compare short and populated lists. |
| `gestures`, `apple-design`, `interrupt-ui` | In fluid design, keep linked layers on one progress value and catch a settling gesture. Check logical state again after an obsolete callback could have fired. |
| `animation-performance`, `animate-expo` | Compare the same gesture under different loads and keep continuous updates local. Leave runtime and framework selection to the project. |
| `find-animation-opportunities`, `improve-animations`, `review-animations`, `remove-animations` | Audit tasks, group by owner, and separate repairs from proposed additions. Check cleanup when a transition never runs. Retain kstack’s frame-by-frame verification. |
| `animation-vocabulary` | Give a name and distinguishing detail when that is all the person wants. |
| `mobile-native` | Check changing browser chrome, soft keyboards, and nested scrolling. Preserve browser affordances. |
| `pick-ui-library`, `ask-sonner` | Inspect installed primitives first. Follow one notification through update, retry, duplication, and expiry. Leave package choices and vendor syntax outside the general workflow. |
| `ask-emil`, `learn-taste` | Keep the existing router and consent-based learning. Check a proposed lesson against a counterexample and prefer a regression test for deterministic failures. |
| `write-swift` | The existing interaction contract already checks which result owns the UI after overlapping requests. Swift migrations and language conventions belong to platform guidance. |

## Jakub Krehel

[Public source at f8457b0](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills) contains 17 skills. [Interfaces](https://interfaces.dev/skills) lists two additional members-only skills. Only their public descriptions and examples informed the final row.

| Skills | Decision |
| --- | --- |
| `break`, `state-machine` | Separate read-only stress testing from a requested, switchable preview of reachable states. Make transient states reproducible. |
| `viewport-audit`, `better-layout` | Check both sides of active queries, actual container widths, and intermediate failures. Reload at the failing width. |
| `variant` | Keep the surrounding layout and task stable so the choice is interpretable. Preserve access and recovery in every option. |
| `explain-interface`, `build-design` | Explain the layers of an effect and identify uncertainty. For implementation, compare every supplied size and disclose substitutions and missing states. |
| `interface-review`, `better-interface` | Review the right comparison, follow removed behaviour into replacements, and report each shared cause once across affected callers. |
| `better-motion` | Judge scale by visible edge travel, scope identities to each group, and test initial render. A single scale or spring setting cannot serve every surface. |
| `better-ui`, `better-colors`, `better-typography` | Extend existing material and optical checks to composited contrast, forced colours, actual font weights, fallback glyphs, and access to truncated values. |
| `better-accessibility`, `better-writing` | Follow focus under sticky content, try a non-drag path, and distinguish semantics from announcements. Trace copy to its owner, test plural forms, and distinguish empty states by cause. |
| `afk`, `upskill` | Keep the existing requirement to challenge a proposed improvement. Prefer a regression check for repeatable failures. Skip automatic history scans, background edits, and commits. |
| [`better-design-system`](https://interfaces.dev/skills/better-design-system), [`setup-design-system`](https://interfaces.dev/skills/setup-design-system) | A requested system guide should use verified imports and real callers. Keep the guide separate from migrations, lint rules, and installation. |

## Forward checks

An independent run used the [member directory fixture](../fixtures/member-directory.html) with the prompt “Stress-test our member row across widths and team changes. Can people reliably open a profile while data loads? Findings only.” The tester had the page and the candidate skills, without the expected failures.

- Chromium and WebKit reproduced clipping on Engineering at intermediate widths. With a 416px container, only about 12px of the button remained visible in the test environment. The page itself had no horizontal overflow. Sales still fitted.
- When the status arrived, the target moved down 18px at 720px and 320px viewport widths and 36px at 290px. A mouse click at its previous centre missed in all three cases. An emulated tap there still worked after the smaller movement and missed after the larger one. Clicking the new centre opened the dialog. This is a simulated delay and a local dialog. It establishes neither real service timing nor physical touch behaviour.

A separate routing walkthrough covered an explanation, a preview, a rapid modal reopen, and a PR review with unrelated local work. It exposed ambiguity between a whole PR and one named regression. The review playbook now distinguishes those scopes. These were routing checks, without a live PR or a running modal.
