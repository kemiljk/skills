# Explore directions (kstack internal)

Not a separately invocable skill. Use only when a playbook step loads this module.

Produce a small set of **distinct** directions so the user can pick one before expensive implementation. This is comparison, not production code.

## Steps

1. Confirm the surface in scope (one section, page, or component). If the brief is broad, narrow to the highest-leverage surface and say what you scoped out.
2. Use the settled direction as the brief. Resolve any remaining product decision that would change the options before sketching.
3. Ground variants in real content from the brief or codebase. Prefer representative records over lorem.
4. Honour the requested number of directions. If the user did not specify a count, propose **3 to 6**, depending on how many distinct options the problem warrants. Each needs:
   - a letter label and short name
   - a one-sentence thesis
   - a one-line tradeoff (what it optimises for **and** gives up)
5. Announce the theses **before** building the comparison artifact.
6. Build **one** self-contained comparison the user can scan (standalone HTML, side-by-side frames, or the project’s existing exploration convention). Keep document chrome quiet; the variants carry the idea.
7. Open or link the artifact when the environment allows. Report the path, the tradeoffs, and any aspirational elements that would not survive a production pass.
8. **Resolve the choice.** Pause when the user wants to pick. When they delegate the choice, select the direction that best meets the brief and retain the evidence for the next authorised phase.

## Compare an interaction

Name the choice the variants expose. For a search picker, it might be whether choosing a result replaces the list or opens a detail pane beside it. Keep the query, selected record, permissions, viewport, and surrounding layout constant. Preserve keyboard access and recovery in every option.

When movement or state matters, put the options behind a labelled switch in a local preview with the real surrounding components. Keep the switch out of the measured layout. Let someone replay the same sequence from a known starting state. Verify every option, including switching back after use. On an authorised build, carry only the chosen behaviour into production and repeat the sequence without the switch or fixture dependencies.

## When the work calls for art direction

Start each direction with a specific quality of the subject, brand, or material. Show what that quality changes in the composition and in the treatment of type or imagery. In the same artifact, carry it into a quieter section or more ordinary screen where the strongest asset or display treatment cannot do all the work. A theatre’s season announcement might borrow the scale of a stage poster. On the box-office page, its graphic language can carry through the date treatment and alignment while leaving prices and availability easy to compare.

Compare the flow at a glance, then inspect at actual reading size. Check whether the ordinary material has a clear place in the system and where the expressive treatment should recede. For type-led work with a visible mismatch, check the face and weight actually rendered, its optical size where relevant, and how fallback changes line breaks before tuning spacing. Keep the treatment that earns its place under those conditions. [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) · [Better Typography](https://github.com/jakubkrehel/skills/blob/main/skills/better-typography/SKILL.md)

## Acceptance

- Directions differ in structure or hierarchy, not only in colour accents.
- Real copy and data shaped the layouts where available.
- The user can choose from the report alone if they never open the artifact.
- No production implementation started from an unpicked exploration.

## Hand off

When the user picks a variant, continue with the `build` playbook (or the requested next playbook) using that direction as the brief. Pass on the comparison artifact and the visual decisions that made the user choose it.
