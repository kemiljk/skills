# Playbook: harden

Make the flow trustworthy for real use. For a narrow fix, load the steps that address the failure and its verification.

## Steps

1. Read [`dxe-prototype-to-production`](../../dxe-prototype-to-production/SKILL.md) and find the happy-path gaps: empty, error, auth, validation, focus, metadata.
2. Read [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) and state the rule that must hold through recovery. When a retry could repeat a write or side effect, reproduce the ambiguous result in a test environment. Let the first write commit, withhold its acknowledgement, then retry through the normal UI. Reload from the authoritative store. For a booking, check that one booking exists, the confirmation identifies that booking, and any in-scope side effect occurred once.
3. Read [`dxe-interface-copy`](../../dxe-interface-copy/SKILL.md) and repair empty, error, auth, and retry wording.
4. When people wait on loads, saves, or retries in scope, read [`dxe-perceived-performance`](../../dxe-perceived-performance/SKILL.md) and make those waits honest, interruptible, and recoverable.
5. Read the platform semantics skill that matches the stack:
   - Web: [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md)
   - Apple: [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md)
   - Android: [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md)
6. Read [`dxe`](../../dxe/SKILL.md) and run `dxe fix` when the user authorised fixes; otherwise run a bounded `dxe` verify pass. Repeat the original failure sequence after the fix. Report the observed recovery and identify any boundary you could only simulate.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Real data, state combinations, or missing fields break a flow | [Exercise the component](../internals/component-states.md) through its caller, then repeat the failing input |
| A moving target or clipped recovery action prevents completion | [Check layout stability](../internals/layout-stability.md) through recovery |
| Shared component contracts must change to harden safely | Hand off remaining work to playbook `system` after noting the dependency |
| People repeat setup or recovery often enough for the cost to add up | [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) |
| People miss the recovery action or cannot tell whether it worked | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |
| People get stranded between roles, channels, or systems | [Trace the journey](../internals/journey.md) through the failed handoff and back to the task |
| Motion or loading animation is part of the trust problem | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| Generated code took shortcuts that undermine trust | [`dxe-ai-output-judgement`](../../dxe-ai-output-judgement/SKILL.md) |

## Mutation

Bounded production-hardening edits in scope. Do not expand into unrelated redesign.
