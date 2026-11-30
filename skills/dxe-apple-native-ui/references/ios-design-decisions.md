# iOS and iPadOS design decisions

Read this when choosing or reviewing an app's structure: what it is for, how it navigates, which bar or presentation carries which job, and how feedback, colour, copy, gestures, and playfulness are used. It is decision guidance, not a visual specification.

The appearance and placement of bars, tab bars, search, sheets, and materials change between OS releases, and changed substantially in iOS 26. The jobs described here are durable; the look is not. Check the current Human Interface Guidelines before prescribing placement or styling.

## Start from one sentence

Before any layout, answer three questions, and spend under an hour on them: what problem does the app solve, who is it for, and what is the smallest version?

Write a mission statement of one sentence. Two core ideas is one too many. Where two compete, apply the parent and child test: if B cannot exist without A, A is the mission and B is a supporting feature.

Use the sentence as the benchmark for every later choice:

- A feature that does not help the app do that job is the first candidate to cut. Cut means not now.
- "For everyone" usually means "for beginners in this domain". A narrower audience tells you what to leave out. The same mission needs educational content for beginners, higher density for practitioners, and power features for experts.
- A first version is one major feature, a few supporting ones, and one polish item. Users should be able to state the mission back to you.
- Cut features, never quality. People tolerate a missing feature and delete an app that feels wrong. Accessibility, design, and experience are part of the smallest version; feature count is what delays a release.
- Ship on iPad when its design is intentional, not as a stretched iPhone layout.

When reviewing, be able to say which part of the stated purpose a screen serves. If the product has no stated purpose, that is the first finding.

## Fidelity

A design made with ideal data is a golden path. Before accepting any mock-up or implementation, check it against the largest and smallest Dynamic Type, long and short strings, right-to-left, dark appearance, Increase Contrast, Reduce Transparency, images that crop, and compact and regular widths.

Designing in code is legitimate, particularly in SwiftUI. If the work is done that way, keep a short written record of colours, type styles, and spacing so nobody has to launch the app to learn what a section header looks like. Move to a design file for a screen that takes many steps to reach.

## Voice

Voice is how the app presents itself, and it decides copy, colour intensity, corner shape, typeface, and motion style. Settle it after mission, audience, and scope, by asking how those people should feel and how they would describe the app to someone else.

- Never mix tones on one screen, such as a joke error above formal copy.
- Voice shapes how feedback and animation look. It does not decide whether they exist; a sober app still needs press states and confirmations.
- Never be playful in an error state. The person is already annoyed.

## Navigation

Navigation should go unnoticed. Hold every design to three tests: nobody has to guess, every screen says where the user is, and getting back is always easy.

Derive the model from the content:

| Content | Model | Container |
| --- | --- | --- |
| One central type whose ideas build on each other | Hierarchical | Navigation stack |
| Several distinct experiences that share only the app | Flat | Tab bar in compact width, sidebar or split view in regular |
| An experience that dictates its own progression (games, immersive reading) | Content-driven | Custom, and only when obviously right |
| Most apps | Flat at the top, hierarchical inside each mode | Tabs or sidebar wrapping stacks |

Rules:

- Use the stock navigation containers as designed. They supply push direction and right-to-left mirroring, the interactive back gesture, the back-button history menu, and whatever the system adds next. Custom navigation is exposed each time the platform changes.
- Branch on size class, never on device idiom. An iPad window can be phone-width in Slide Over, Split View, or a resized window. Think "plenty of space" and "limited space".
- On iPad, revisit the structure. Flatten with a sidebar; fewer taps to reach something is the main measure of easier navigation. Let people show and hide the sidebar.
- Keep the selected row highlighted while its destination is shown, and deselect it alongside the pop, including an abandoned interactive swipe. System list containers do this; a hand-built list must.
- A trailing chevron promises a push. Never show one on a row that presents modally.
- Segmented controls filter or swap data in the current context. Toolbars hold actions for the visible view. Neither is navigation.

```swift
@Environment(\.horizontalSizeClass) private var widthClass

var body: some View {
    if widthClass == .compact { CompactTabs() } else { SidebarSplit() }
}
```

## Bars

Each bar has one job.

| Bar | Job | Rules |
| --- | --- | --- |
| Navigation bar | Say where the user is; carry hierarchy | Leading item is Back when deeper than the root. Title names the content, and can be dropped when the content makes location obvious. Trailing items are the critical actions for this view. |
| Tab bar | Switch between modes | Icon and title on every item. Few items; overflow means top-level priorities need rethinking. Tabs are stable: never add, remove, reorder, or disable them. Explain unavailable content inside the tab. Badge sparingly. |
| Sidebar | The same job in regular width | Can hold two levels plus the detail column, and arbitrary rows such as user shortcuts. |
| Toolbar | High-impact actions for the current context | Ask: am I providing actions or navigation? Do not mix text and glyph items. Do not overfill. |
| Search field | Search | Use the system search field, never a plain text field. |
| Status bar | The system's | Leave it alone. Hide it only for immersive media. Never replace it with your own. |

Further rules:

- Do not crowd. With a back button present, add no other leading items. Keep trailing items to a handful, fewer in compact width.
- In regular width, actions can sit at the top; in compact width, the bottom is easier to reach.
- Use a large title only when it adds the right emphasis, not when it competes with the content.
- A custom back image is rarely worth it.
- An input accessory above the keyboard is a standard place for editing actions or a Done button.

## Modality

A modal makes one promise: here is one thing to act on, and here is the way out. A modal that stays up a long time and offers several paths is misuse.

Use one only when both are true: the task is focused, and it is distinct enough from the current context. Then ask whether there is room to do it inline; if so, do not use a modal.

- The trade is focus against context. A modal hides what is underneath, so it must contain everything needed to finish the task.
- Always include an exit control. Full-screen presentations have none by default.
- On iPad, and for simple edits anywhere, prefer inline editing, a persistent pane, or a partial-height sheet that keeps the context visible.
- Alerts are for something the user must know now. Confirmation dialogs confirm a consequential action the user just started. Popovers are small and anchored.
- Modal habits come from designing for iPhone first. Look for them when adapting to larger windows.

## Feedback

All feedback serves confidence. Design for three: what I expected did happen, what I started has finished, and a mistake can be undone.

| Kind | Use | Restraint |
| --- | --- | --- |
| Confirmational | A press state on every control; explicit confirmation for high-consequence actions whose outcome is not otherwise visible | Do not confirm trivial input |
| Informational | Status that is out of the way and blocks nothing: last updated, sync state, connection | No valueless alerts |
| Reversible | Undo, a recently-deleted area, or a grace period before permanent deletion | Tell people undo exists; many do not know the system gestures |
| Tactile | Haptics where an outcome or physical metaphor is reinforced | Not on every control |

Never lose user-entered data. Confirm destructive intent and leave a way back. Most interactions need nothing beyond the control's own response.

## Colour

Use fewer colours than feels natural. Managing few is a sign of being on track.

1. Settle the background first when stuck; it decides how content blocks should look.
2. Settle four text colours by role: heading, subheading, body, and secondary or callout text.
3. Put the brand colour in the tint or accent, and reuse it for the primary button.
4. Name colours by role, not by value. Define custom colours in the asset catalog with light, dark, and high-contrast variants. Do not create per-mode names.
5. Design dark appearance from the start and check contrast on a device. Expect the system to shift background values on elevated surfaces; hard-coded darks lose that separation.

A light, dark, or follow-system switch is cheap. A full in-app theme system is expensive and full of edge cases; raise it early if it is essential.

Never let colour carry meaning alone. Meaning varies by culture and by perception; pair it with a symbol or word.

## Copy

Copy is part of the design.

- Write for the audience you defined. If unknown, be direct, polite, and simple.
- Label actions with a verb, or verb plus noun when context is not obvious: "Delete Message", not "Delete".
- One sentence of explanation, two at most. A long explanation of a consequential option goes unread and the button gets tapped uninformed.
- No jargon, placeholder strings, or raw error output.
- Prefer relative dates ("Today", "Yesterday") where they help. Include the time for near events and drop it across long spans.
- Use system formatters for dates, numbers, currency, measurements, byte counts, and lists. Money is where a formatting error does harm.
- Supply correct plural forms. "1 items left" erodes trust.
- A search placeholder should say what can be found.

## Gestures

- Never make a core action available only through a gesture.
- Leave screen-edge gestures and shake to the system unless building a game.
- If an interaction does not map to an established gesture, take another route.
- A gesture that duplicates a visible control is welcome and often faster. It is not undiscoverable when it is not the only path. A one-time tip that teaches it is a bonus.

## Device

- Design inside the safe area and layout margins. Extend content beyond them only for media and games.
- iPhone is for seeing or doing one thing quickly. iPad is for seeing and doing more, often with a keyboard, pointer, or Pencil.
- Because of multitasking, the compact layout appears on iPad. The reverse rarely happens.
- Move information that can be shown tactfully into a persistent place on larger windows.

## Playfulness

A small amount suits almost any app, and it works because it is rare. A playful touch must pass three tests: nothing is lost if nobody finds it, it never gets in the way, and there is a conventional way to do the same thing.

Physical behaviour is expected even without physical visuals: things pressed should respond, things thrown should carry momentum. Seasonal or novelty touches must be ignorable.

## Feeling at home

Use three themes as a compass, in this order.

1. **Clarity:** legible text at every size, sharp and correctly sized icons, enough negative space, and decoration that stays subtle. Without clarity the other two do not matter.
2. **Deference:** content is the hero. Chrome, shadow, and motion that draw attention to themselves are a failure.
3. **Depth:** layers and transitions show hierarchy and where the user came from.

Breaking a convention is allowed when there is a concrete user reason and the execution is good enough to still feel native. Different for its own sake is not a reason.

## Keep or cut

Keep when it serves the mission, closes a security or privacy risk, or is one of at most one or two real differentiators in a release. Be honest about the last; almost anything can be argued into it.

Cut when the engineer says it is out of scope for this release, when it does not make the app better at its job, or when the design has not come together. Do not ship a design that is not working if it can be avoided; work on something else until it is.

In disagreement, doubt your own position first and raise objections as questions.
