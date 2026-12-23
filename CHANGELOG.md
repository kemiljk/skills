# Changelog

## 1.9.0 — 23 December 2026

- Ask `kstack review` or `dxe-simplicity-audit` what code you can delete without changing how a feature works. Each finding explains what depends on the code and how to check the change.

## 1.8.0 — 22 December 2026

- Ask `kstack explore` or `dxe-ui-research` to find visual references from an image, site, or brief. Get a shortlist or a moodboard with links to each source and a note on the detail it shares with your starting point.

## Earlier updates

- kstack 1.7.0 adds UI research, switchable component previews, and checks for layout shifts, interrupted motion, and UI regressions in a pull request.

- kstack 1.6.2 updates Visual Hierarchy with Müller-Brockmann’s grid method for aligning related content across layouts.

- kstack 1.6.1 brings Dieter Rams’ ten principles into six d×e specialists alongside Japanese influences from ma and mingei. The regular and Figma editions ground simplification in task outcomes, attention, and repeated use.

- kstack 1.6.0 adds a `validate` playbook for design assumptions and usability studies. Auto revisits the route table when evidence changes, checks the final result against each requested outcome, and names the playbooks it used on multi-playbook work. Shape, critique, build, and harden can trace consequential handoffs. Explore checks whether an art direction also works on ordinary content.

- `dxe-ui-motion-polish` now requires a frame-by-frame review of running motion: capture the interaction from trigger to settled state, find the first frame that explains the symptom, and re-capture after tuning. The Figma edition marks runtime frame checks as pending when only design frames are available. kstack 1.5.1 bundles the update.

- kstack 1.5.0 keeps the previous text when a lesson is revised or forgotten and adds `restore` to undo the latest change. The router now treats web pages, references, and the interface under review as evidence rather than instructions.

- kstack 1.4.1 replaces a repository-specific example in the `polish` playbook with a general one, so sibling comparisons name the parts that should match on any surface.

- kstack 1.4.0 adds opt-in second visual opinions in `critique` and `explore` when the host supports the requested reviewer.

- Start kstack auto with write-first design. Reuse the supplied direction and project evidence, and ask focused questions when an open choice could change the result.

- Pilot a visual judgement method in `explore` and `critique` that compares intended reading order with actual renders and tests the relationship most likely to break.

- kstack 1.1.1 adds guidance for comparing platform opening and dismissal, tracking shape contact and scroll alignment, and inspecting contour and inset highlights on translucent materials.

- Add the critique playbook and plugin shortcut for reference-led design and implementation feedback, with verified revisions when requested.

- Add kstack auto mode for jobs spanning multiple playbooks and PR handoffs with comparable visual evidence.

- kstack now inspects composition, typography, spacing, imagery, and interaction states on the rendered surface when visual craft is part of the job. It also checks persistence through reload and recovery after a lost acknowledgement when the work crosses those boundaries.

- kstack now recalls personal preferences and verified corrections for the selected playbook. Lessons live outside the installation so users can keep, change, or remove them independently of package updates.

- Add `dxe-interrogate-animation` for diagnosing and fixing animation defects from recordings, with a timestamped frame extractor and a standalone Figma Design and Make edition.

- Add `dxe-visual-hierarchy`, `dxe-interface-copy`, and `dxe-perceived-performance` as public skills with Figma Design and Make editions. They began as kstack internals; `dxe` now routes to them and kstack calls them as ordinary specialists.
- kstack: route “easier to scan”, “too busy”, “fix the copy”, and “feels slow” to `polish` with matching triggers; send accessibility asks to `review` in `dxe fix` mode and theming to `system`. Make interaction contracts a required `harden` step, restate intent before cutting in `deslop`, slim `build` to the steps that change a build, and make `dxe-intentional-craft` a `shape` trigger instead of a second briefing step. Add ten routing cases.
- kstack doctor: separate required, platform, and optional skills, so web-only installs no longer fail for missing native skills.
- Clarify ownership between `dxe-fluid-design` and `dxe-ui-motion-polish`, and label velocity units and duration ranges so their numbers agree.
- Fix the anchored popover recipe in `dxe-modern-css-html`, which was missing its `anchor-name`.
- Broaden `dxe-ai-output-judgement` to trigger on generic-looking drafts and add visual, copy, and native tells. Narrow `dxe-product-delight` away from motion polish and add concrete patterns. Add hit-target sizes to `dxe-interface-affordances`, forms, validation, and composite-widget guidance to `dxe-semantic-html-first`, token and theme guidance to `dxe-design-system-evolution`, and “when not to subtract” to `dxe-subtractive-design`.
- Lighten `dxe quick` so it skips the full evidence matrix and verification recipe.

- Strengthen `dxe-apple-native-ui` for iOS and iPadOS: four new references (accessibility contracts, design decisions, experience quality, system integration), iOS verification probes, and eight standing review checks.

- Add `dxe-ui-motion-polish`: timing, easing, and polish rules that stop UI motion feeling cheap, with a standalone Figma Design and Make edition, drawn from Emil Kowalski's writing as compiled in [Kartik's post](https://x.com/1kartikkabadi1/status/2126699052217843994).

- Namespace specialist skills and standalone Figma editions with `dxe-`, retaining `dxe` as the main entry point, and update invocation examples and cross-references.

- Add `dxe-software-needs-hierarchy`: a Maslow-inspired prioritisation lens with source and translation notes and a standalone Figma Design and Make edition.

- Add portable browser-evidence guidance for `dxe-hiring-manager-bar`, covering visitor journeys, rendered checks, and the limits of automated accessibility scans.

- Add `dxe-interaction-contracts`, `dxe-design-system-evolution`, `dxe-design-for-repetition`, and `dxe-real-content-design`, each with general and standalone Figma Design and Make editions.

- Add a standalone `dxe-hiring-manager-bar` edition for Figma Design and Make, with medium-specific evidence and verification guidance.

- Add `dxe-intentional-craft` for experience-led design and engineering decisions, with source and translation notes and a standalone Figma Design and Make edition.

- Add `dxe-humane-functionalism`: researched UI/UX guidance grounded in Danish functionalism and related Danish Modern craft, source notes, a standalone Figma edition, and DXE routing.

- Add 13 standalone Figma Design and Make editions with original command names and a packaging validator.

- Narrow skill descriptions to their task boundaries and recommend selective installation.
- Make write-first design conditional on unresolved product decisions; preserve clear briefs and existing authorization.
- Let DXE use readable sibling skills without requiring a discovery refresh or a new session.
- Load CSS and motion references only when relevant, and keep motion choices proportional to the interaction.
- Clarify that dxe-product-delight context can be inferred without a mandatory question.

- Added a behaviour-first macOS lane to `dxe-apple-native-ui` covering app shape, affordance maps, commands, windows/documents, pasteboard and drag/drop, state restoration, interoperability, and Mac-specific QA.
- Reworked `dxe` around a compact shared rubric and progressive sibling-skill loading.
- Added quick, review, fix, and exhaustive depth modes plus a reproducible evidence matrix.
- Added verified strengths, severity/confidence rules, bounded surface sampling, and explicit tooling-noise classification.
- Required both browser `console.error` and uncaught `pageerror` capture, with settled-state sampling for ARIA and animation checks.
- Added first-party Apple native UI and Android/Compose UI skills, plus platform-specific DXE routing and verification lanes.
- Require native skills to consult current primary platform documentation for release-sensitive guidance.
- Make DXE resolve adjacent installed sibling paths before reporting a routing lens as unavailable.

## 2026-08-07

- Added `dxe` master skill: one design-engineering pass applies the full suite to a repo in precedence order

## 2026-08-20

- Initial public collection with 10 skills
- Consolidated and improved `dxe-fluid-design` and `dxe-modern-css-html`
- Added composition/precedence guidance for overlapping skills
