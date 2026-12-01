# Playbook: harden

Make a prototype trustworthy for real use.

## Steps

1. Read `../dxe-prototype-to-production/SKILL.md` and harden happy-path gaps: empty, error, auth, validation, focus, metadata.
2. Read `../dxe-design-for-repetition/SKILL.md` and reduce recurring setup or recovery cost without hiding important consequences.
3. Read `../internals/interface-copy.md` and repair empty, error, auth, and retry wording.
4. Read `../internals/perceived-performance.md` and make waits honest and interruptible.
5. Read the platform semantics skill that matches the stack:
   - Web: `../dxe-semantic-html-first/SKILL.md`
   - Apple: `../dxe-apple-native-ui/SKILL.md`
   - Android: `../dxe-android-native-ui/SKILL.md`
6. Read `../dxe-ai-output-judgement/SKILL.md` and remove generative shortcuts that undermine trust.
7. Read `../dxe/SKILL.md` and run `dxe fix` when the user authorised fixes; otherwise run a bounded `dxe` verify pass.

## Optional triggers

| Trigger | Read |
| --- | --- |
| Shared component contracts must change to harden safely | Hand off remaining work to playbook `system` after noting the dependency |
| Motion or loading animation is part of the trust problem | `../dxe-ui-motion-polish/SKILL.md` |

## Mutation

Bounded production-hardening edits in scope. Do not expand into unrelated redesign.
