# Changelog

## Unreleased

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
