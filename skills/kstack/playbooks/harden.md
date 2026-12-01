# Playbook: harden

Make the flow trustworthy for real use. For a narrow fix, load the steps that address the failure and its verification.

## Steps

1. Read [`dxe-prototype-to-production`](../../dxe-prototype-to-production/SKILL.md) and harden happy-path gaps: empty, error, auth, validation, focus, metadata.
2. Read [`dxe-design-for-repetition`](../../dxe-design-for-repetition/SKILL.md) and reduce recurring setup or recovery cost without hiding important consequences.
3. Read [`interface-copy`](../internals/interface-copy.md) and repair empty, error, auth, and retry wording.
4. Read [`perceived-performance`](../internals/perceived-performance.md) and make waits honest and interruptible.
5. Read the platform semantics skill that matches the stack:
   - Web: [`dxe-semantic-html-first`](../../dxe-semantic-html-first/SKILL.md)
   - Apple: [`dxe-apple-native-ui`](../../dxe-apple-native-ui/SKILL.md)
   - Android: [`dxe-android-native-ui`](../../dxe-android-native-ui/SKILL.md)
6. Read [`dxe-ai-output-judgement`](../../dxe-ai-output-judgement/SKILL.md) and remove generative shortcuts that undermine trust.
7. Read [`dxe`](../../dxe/SKILL.md) and run `dxe fix` when the user authorised fixes; otherwise run a bounded `dxe` verify pass.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Shared component contracts must change to harden safely | Hand off remaining work to playbook `system` after noting the dependency |
| Motion or loading animation is part of the trust problem | [`dxe-ui-motion-polish`](../../dxe-ui-motion-polish/SKILL.md) |
| Retry, cancel, or resume can affect saved work or repeat a transaction | [`dxe-interaction-contracts`](../../dxe-interaction-contracts/SKILL.md) before changing the recovery UI |
| People miss the recovery action or cannot tell whether it worked | [`dxe-interface-affordances`](../../dxe-interface-affordances/SKILL.md) |

## Mutation

Bounded production-hardening edits in scope. Do not expand into unrelated redesign.
