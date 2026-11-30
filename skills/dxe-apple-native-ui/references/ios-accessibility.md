# iOS and iPadOS accessibility contracts

Read this before building or reviewing any custom control, list row, modal, gesture, animation, or text layout on iOS or iPadOS. It covers what standard controls do not give you. Most of it applies to SwiftUI and UIKit alike; where the APIs differ, both are named.

API names and availability move between releases. Confirm them against current Apple documentation and the project's deployment target before prescribing one.

## Position

An app that an assistive technology cannot operate is, for that person, an app that does not launch. Treat accessibility as whether the feature works, and decide it before the layout is settled.

Standard controls carry labels, traits, actions, scroll announcements, and dismissal for free. Every custom control is a commitment to rebuild them. When reviewing, start with the custom views.

One implementation serves several technologies. Correct labels, traits, and actions for VoiceOver also drive Switch Control, Voice Control, and Full Keyboard Access. There is almost no technology-specific API to learn.

## Label, value, hint

Keep the three channels separate and localised.

| Channel | Answers | Notes |
| --- | --- | --- |
| Label | What is this? | Short. Icon-only controls always need one, including inside `Button`. |
| Value | What is its current state? | Only where one exists. Update it when the model changes; a value set once goes stale. |
| Hint | What happens if I activate it? | Optional. Use when the result is not obvious from the label. |

Do not pack all three into one long label. The system decides which to speak in which context, and skips hint and value in many of them.

`UIImageView` is not an accessibility element by default. A meaningful image needs both the element flag and a label that describes content and state. Hide decorative images.

## Traits are navigation infrastructure

Traits tell the system what an element is, and system rotors, Voice Control, and Switch Control depend on them.

- A tappable image or text needs the button trait and a label. Without them the element is skipped entirely.
- Section titles need the header trait, or the Headings rotor loses them.
- A custom tab bar built without `TabView` needs the tab bar trait on its container.
- In UIKit, assigning `accessibilityTraits = [...]` replaces what was there. Insert or union to add.
- In SwiftUI, a `Text` made tappable keeps its static-text trait. Remove it when adding button or header traits.

## Flatten, then restore function

A row made of several labels and a state icon forces a swipe per fragment and loses which item a fragment belongs to. Collapse it into one element with a composed label that includes state in words.

- UIKit: turn off the element flag on the children and set one label on the cell when data is assigned.
- SwiftUI: `.accessibilityElement(children: .combine)`, or `.ignore` with a hand-written label, value, and traits.

Flattening hides controls. For each control you hid, re-expose its function, usually as a custom action. Flattening also produces a label that is too long to say aloud, so give Voice Control a short name.

```swift
RowView(item)
    .accessibilityElement(children: .combine)
    .accessibilityAddTraits(.isButton)
    .accessibilityAction(named: "Toggle Favorite") { toggleFavorite(item) }
    .accessibilityInputLabels([Text(item.name)])
```

Choose the SwiftUI child behaviour on purpose:

| Behaviour | Use when |
| --- | --- |
| `.combine` | A deep subtree is semantically one thing. Stock controls inside surface as actions; custom ones may not. |
| `.contain` | A group should be traversed together and appear in the Containers rotor, such as a list ahead of a toolbar. |
| `.ignore` | Decoration, or a verbose subtree you replace with your own summary. You then supply label, value, and traits. |

When visual order differs from logical order, set `.accessibilitySortPriority` (SwiftUI) or the container's `accessibilityElements` order (UIKit). When two controls are visually paired but read interleaved with other content, group them (`shouldGroupAccessibilityChildren`, or `.contain`).

## Actions

Custom actions surface in the Actions rotor, in VoiceOver's description, in Switch Control's menu, and in Voice Control at once.

- Swipe actions supplied through the standard list APIs are reported automatically.
- For a custom affordance inside a row, add a named action. Give it an image where the API allows; Switch Control shows it.
- Use the system verbs where they fit: activate, increment and decrement, scroll, escape, magic tap. In SwiftUI these are `.accessibilityAction(_:)` kinds and `.accessibilityAdjustableAction`.
- Reserve magic tap for the single most important action of the screen: send, answer, play or pause. Most screens should not implement it.
- An accessibility hook should call the same function the visible control calls and return a truthful result. Duplicated logic drifts.

## Nothing gesture-only

Any pan, swipe, pinch, drag, tap-outside, or shake needs an equivalent that assistive technology can reach.

| Gesture | Equivalent |
| --- | --- |
| Slide-to-confirm, custom tap handling | Activation override or a real button |
| Swipe-to-dismiss, tap on a dimming view | Escape handling and a visible close control |
| Pinch to zoom | `.accessibilityZoomAction`, with an announcement of the new level |
| Drag and drop | `UIAccessibilityLocationDescriptor` drag sources and drop points with spoken names; list drag APIs supply them already |
| Custom carousel or pager | Scroll action, the page-turn trait, and a page-scrolled announcement such as "Page 2 of 4" |
| Shake to undo | Visible undo and redo |

Audit every gesture recognizer and every `onTapGesture`. A view whose only interaction is a gesture almost certainly needs work.

Avoid the three-finger double-tap; Zoom owns it. If the app must use it, register the conflict with `UIAccessibility.registerGestureConflictWithZoom()`.

## Never trap the user

- Every custom modal, sheet, alert, and overlay needs an exit that VoiceOver can find: a visible dismiss control and escape handling (two-finger scrub).
- A view that only looks modal must say it is (`accessibilityViewIsModal`, or SwiftUI's modal trait), or the content underneath stays reachable.
- In SwiftUI, drive presentation from the proper binding so system dismissal works. Needing to hand-roll escape is usually a sign the presentation is fighting the framework.
- Consider swapping a custom bottom sheet or custom navigation for the standard presentation while VoiceOver is running.

## Announce change, move focus sparingly

| Change | Signal |
| --- | --- |
| A new view takes over most of the screen, including a custom tab switch | Screen-changed |
| An element appeared, hid, or moved in place | Layout-changed |
| Status changed with no focus change, such as "Signing up" | Announcement |
| A custom scroll or page turn completed | Page-scrolled, with the position |

In SwiftUI use `AccessibilityNotification` and `@AccessibilityFocusState`. Never pass a SwiftUI view as the argument to a UIKit accessibility notification; it is not a valid element and can crash.

Pass a focus target only when nearly everyone would go there next. On presenting a screen, check where focus lands: the back button is often the first element and rarely the most useful.

Pause and resume Switch Control scanning around an animation where scanning makes no sense, and always balance the pair.

## Density and efficiency

Count steps. If a VoiceOver or Switch Control user needs five actions where others need one swipe, treat it as a defect.

- **Rotors:** correct traits make system rotors work. Add a custom rotor when the screen has a natural category to jump between: sections of a long document, favourited items, images. Returning no result at either end is correct. A rotor that does nothing usually points at something that is not an accessibility element.
- **Custom content:** put secondary detail behind `accessibilityCustomContent` so the user asks for it. Keep the label short. Mark an item high-importance only if it must be heard every time; one such item lengthens every announcement. Hide visible children that duplicate the custom content.
- **Focus-triggered actions:** a low-cost reveal can run when the element gains focus, saving an activation per item. Do it only when the action neither deletes nor navigates, and would help on every occurrence.
- **Text context:** tell VoiceOver what kind of text it is reading (source code, console, messaging, narrative, spreadsheet, file path, word processing) so punctuation and structure are spoken correctly. Mark a substring when only part qualifies, and reset the context when a reused control changes content.
- **Speech attributes:** tag foreign-language phrases with a speech language; use spell-out, punctuation, and IPA attributes where pronunciation matters.
- **Focus shape:** a clearly non-rectangular element can supply `accessibilityPath` in screen coordinates. Compute it on demand; position changes as the view scrolls.

## Design for slow, error-prone input

Switch Control depends on timing, so mis-activation is common.

- Confirm destructive actions, and do not place a destructive control next to a safe one.
- Relax timeouts such as one-time code entry while Switch Control runs.
- Offer a show or hide toggle for sensitive values; a mounted device is visible to bystanders.
- For irregular layouts, set the Switch Control navigation style so a section is chosen first and then its items in order.

Voice Control names come from the label. Supply input labels for synonyms ("Settings", "Gear") and for a shorter spoken name. Do not rely on users falling back to numbers or the grid.

## Dynamic Type

Three standing rules: all text responds, the layout adapts, and informative text never truncates.

- Think in text styles, not point sizes. Prefer the system font; it scales and matches symbols for free.
- SwiftUI: a fixed `.font(.system(size:))` ignores Dynamic Type and is a review defect. Use text styles, `.fontWeight` on a style, or `Font.custom(_:size:relativeTo:)`.
- UIKit needs all three: `preferredFont(forTextStyle:)`, `adjustsFontForContentSizeCategory = true`, and `numberOfLines = 0`. Setting only the font gives the right size at creation and never updates, which is the most common Dynamic Type bug.
- Custom fonts scale through `UIFontMetrics`. Scale non-text metrics with it too: borders, corner radii, control sizes, icon sizes. In SwiftUI use `@ScaledMetric`.
- A size change mid-session must appear immediately. Values computed once at init go stale; recompute on the trait or environment change.
- Flip horizontal stacks to vertical at accessibility sizes (`dynamicTypeSize.isAccessibilitySize`, `ViewThatFits`, or a stack that changes axis).
- Put any screen that could overflow in a scroll view. Screens you never expected to scroll, such as About, will.
- Images that carry meaning should scale at accessibility sizes: vector assets with preserved vector data, `adjustsImageSizeForAccessibilityContentSizeCategory`, and minimum-size constraints in place of fixed ones.
- Cap sizes rarely and generously, by category and not by points: `.dynamicTypeSize(...)` or `minimumContentSizeCategory` / `maximumContentSizeCategory`. Capped text must stay the exception.

Body text ranges from roughly 14 pt to 53 pt across the settings. Test the smallest and largest; the middle follows.

## Preferences: read once and react live

Every setting needs an initial read and a change handler. A one-time check at load is half the job; nobody should relaunch to see a setting apply. SwiftUI environment values update live. In UIKit observe the matching notification.

| Preference | What a custom view owes |
| --- | --- |
| Reduce Motion | Skip the animation and already be in its end state. Build the end state first, then set the start state and animate only if motion is allowed. |
| Reduce Transparency | Replace blur and thin materials with an opaque or thicker surface, then re-check text contrast. A custom `UIVisualEffectView` does not adapt on its own. |
| Increase Contrast | Raise contrast on custom colours; supply high-contrast variants in the asset catalog. |
| Differentiate Without Color | Never let colour carry meaning alone; add an icon or text. Better to show the cue always. |
| Bold Text | Styled text thickens by itself. Thicken custom strokes and borders to match. |
| Button Shapes | Give custom button-like views a visible shape. |
| Smart Invert | Opt media out with `accessibilityIgnoresInvertColors`; check custom drawing. |
| Animated images | Show the first frame when `AccessibilitySettings.animatedImagesEnabled` is false. |
| Switch Control running | Drop entrance animation that gets in the way of scanning. |
| Assistive Access | Test in the reduced screen area; consider a simplified mode. |

Keep SwiftUI view identity stable when adapting. Fold the preference into values, such as a ternary inside `.opacity` or a `nil` animation. A conditional-modifier helper or two copies of the view breaks identity and degrades transitions to a cross-fade.

```swift
@Environment(\.accessibilityReduceMotion) private var reduceMotion

card
    .opacity(isVisible || reduceMotion ? 1 : 0)
    .animation(reduceMotion ? nil : .easeOut, value: isVisible)
```

## Colour and contrast

- Prefer semantic system colours. A brand colour is fine if it passes.
- WCAG AA is 4.5:1 for body text; aim for 7:1 on custom foreground and background pairs, more so for captions and footnotes.
- Colour meaning varies by culture as well as by perception. Pair it with a symbol or word.

## Custom drawing and long-form reading

- A `Canvas` or other custom-drawn view has no accessibility of its own. Use `.accessibilityRepresentation` to present an equivalent view: a standard control for a custom control, or one element per data point for a chart.
- `AXNameFromColor` gives a readable colour name for swatches and palettes.
- A custom reading view built on TextKit or Core Text needs `UIAccessibilityReadingContent`: a line model from top to bottom, the content and frame for each line, and the whole page in the same order. Return the frame of the single line, never the whole text view.

## Verification

Use the technologies. An inspector with zero findings is not evidence that a task can be completed.

- **Screen Curtain task run:** with VoiceOver on, triple-tap with three fingers to turn the display off. From a cold launch, complete a real multi-step task. Any step you cannot do is a feature some users do not know exists.
- **Voice Control as an inspector:** the names overlay shows which elements have labels; the numbers overlay shows order and grouping. Whatever it can activate, Switch Control can too.
- **Accessibility Inspector:** auto-navigate in VoiceOver order to find skipped elements; run the audit; use the settings pane to toggle preferences and the Dynamic Type slider; use the contrast calculator. Prefer a device. Treat audit results for SwiftUI as provisional and cross-check them.
- **Xcode:** the SwiftUI accessibility inspector in the inspector pane, environment overrides on a running app, and previews at the smallest and largest type sizes.
- **Fast toggles:** configure the Accessibility Shortcut (triple-press) and the Text Size control in Control Center so testing costs seconds.
- **Critical paths first:** run sign-up, purchase, and the primary task through each technology before secondary screens.
- **Other apps:** inspect how Apple's apps handle the same case at the largest size before inventing a layout.

A clean audit is a floor. Ask people who use these technologies how the app works for them.
