# kemiljk/skills

Personal agent skills distilled from [Karl Koch](https://karlkoch.me)'s writing on design engineering, fluid interfaces, semantic HTML, and AI judgement, with researched design traditions translated into practical UI and UX guidance.

Install individual specialists for focused work, use `kstack` to auto-route ordinary design-engineering jobs, or use `dxe` for a coordinated design engineering review.

## Figma Design and Make

The [Figma editions](figma/skills/) are self-contained Markdown files adapted to Figma Design and Make. Each has the same skill name as its regular edition, including `dxe` and `dxe-fluid-design`. Use these files for Figma skill uploads; the installer commands below install the regular agent editions.

The Figma `dxe` edition contains its own rubric. Its exhaustive mode expands coverage of accessible screens and states; it does not require sibling skills.

## Install

### kstack route shortcuts

In Codex, install the plugin from the terminal:

```bash
codex plugin marketplace add kemiljk/skills
codex plugin add kstack@design-engineer
```

In Claude Code, run:

```text
/plugin marketplace add kemiljk/skills
/plugin install kstack@design-engineer
```

Start a fresh session and type `$kstack:auto` in Codex or `/kstack:auto` in Claude Code, followed by your task. Replace `auto` with `shape`, `validate`, `explore`, `build`, `polish`, `harden`, `system`, `deslop`, `critique`, `review`, or `portfolio` to choose a playbook directly. Ask `explore` to help identify your personal taste. It tests a guess with two visual treatments, invites your correction, and saves a standing preference when you ask it to remember. Use `explore` to study a reference and try its visual decisions on new content. Use `critique` to compare a design and its implementation with a brief or reference. Ask for feedback alone, or ask it to revise the work and repeat the comparison. The plugin includes the router and its specialists.

### Selective (recommended)

Use the [skills CLI](https://github.com/vercel-labs/skills) to list the available skills, then install the workflows you need:

```bash
npx skills add kemiljk/skills --list
npx skills add kemiljk/skills -g --skill dxe-fluid-design --skill dxe-modern-css-html
```

Omit `-g` for a project-local installation. Choose the appropriate agents with `-a`, and keep one discoverable copy per skill in each host. Cross-host links to the same source are useful; duplicate entries in one host are not.

### Full collection

Install every regular agent skill, then choose the agents to install to:

```bash
npx skills add kemiljk/skills -g --skill '*'
```

Use `-a` to target specific agents, such as `-a codex` or `-a claude-code`. The CLI’s `--all` option installs every skill to every agent without prompting. See the [installer reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for the available options.

Verify installed skills with `npx skills ls -g`. Update global installations with `npx skills update -g`; for project installations, use `npx skills update -p`. Renaming an installed skill requires installing its new name; see [Migration](#migration).

## Task router: `kstack`

`kstack` is the default way into design-engineering work in this collection. Tell it what you’re trying to do and it chooses a path through the public `dxe*` skills. When visual quality is part of the job, it inspects the rendered interface, refines the details that affect the task, and compares the result under the same conditions. You can ask for a visual craft pass on a single screen.

Start with the full collection if you want kstack to handle any of its routes.

```bash
npx skills add kemiljk/skills -g --skill '*'
```

For a selective install, include `kstack`, `dxe-write-first-design` for auto, and the d×e skills your routes use. Installing kstack alone adds its playbooks. Public d×e skills are installed separately. `kstack doctor` separates the skills a route always needs from platform and optional ones, so a web-only install does not need the native skills.

### How to invoke

| Prompt | Behaviour |
| --- | --- |
| `kstack` + the job | Starts with write-first design and chooses the playbook or playbooks the job needs |
| `kstack auto` + the job | Chooses the playbooks the outcome requires, revisits the choice when evidence changes, and reports handoffs and verification. Prepares a local PR handoff for implementation in Git unless you opt out. |
| “What can we delete from the card layout without changing how it behaves?” | Uses `review` with [`dxe-simplicity-audit`](skills/dxe-simplicity-audit/SKILL.md) to trace what depends on the code and suggest how to verify each cut |
| “How do other products show that an inline edit failed? What should our table do?” | Picks `explore` with `dxe-ui-research` and recommends one approach with sources |
| “Plan a test of whether people can find an archived receipt” | Picks `validate`, defines a realistic task and what observations would change the decision |
| “Fix the invoice on mobile and prepare a PR” | Captures the baseline, fixes and verifies the change, and prepares a patch or branch, PR body, visual evaluation, and comparable screenshots. Ask to open a draft to publish it. |
| “Use kstack to harden this checkout” | Picks harden from the wording |
| “kstack: strip the slop on this dashboard” | Picks deslop |
| “Use kstack to make this settings page easier to scan” | Picks polish, with visual hierarchy |
| `kstack shape` / `build` / … | Optional override if you already know the route |
| `kstack review src/components` | Reviews that path via `dxe` |
| `kstack doctor` or `kstack doctor polish` | Checks the installed collection or a route and reports missing files |

It will not load every skill. Extra lenses only come in when the work needs them. See [`skills/kstack/SKILL.md`](skills/kstack/SKILL.md).

### Research a UI decision

“Use kstack explore to find out what other apps show when you reopen a search with no query. Our tablets are shared across shifts.”

[`dxe-ui-research`](skills/dxe-ui-research/SKILL.md) compares real examples and recommends what fits. In this case, whether the next person can see a colleague’s recent searches matters more than how many apps show a history. Ask for a handoff prompt if someone else will build it.

The skill can use Mobbin, Refero, [Kage](https://kage.design/mcp-setup), or other available MCPs alongside working products, documentation, and source code. No particular service is required. The starting point was Emil Kowalski’s [UI Research](https://aiforui.dev/skills/ui-research).

### Find visual references

“I like how easy it is to scan the times in this departures app. Use kstack explore to make me a moodboard for our festival schedule.”

You might end up looking at a track list and a printed concert programme alongside the app. What happens to the times when a title runs to three lines? Each example links back to the work and points out the detail worth looking at. Ask for references alone if you just want a shortlist. This part of UI research draws on [ibelick’s find-references](https://github.com/ibelick/skills/blob/main/skills/find-references/SKILL.md).

### Try a component under different conditions

| Ask kstack | What you get |
| --- | --- |
| “Try to break this member row. Findings only.” | `review` checks reachable states, awkward data, and the widths where actions disappear. |
| “Let me switch between the picker’s loading, empty, and error states.” | `explore` puts the real picker in an isolated preview with controls to revisit each state. |
| “How does this header get that frosted edge?” | `explore` explains what’s visible and which parts of the implementation are inferred. |
| “The menu closes itself when I reopen it quickly. Fix it.” | `polish` checks what happens when an earlier transition finishes after the next action. |
| “Review this PR for UI regressions.” | `review` follows the change into affected screens, including callers outside the diff. |

See [the source comparison and browser trial](skills/kstack/evals/results/2026-12-18-interface-skills.md) for what changed after reviewing Emil Kowalski’s and Jakub Krehel’s skills.

### Ask for a second visual opinion

“Use kstack critique on these captures. Ask Claude for a second opinion on which action catches the eye first.” In a host that can delegate to the requested provider, kstack gives the reviewer the same question and shareable captures, then checks their findings against the evidence. You can also ask during `explore` when choosing between layouts. Provider and image access depend on your host. See [the second-opinion guidance](skills/kstack/internals/second-opinion.md).

### What kstack remembers

kstack can carry a correction into the next job. If a user wants related animations to share a playhead, it can remember where that preference applies. If a layout fix passes the build but fails on a phone, it can keep the check that exposed the mistake. Ask “what have you learned about polish?”, change a preference, or ask it to forget one. Changing or forgetting a lesson keeps the earlier version in a hidden `.history` folder, so you can ask kstack to restore it.

Personal lessons are ordinary Markdown files under `~/.config/kstack/learning/` by default. The helper honours an absolute `XDG_CONFIG_HOME` or an explicit absolute `KSTACK_LEARNING_DIR`. Local agents using the same directory share those lessons. Updating or reinstalling the skill replaces its packaged instructions and leaves that directory alone. If you previously customised an installed playbook by hand, copy the decisions you want to keep into personal lessons before updating.

## Review orchestrator: `dxe`

`dxe` is the coordinated **review** engine — paired with [d×e](https://designengineer.xyz). It starts with a compact shared rubric, gathers repository and rendered evidence, then loads specialist sibling skills only when the target warrants them. Prefer asking `kstack` to review when you want that pass through the router; call `dxe` directly when you already know you want a review.

Install `dxe` and the relevant specialists for a normal pass. If a required lens is unavailable, the pass continues with the shared rubric and discloses the missing guidance. For `dxe exhaustive`, install all specialists in its [routing table](skills/dxe/SKILL.md#progressive-sibling-routing); installing the full collection above includes them. Standalone specialists such as `dxe-hiring-manager-bar` remain separately invocable and are not automatically routed by `dxe` (they are reachable from `kstack` playbooks when that job fits).

### How to invoke

In an agent with the skills installed, ask for a pass using the prompts below. Explicit invocation syntax depends on the host; you can also ask “Use the dxe skill to review this interface.”

| Prompt | Behaviour |
| --- | --- |
| `dxe` / “run a dxe pass” | Review representative surfaces in the workspace; report findings and proposed changes without edits |
| `dxe quick` | Compact review of one representative surface |
| `dxe src/components` | Review that path; a path can scope any mode |
| `dxe review` | Findings only; no edits |
| `dxe fix` | Review, implement bounded high-confidence fixes, and verify affected behaviour |
| `dxe exhaustive` | Read every routed specialist and inspect all discoverable surfaces and states in scope; no edits unless fixes are also requested |
| “apply all skills” | Alias for `dxe exhaustive` |

### What it reviews

Phases in order:

1. **Intent** — `dxe-write-first-design`, `dxe-subtractive-design`, `dxe-visual-hierarchy`, `dxe-interface-copy`  
   Hypothesis for the pass; cut unexplained chrome and generative residue; check what people notice first and what the words promise.
2. **Platform** — web: `dxe-semantic-html-first`, `dxe-modern-css-html`; native: `dxe-apple-native-ui`, `dxe-android-native-ui`
   Native controls and platform semantics before custom reconstructions.
3. **Feel** — `dxe-fluid-design`, `dxe-ui-motion-polish`, `dxe-interface-affordances`, `dxe-perceived-performance`, `dxe-product-delight`  
   Interruptible motion, cheap-feeling timing, discoverable controls, honest waits, care over novelty.
4. **Bridge** — `dxe-design-engineering`  
   Map design structure to code structure; keep taste attached to materials.
5. **Shipping** — `dxe-ai-output-judgement`, `dxe-prototype-to-production`  
   Name concrete AI-median failures; harden empty/error/auth/focus paths.

Every phase is considered, but sibling skills are loaded progressively from evidence rather than up front. You get a single report with the hypothesis, evidence, verified strengths, confidence-tagged findings, subtractive cuts, verification status, and explicit limits.

Use individual skills when you want a narrow lens. Use `kstack` for ordinary design-engineering jobs and let it choose the path. Use `dxe` for a coordinated review of a repository or interface; normal review uses representative sampling and reports its limits.

## Skills

| Skill | Use when |
| --- | --- |
| `kstack` | **Task router**: tell it the job; it chooses a path through the public `dxe*` suite |
| `dxe` | **Coordinated review** — shared rubric and relevant routed specialists for a repository or interface |
| `dxe-hiring-manager-bar` | Review a job-seeking portfolio and recommend prioritized site code and content changes |
| `dxe-fluid-design` | Interfaces need physical motion, gestures, layout continuity |
| `dxe-ui-motion-polish` | Motion feels cheap, laggy, or decorative: frequency, easing, duration, and performance |
| [`dxe-interrogate-animation`](skills/dxe-interrogate-animation/SKILL.md) | A transition flashes, jumps, or stalls. Record it, find the first bad frame, fix the cause, and replay the same interaction. |
| `dxe-simplicity-audit` | Find code you can delete, behaviour the platform already provides, and work repeated on each interaction |
| `dxe-modern-css-html` | Choosing native features, checking support, or replacing legacy workarounds |
| `dxe-semantic-html-first` | Building controls, forms and validation, disclosure, dialogs, and composite widgets |
| `dxe-apple-native-ui` | SwiftUI, UIKit, AppKit, and Apple-platform UI work, with iOS and iPadOS references for accessibility, design decisions, experience quality, and system integration, and a behaviour-first macOS workflow |
| `dxe-android-native-ui` | Kotlin, Jetpack Compose, Android Views, and Compose Multiplatform UI work |
| `dxe-interface-affordances` | Discoverability, hit targets, and perceptible interaction cues matter |
| `dxe-visual-hierarchy` | A screen is hard to scan, everything competes, or the primary action is unclear |
| `dxe-interface-copy` | Labels, buttons, errors, empty states, and confirmations need to say what people can do |
| `dxe-perceived-performance` | Input feels unresponsive, loading blocks or jumps, or people can't tell whether something worked |
| `dxe-ui-research` | Find visual references, curate a sourced moodboard, or compare UI patterns for a recommendation or handoff |
| `dxe-write-first-design` | Establish the intended outcome and resolve open choices with project evidence, design knowledge, and focused questions |
| `dxe-design-engineering` | Bridging design intent and production implementation |
| `dxe-interaction-contracts` | Resolving the behaviour a component or flow promises, including interruption, persistence, and recovery |
| `dxe-design-system-evolution` | Choosing bounded component, variant, API, or token changes and planning compatibility and migration |
| `dxe-design-for-repetition` | Reducing recurring effort while preserving discoverability, context, and safe recovery |
| `dxe-real-content-design` | Using representative content to shape hierarchy, comparison, layout, and component structure |
| `dxe-intentional-craft` | Developing design and engineering ideas through human intention, focused scope, and evidence of craft, inspired by Apple's *Intention* film |
| `dxe-product-delight` | Adding care and anticipation without confusing novelty for care |
| `dxe-subtractive-design` | Removing noise and requiring purpose |
| `dxe-humane-functionalism` | Applying Danish functionalism to UI structure, perception, human fit, everyday use, and craft |
| `dxe-software-needs-hierarchy` | Prioritising software improvements through basic function, trust, belonging, competence, and growth, inspired by Maslow |
| `dxe-ai-output-judgement` | Critiquing generated or generic-looking UI, prose, or code |
| `dxe-prototype-to-production` | Hardening happy-path prototypes for real use |

## Composition / precedence

Use `dxe-interaction-contracts` when behaviour is unresolved, `dxe-design-system-evolution` when a shared model needs to change, `dxe-design-for-repetition` when a task's cost accumulates, and `dxe-real-content-design` when placeholder content is hiding structural decisions. Each supports a focused proposal, review, or authorised implementation without requiring a full suite pass. All four have self-contained Figma Design and Make editions.

For an experience-led craft pass, ask “Use `dxe-intentional-craft` to develop this idea” or “Use `dxe-intentional-craft` to refine this flow.” It translates Apple's 2013 *Intention* film into general design engineering decisions. Its [source and translation notes](skills/dxe-intentional-craft/references/source-and-translation.md) link the published copy, preserve an ordered paraphrase, and distinguish the film's message from the skill's software applications.

For a focused functionalist pass, ask “Use `dxe-humane-functionalism` to improve this flow.” It balances reduction with discoverability, useful density, accessibility, and product character. Its [research notes](skills/dxe-humane-functionalism/references/research.md) distinguish historical sources from contemporary UI applications.

For a needs-based quality review, ask “Use `dxe-software-needs-hierarchy` to prioritise improvements to this flow.” It translates Maslow's hierarchy into software decisions while allowing needs to overlap and vary by task. Its [source and translation notes](skills/dxe-software-needs-hierarchy/references/source-and-translation.md) distinguish the original framework from the software interpretation. A standalone Figma Design and Make edition is included.

Select skills for the task, not merely because their subject appears in a file. For a requested broad pass, `dxe` considers these lenses and loads only relevant guidance:

1. **Intent** — `dxe-write-first-design`, `dxe-subtractive-design`, `dxe-visual-hierarchy`, `dxe-interface-copy`
   Add `dxe-intentional-craft` when an experience-led direction is requested.
   Add `dxe-humane-functionalism` when a Danish functionalist lens is requested.
   Add `dxe-software-needs-hierarchy` when a Maslow-inspired needs lens or needs-based prioritisation is requested.
2. **Platform** — web: `dxe-semantic-html-first`, `dxe-modern-css-html`; native: `dxe-apple-native-ui`, `dxe-android-native-ui`
3. **Feel** — `dxe-fluid-design`, `dxe-ui-motion-polish`, `dxe-interface-affordances`, `dxe-perceived-performance`, `dxe-product-delight`
4. **Bridge** — `dxe-design-engineering`
5. **Shipping** — `dxe-ai-output-judgement`, `dxe-prototype-to-production`

When motion taste and CSS purity disagree:

- `dxe-fluid-design` decides how the interaction should feel
- `dxe-ui-motion-polish` decides whether motion should exist, plus easing, duration, and origins that stop it feeling cheap
- `dxe-perceived-performance` decides what feedback a wait needs; it does not hide a real load cost behind animation
- `dxe-modern-css-html` chooses the most native implementation that can deliver it
- JavaScript/Motion/SwiftUI remain appropriate for interruption, velocity, and gesture continuity CSS cannot express

## Migration

All specialist skill names now use `dxe-` (for example, `fluid-design` → `dxe-fluid-design`). The main `dxe` entry point keeps its name. Folder names, invocation names, and standalone Figma filenames use the same names.

Install the renamed skills using the commands above, then remove the corresponding old unprefixed installations from the same agents and scope to avoid duplicate discovery. Preserve any local customizations before replacing an installation. An update of an old name is not a substitute for this migration. For Figma, replace old uploads with the renamed standalone files.

`dxe-fluid-design` and `dxe-modern-css-html` previously lived in standalone repositories:

- https://github.com/kemiljk/fluid-design
- https://github.com/kemiljk/modern-css-html

Their repository URLs remain unchanged. The skill names now use the `dxe-` prefix; the main `dxe` entry point keeps its name. New installs should use this collection.

## Source writing

These skills compress lessons from essays such as:

- [10 Principles for Fluid UI](https://karlkoch.me/writing/10-principles-for-fluid-ui)
- [On the semantic web](https://karlkoch.me/writing/on-the-semantic-web)
- [Write-first design](https://karlkoch.me/writing/write-first-design)
- [The slop isn't the models](https://karlkoch.me/writing/the-slop-isnt-the-models)
- [Ten principles for product delight](https://karlkoch.me/writing/ten-principles-for-product-delight)
- [Beauty comes from absence](https://karlkoch.me/writing/beauty-comes-from-absence)
- [Design for handshakes, not handovers](https://karlkoch.me/writing/design-for-handshakes-not-handovers)
- [On teaching AI how you work](https://karlkoch.me/writing/on-teaching-ai-how-you-work)
- [The hiring manager is your user](https://karlkoch.me/writing/the-hiring-manager-is-your-user/)

## Validation

From the repository root, check that the standalone Figma editions cover the regular skills and meet the collection’s metadata, licensing, and dependency rules:

```bash
python3 scripts/validate-figma.py
```

`kstack` is agent-only for now (multi-file playbooks) and is excluded from Figma coverage until a standalone edition exists.

Each skill should stay:

- trigger-precise in frontmatter `description`
- compact in activated `SKILL.md`
- focused on useful decisions and project constraints, without mandatory process for routine edits
- progressively disclosed when examples are long enough for `references/`

## License

MIT. The Apple native guidance also preserves its upstream MIT attribution and license notice.
