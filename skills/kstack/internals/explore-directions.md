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

## Acceptance

- Directions differ in structure or hierarchy, not only in colour accents.
- Real copy and data shaped the layouts where available.
- The user can choose from the report alone if they never open the artifact.
- No production implementation started from an unpicked exploration.

## Hand off

When the user picks a variant, continue with the `build` playbook (or the requested next playbook) using that direction as the brief. Pass on the comparison artifact and the visual decisions that made the user choose it.
