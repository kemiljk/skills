# Exercise a component in its real states

Choose the deliverable first. A stress test answers what breaks. A state preview lets someone work on one component in several conditions. A design comparison changes the treatment while holding the condition steady.

## Find the states people can reach

Trace the component through its callers, data source, validation, permissions, and feature flags. Include what happens between responses. A filtered list can have no matches, lose its connection with old rows still visible, or receive an earlier query's response last. Those are different from an empty account. Look for constraints an import or another client can bypass.

Start with an ordinary case. Vary one input at a time to isolate a cause, then combine plausible neighbours. For a member list, put an invitation with no photo beside a long address, a single-letter name, and a translated role. Try zero, one, and enough rows to scroll. Check a boundary such as 99 becoming 100 if it changes the layout. Keep impossible combinations separate from product findings.

## Use the real component

Prefer an existing story, native preview, test host, or local fixture. Supply synthetic records at the normal input boundary. Keep the parent width, tokens, fonts, and interaction code. Substituting text in the rendered markup can miss formatting and fallback logic. Keep writes, analytics, and external side effects disconnected.

- **Findings only.** Use existing read-only paths or isolated, in-memory test inputs. Do not add a route or change project files. If a state is inaccessible, identify it and what would expose it.
- **Requested preview.** Use the project's scratch or preview convention. Offer named, keyboard-operable states, an ordinary baseline, and a reset. Keep controls outside the measured area. Make short-lived states selectable without racing a timer. Reset stale data between cases. For direct comparison, show labelled instances at the same width. Keep fixtures out of production imports and navigation.
- **Repair.** Reproduce the failing input through the original caller. Fix the narrowest responsible constraint. Run the same input, the baseline, and neighbouring states again. Preserve a useful regression case in the project's test suite when in scope.

## Verify what the person can do

Inspect the render and try the action the state offers. Can someone distinguish two truncated addresses, reach the row action, recover the attempted edit, and return focus? Record the input, available width, observed consequence, and shortest reproduction for each distinct failure. A fixture can demonstrate a retry button. Confirming that a retry persists exactly once needs a working data path.

Deliver the requested comparison, preview, or findings. Name the states checked and any simulated boundaries. Remove temporary changes you introduced solely for investigation. Keep a requested preview available and explain how to open it.
