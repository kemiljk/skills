# iOS and iPadOS system integration

Read this when an iOS or iPadOS app adopts, or should adopt, a system capability: windows and scenes, drag and drop, appearance, power state, notifications, permissions, web content, widgets, App Intents, Spotlight, quick actions, extensions, deep links, Handoff, sync, App Clips, printing, sharing, Live Photos, Maps, on-device intelligence, or Apple Pencil.

System frameworks are what make an app belong on the platform. Adopting one is a product decision: judge each on whether it fits the app, and prefer doing a few well.

API names, limits, and availability move between releases. Confirm them against current Apple documentation and the deployment target before prescribing one.

## Contracts that apply to every integration

1. **Prefer the system surface.** The system picker, share sheet, browser view, scanner, sharing controller, and biometric prompt bring familiarity and trust, often run out of process, and may need no permission at all.
2. **Every entry point can arrive in any app state.** A notification tap, quick action, Spotlight result, widget tap, URL, or Handoff can cold-launch the app, find it signed out, or find the data gone. Handle cold launch separately from already-running, check state, validate the payload, and fail gracefully.
3. **Complete the system's contract on every path.** Call the completion handler, complete or cancel the extension request, stop the scanner, dismiss the controller. A skipped contract shows up as a hang or a silent failure.
4. **Observe; do not read once.** Appearance, power state, thermal state, account status, and permissions change while the app is on screen.
5. **Pass identifiers, not object graphs,** between scenes, activities, intents, and extensions. Keep models in a shared package and data in an App Group so every target can reach them.
6. **Scarce slots need prioritisation and predictable copy.** Quick actions, App Shortcuts, the single share extension, and widget reloads are all limited. Pick the highest-value task and name it so the outcome is known before it is chosen.
7. **Discoverability is the app's job.** Tell people about widgets, extensions, and shortcuts with a tip and short steps.
8. **Callbacks often arrive off the main thread.** Capture interface values first and return to the main actor before touching UI.

## Windows and scenes (iPadOS)

Support multiple windows on iPad unless the app is truly single-purpose. Think in Mac terms when making architecture choices.

Review questions:

- Does the app resize correctly in every multitasking arrangement?
- Is data and state correct in every open window at once?
- Can people drag between windows, and open an item in a new window from its context menu?
- Are there tasks that deserve their own window?

Rules:

- Never branch on device idiom. Adapt to the space given.
- State that should differ per window (selection, the item in view) must not live in a shared singleton.
- Reflect a change in every window. Decide what happens when the item on screen is deleted from another window: offer to restore it, or close that view.
- In SwiftUI, start with `WindowGroup`; use a single `Window` for a unique one. Open a window with `openWindow` and a `Hashable`, `Codable` identifier. Hide "Open in New Window" when `supportsMultipleWindows` is false.
- In UIKit, declare multiple-scene support, give each scene its own delegate and state restoration activity, and request a new scene session with a user activity that names the content.

## Drag and drop

Wherever dragging would be the obvious way to do something, it should work. Three interactions: move, copy, reorder. It works on iPhone and across apps.

- Any control that holds user-editable data should accept drops and usually offer drags.
- Sources are reliable and informative; destinations are obvious, give feedback, and are lenient.
- Offer several representations so the destination can pick the best.
- SwiftUI: `Transferable` with `.draggable` and `.dropDestination`; a drop delegate when the destination should animate on enter and exit.
- UIKit: drag and drop interactions on views, and the drag and drop delegates on lists. Return the proposal (copy or move) that matches what will really happen; it drives the badge.
- Highlight a drop target on enter and reset it on both exit and drop. Forgetting the drop path leaves it stuck.
- Shape the drag preview to the content's corners.
- Support adding items to a drag in progress, and spring loading on custom views that navigate.
- After a drop, show what moved and offer undo.
- Give VoiceOver named drag and drop points (see [ios-accessibility.md](ios-accessibility.md)).

## Appearance

- Use semantic colours and asset catalog colours with light, dark, and high-contrast values. Custom views are where dark appearance breaks.
- To force a scheme in SwiftUI, use `preferredColorScheme`. Injecting `colorScheme` into the environment changes only that subtree.
- Read increased contrast as well as the scheme.
- The system flips the interface style while backgrounding to snapshot both appearances. Do not treat a style change as a user action.
- The system lightens backgrounds on elevated surfaces in dark appearance. Hard-coded darks lose the separation.
- Supply dark variants of bright illustrations.
- Keep text legible over materials with vibrancy or hierarchical foreground styles, and replace materials under Reduce Transparency.

## Power and thermal state

Low Power Mode and thermal pressure are signals to do less. Audit the app's own costs and reduce them while either is active: expensive animation, blur and vibrancy, background networking and aggressive refresh, non-critical location updates, non-critical sync.

Read `ProcessInfo`'s low-power flag and thermal state, and observe their change notifications. Do not poll on appear. Wrap both in one observable object for use from SwiftUI and UIKit. The mode turns itself off as the battery charges, so the state changes mid-session.

## Notifications

Notifications are for timely information the person cares about. Promotions and re-engagement tricks are why people turn them off.

- Do not prompt at first launch. Explain the benefit first, in context: "Allow notifications so …".
- Set an interruption level on each: passive for at-leisure content, active as the default, time-sensitive for something that needs action now, critical only for health and safety.
- Request the option that adds a link from system Settings to the app's own notification settings, and implement the callback that opens that screen.
- Implement foreground presentation, or nothing shows while the app is running.
- Route a tap from the payload's custom data, on a live scene, and always call the completion handler, including on every early exit.
- Background pushes that carry data are a separate kind and usually need no permission.
- Test with a `.apns` payload dragged onto the simulator, or `simctl push`.

## Permissions and privacy

Treat all data as data to protect. Four pillars: take only what is needed, process on device where possible, make use transparent and controllable, and use the APIs that prevent leaks.

- Ask in context, with the benefit stated. Checking status at launch is not prompting at launch.
- Permission is revocable. Check authorisation before every read or write, and design the denied and revoked states with their own copy.
- Prefer APIs that need no permission: the out-of-process photo picker, the one-time location button, the paste button.
- Write specific purpose strings. A missing one crashes.
- Store secrets in the keychain.
- To gate sensitive content, cover it, authenticate with Local Authentication, then reveal. Offer a button that starts Face ID; do not scan on appear. Cover the content again when the scene backgrounds so it is not exposed in the app switcher.
- If the app tracks anything, explain exactly what in the app and offer a switch.
- Audit every third-party SDK before adding it, analytics above all.
- Let people export and delete their data.

## Web content

Show a web page with `SFSafariViewController`: people recognise it, the app cannot observe it, and AutoFill and cookies work. Use `ASWebAuthenticationSession` for sign-in flows. Use `WKWebView` only when the app must interact with the page's content.

- Do not build a custom browser.
- Present the Safari view modally. It brings its own navigation bar, so pushing it doubles the bar.
- Never hide it or keep it in the background to observe browsing; that breaks App Review rules.
- For a URL field: URL content type and keyboard, no capitalisation or correction, submit on Return, and validate before opening.

## Widgets

Widgets show glanceable, timely information that can be acted on.

- Start small: what quick, useful information can be surfaced, should it be interactive, and which sizes make sense. Not every widget needs every size.
- Handle the non-happy states in order: signed out, empty, then layout by family. Supply honest placeholder data for the gallery.
- Reloads draw on a system budget and are not guaranteed. Ask for the fewest updates that keep the widget useful, choose the timeline policy to match, and reload only the kind that changed. Reflexive reload-all burns the budget.
- Interactivity is limited to buttons and toggles backed by App Intents. Unsupported views do not render.
- Share data through an App Group enabled on both targets.
- Improve Smart Stack placement by donating the intent behind the widget and setting relevance on entries or intents.
- Tell people the app has widgets and how to add them.

## App Intents and Shortcuts

Use App Intents for app-specific actions. They surface in Shortcuts, Spotlight, Siri, widgets, controls, and the Action button, available as soon as the app is installed.

- A good candidate is self-contained, achievable without opening the app, and simple. Favour single-responsibility intents; they are reused everywhere.
- Build core actions once as intents and run the same code path from the app, widgets, and Siri. `Button(intent:)` works in the app as well as in a widget.
- App Shortcuts are capped per app. Order matters: it is mirrored in Spotlight and the Shortcuts app.
- When composing result types, always include the base intent result, or `perform()` may never run. Provide both the default and the parameterised initialiser.
- Ask for a missing parameter with the parameter's needs-value error.
- Register dependencies in every target that runs the intent, including the widget bundle.
- Show a Siri tip view or a link to the app's shortcuts where it helps. Mark widget-only intents as not discoverable.

## Spotlight

Indexing lets people find content without opening the app. In most cases use both routes.

| Route | Indexes | Feeds |
| --- | --- | --- |
| Core Spotlight | Anything, at any time, on device | Search results |
| `NSUserActivity` | What the user has viewed | Search, Siri Suggestions, Handoff, and public indexing |

- Link the two with the related unique identifier so the system ranks the content higher.
- Always set a display name on the attribute set; without it the item may not appear.
- Supply thumbnails, including a dark variant.
- Keep the index in step: update on edit, delete on removal.
- Handle the tapped result through the same routing as other entry points.

## Quick actions

Home Screen quick actions are shortcuts to high-value tasks. There are four slots at most, shared between static and dynamic. Mix both: core flows that are always relevant, and items from what the user did recently.

- Copy must be predictable: "Find Nearest Store", not "Find". Add a subtitle only when it carries essential context.
- Static actions exist from install, so one may fire while signed out. Check state and route accordingly.
- On cold launch the item arrives in the scene's connection options; hold it until the scene is active. When already running it arrives in a separate callback. Share one handler.
- Refresh dynamic items as data changes.

## Share and action extensions

A share extension sends content to the app or its service; an action extension transforms content and returns it. Most apps ship one share extension that brings outside content in.

- One share extension per app. Spend it on the most valuable workflow and do not repurpose it later.
- Replace the catch-all activation rule with specific keys or a predicate before shipping. The catch-all is a development aid and a rejection risk.
- Extensions are constrained processes: no shared application object, tight and undocumented memory, some frameworks unavailable. Downsample large assets before working with them, and test with the largest photo in the library.
- Complete or cancel the request on every path so the extension never hangs.
- Prefer a plain view controller hosting your own UI to the compose-sheet template.
- Show progress if items are processed before the UI appears.

## Deep links

- Use universal links for anything shared outside the app. They work on the web, fall back to the site when the app is absent, and need associated domains.
- Use a custom URL scheme for in-app links and automation, and document it if it is public.
- Treat every incoming URL as hostile. Validate structure and each parameter with `URLComponents`. Never expose a destructive operation through a URL.
- If two apps register the same scheme, which opens is undefined.
- Write one handler that reports whether it handled the URL, so file URLs and other uses can fall through.
- Test with `simctl openurl`.

## Handoff

Support Handoff when a task can continue on another device. It is built on `NSUserActivity`, so the work also serves restoration and Spotlight.

- Keep the payload small: identifiers and the minimum to resume. Version it so older and newer app versions cope with each other.
- Platforms need not support the same activities.
- When it does not work, check the basics first: same team, same Apple account, Bluetooth and Wi-Fi on.

## Sync with CloudKit

CloudKit is the native choice for syncing a person's own data across their Apple devices, and for sharing it with others.

- On releases that support it, use `CKSyncEngine` over hand-built operations, change tokens, and subscriptions. It works with custom zones in the private or shared database, not the default zone or the public database.
- Sync is scheduled by the system. Do not design an interface that promises it is instant. Offer a manual "sync now" where that helps.
- Queue deletions explicitly; they are never inferred. Persist the engine's state on every update, or the next launch re-fetches everything.
- Create the custom zone yourself. Use the model's stable identifier as the record name. Use encrypted values for personal fields that are not queried.
- The server is the source of truth.
- Check account status and observe account changes. On sign-out or switch, clear local sync state. When iCloud is not set up, show a hint toward Settings; the app cannot fix it.
- Deploy the schema to production before release, or every operation fails for real users.
- Operations default to a low quality of service. Raise it for work the user is waiting on.
- Use the system sharing controller for collaboration unless it does not fit.
- Sync is not a backup. Still offer export.

## App Clips

An App Clip is a small slice of the app that completes one self-contained task without installation.

- Design the end of the flow to offer the full app, after the task is done, with the App Store overlay.
- Migrate sign-in and data from clip to app so nobody starts again.
- Clip storage is not durable; the system removes unused clips.
- Read the invocation URL from the user activity and use parameters to vary one clip target.
- Keep it small: system frameworks and symbols over dependencies and icon packs, assets in catalogs, a compilation condition to exclude code the clip must not include. Check the thinning size report.
- Test invocation with the scheme's App Clip URL variable and Local Experiences in Developer settings.

## Printing and AirDrop

- If anything is worth printing, support AirPrint through the print interaction controller. Choose ready-made items or a formatter or renderer, not both. Declare support for the Print command so Command-P works. Anchor the presentation so one code path works on iPad and iPhone.
- AirDrop comes with the share sheet; do not exclude it. To let people send the app's own objects between devices, export a custom type identifier, make the model `Transferable`, declare the document type, and decode the incoming file with security-scoped access.
- Anchor any activity or print presentation to its source item so it works in every size class.

## Media

- Use the system photo picker. It needs no library permission.
- A Live Photo shown as a still is a defect. Display it in a Live Photo view, overlay the badge yourself, and play a brief hint when it comes into view.
- When uploading a Live Photo, send both the photo and its paired video.
- Allow network access and show progress when an asset may live in iCloud.

## Maps

- Look for uses of a map beyond navigation, and keep them familiar.
- Mute the map's emphasis when it supports other content.
- Check the built-in points of interest before adding your own annotations, and prefer system markers for known categories.
- Use the built-in controls for compass, scale, user location, and pitch.
- Show Look Around only when a scene exists.
- Never cover the Maps attribution or legal link.

## On-device intelligence

Do not force machine learning into an app; look for a use that is compelling for that app. Prefer on-device processing for privacy, speed, and offline use.

- Start with VisionKit's ready-made interfaces: Live Text and subject interaction on images, the data scanner for live text and codes, and the document scanner for paper. Prefer the document scanner when a live feed is not required. Drop to Vision for anything deeper.
- Be specific about languages and data types; accuracy and speed improve.
- Check support and availability before presenting a scanner, stop scanning before dismissing, and dismiss the document scanner yourself.
- Set the image analysis interaction types; the default does nothing.
- Vision bounding boxes are normalised with a lower-left origin. Convert with the framework's helper, against the size of the view that displays the image.
- Speech recognition may use a server. Ask consent with a plain purpose string, and say why recognition stopped when it fails.
- Translate machine identifiers (sound labels, language codes) into readable, localised text before showing them.

## Apple Pencil

PencilKit is the default for drawing, markup, signatures, and handwriting.

- The interface must respond the instant the Pencil touches.
- The tool picker's visibility follows the first responder. It floats in regular width and docks in compact, where it lacks undo and redo; supply those in a bar.
- Adjust content when the picker's frame covers it.
- Choose the drawing policy on purpose, so a finger either draws or scrolls.
- Honour the user's double-tap preference; if the app cannot, only switch modes non-destructively.
- Offer a left-handed option for controls that overlay the canvas.
- Restoring a saved drawing takes time. Show loading until rendering finishes.
- Do not draw from a stroke path's raw points; use interpolated points.
- Opt out of dark-appearance ink adaptation only when colour fidelity matters.
