# iOS and iPadOS experience quality

Read this when building or reviewing how an iOS or iPadOS app feels in use: first run, launch, scrolling, loading and reloading, search, undo, menus, keyboard and pointer input, text, symbols, motion, haptics, localisation, purchases, and data export. Each section gives the rules and the checks that catch the usual defects.

Design is how it looks; experience is how it feels, and it follows from how it works. Good experience goes unnoticed, and it is reached through API choice: the right API, used the right way, at the right time.

API names and availability move between releases. Confirm them against current Apple documentation and the deployment target.

## Standing rules

1. **The user stays in control.** Onboarding can be skipped and replayed, sign-in is deferred, paywalls are opened by choice, transitions can be interrupted. Anything forced is a defect.
2. **Never block on work the user did not ask for.** No launch into a spinner, no synchronous loading at start-up, no waiting on a download to show a screen. The best loading state is none.
3. **Use the system component first.** Quick Look, sheet detents, the share sheet, the system search field, stock haptics, stock loading controls. A custom version needs a specific requirement and must keep every convention people rely on.
4. **Feedback is present and truthful.** Every tap responds, every async task shows state, progress never overstates, and outcome feedback matches the real result.
5. **Measure before optimising.** Concurrency, manual layout, and caching are responses to a measurement.
6. **Every screen survives its worst case:** smallest device, largest text, longest translation, right-to-left, rotation.

## First run

Onboarding has three goals: show just enough, be quick, and leave a good first impression in the app's own voice.

| Pattern | Fits |
| --- | --- |
| Three value points and one button | Most apps. Keep it to three; a fourth dilutes the rest. |
| Straight into the app, with sample content to open at leisure | Feature-rich apps in a familiar category |
| A short hands-on walkthrough of the critical actions | Apps with a new interaction to teach, and only if skippable, quick, and available again later |

- Always provide a way out, and a way back to the onboarding from settings.
- Show it only on a fresh install. Mirror the flag to iCloud key-value storage so a second device can skip it; the store may not have synced by launch, which is one more reason it must be skippable.
- Never open on a loading indicator while onboarding media downloads.
- Defer sign-in. A mandatory account before any value is a wall. Let people in, or let them try part of the app.
- Put required legal text low and quiet.
- Even a simple onboarding screen must scroll, rotate, and hold up at the largest text size.
- Make stressful first-run choices for a novice audience by preselecting sensible defaults.

## Launch

Launch means from tapping the icon to the first interactive frame. Apple's target is about 400 ms. Optimise the cold launch; a resume is not a launch.

- Do the bare minimum before the first frame. Set up critical objects and UI, then return.
- No heavy work in the app or scene delegate initialisers, no synchronous network, no large assets in memory, nothing blocking the main thread.
- Remove unused frameworks, avoid dynamic loading at launch, and replace Objective-C `+load` with lazy initialisation, including in dependencies.
- Flatten the first screen's view hierarchy and reduce what it needs.
- After the first frame, stay interactive: load expensive data off the main thread.
- With multiple scenes, share resources; each window multiplies the cost.
- Measure in a Release build, on the oldest supported device, a common one, and a fast one, with the network off. Use the App Launch template in Instruments, `XCTOSSignpostMetric.applicationLaunch` in a test, and Organizer or MetricKit after release. The system may prewarm the process, so expect variance.
- Keep checking as the app grows. Launch time regresses quietly.

Keep the download small too. Assets that are valuable but not needed to start (tutorial video, later levels) can be on-demand resources. They can be purged, so be ready to fetch again, show progress, and handle no-network, invalid-tag, and out-of-space failures.

## Scrolling and rendering

Smooth scrolling is the part of the experience everyone notices. A hitch is a frame delivered late: the budget is about 16.7 ms at 60 Hz and 8.3 ms at 120 Hz, and UI work competes for the main thread.

- Move network, file, and decoding work off the main thread. Do not add concurrency speculatively; apply it to a measured bottleneck.
- SwiftUI: use lazy stacks or `List` for long content, and keep `body` cheap. A model property that decodes an image or runs a query each time it is read multiplies across hundreds of rows. Pay the cost once.
- UIKit: use prefetching on collection and table views, and cancel prefetches that are no longer needed. Cache computed heights when measurement shows they cost.
- If SwiftUI cannot reach the required smoothness for a demanding list, wrap a collection view for that surface.
- Start with Auto Layout. Move to manual frames only when a profile shows the solver is the cost.
- Never put a book-length string in one text view. Text measurement is expensive.
- Image memory depends on pixel dimensions, not file size or view size: roughly width × height × 4 bytes. A 1718 × 2048 image costs about 13 MB decoded, even in a small view. Downsample to the display size (`preparingThumbnail(of:)` or ImageIO thumbnail creation) and cache the result. Bundle files and network images need this most.
- Blending translucent layers costs more than drawing opaque ones. Do not make a view clear just to inherit a colour.

Check with the Animation Hitches and SwiftUI templates in Instruments, and with Color Blended Layers in the simulator's Debug menu.

## Loading

Loading UI must be informational, proportionate, and truthful.

| Situation | Use |
| --- | --- |
| A few seconds, unmeasurable | Activity indicator; add text unless context makes the task obvious |
| Measurable work, or anything over about ten seconds | Determinate progress. Without it the app looks frozen. |
| Unmeasurable but in known parts | Chunked progress: "2 of 4 loaded", animated between steps |
| User-initiated refresh of content already on screen | Pull to refresh. Never for an initial load. |
| Minor background work | A quiet indicator in a bar, not a blocking one |

- After about five seconds, show a message that the app is still working.
- Skeleton placeholders promise a layout. If the real content differs in count or size, they mislead, and some people try to tap them. Use them only when the placeholder matches the result.
- Write progress for people, with correct plurals and formatted sizes.
- Model work with Foundation `Progress` so it can be aggregated, cancelled, and bound to a progress view.
- Prefer background refresh so people return to content, not a spinner.
- Custom loading experiences belong mostly in games.

## Reloading and empty states

Content that blinks into place reads as unfinished. The ladder: no indicator and a blink is bad; an indicator and a blink is better; an indicator and an animated change is right.

- The animation communicates a change of state. A short fade is usually enough, and it must survive being seen hundreds of times.
- Animate inserts and removals in a visible collection, or nobody can tell where an item went.
- SwiftUI: bind an animation to the collection's value, or mutate inside `withAnimation`. UIKit: apply a diffable data source snapshot with differences animated; building a fresh snapshot each time is fine.
- Do not animate content that is ready before the screen appears, such as cached data. Show it immediately.
- Do not animate a drastic change of structure. It feels slower.

Every empty, no-results, and failed state gets a purposeful view that hints at what will appear and offers an action: `ContentUnavailableView` (including its search variant) or `UIContentUnavailableConfiguration`. In SwiftUI, place it as an overlay on the list so it centres over the scrolling view and stays a single-purpose modifier.

## Search

Follow the platform's conventions for where search lives and how it behaves. This is not the place to be inventive. Placement has changed across releases, so check the current guidance for the target OS.

- Obvious: standard field, icon, and wording. Quick: present the search UI at once, before all data is ready. Reachable: never buried in a menu unless it searches only that menu.
- Keep the clear button.
- Use scopes for known result buckets; more than about three means too much is on offer. For more involved filtering, add a filter control that opens a menu or a sheet.
- Use search tokens to combine facets such as a date and a place.
- On activation, before typing, show likely targets: recents, suggestions, common searches. Done well, people skip typing.
- Show progress when results come from a server, and say so if it runs long.
- The placeholder describes what can be found.
- Check that VoiceOver can reach a search field that is hidden until scroll.

## State restoration

People should return to the task they were in, per window. Restore the task, not every pixel.

- Store just enough to rebuild: usually an identifier, updated as the user moves.
- `@SceneStorage` suits small per-scene values such as a selected tab. Keep it light and never put sensitive data in it.
- `NSUserActivity` on the scene handles richer state and also powers Handoff, Spotlight, and universal links. Declare activity types in the Info.plist. Its `userInfo` accepts only property-list values; a custom type there crashes. Use an identifier, a raw value, or a typed `Codable` payload.
- Route restoration, Handoff, notifications, and deep links through one navigation function.
- Force-quitting deletes preserved state by design. To test, background the app, stop the debugger, and run again.

## Transitions

A custom transition succeeds when it is barely noticed: it does the job of the stock one, takes about as long, and never obstructs. Learn the stock presentation styles first; they cover most needs.

- A partial-height sheet uses the sheet presentation's detents. Do not build a custom transition for it.
- A translucent overlay needs an over-full-screen style so the presenter's views are not removed.
- Interactive, interruptible transitions feel better because a mistaken tap can be reversed mid-flight.
- In UIKit, use only the pieces the effect needs: the transition coordinator for a side animation, an animator for custom motion, a presentation controller for chrome and final frame. The transitioning delegate is not retained; keep a strong reference.
- In SwiftUI, reach for matched geometry and the navigation transition APIs before bridging.

## Micro animation

Small, usually well under a second, and tied to something that happened. Each must earn its place by doing one of four jobs: inform, reinforce an action, direct attention, or please.

- Every button shows press feedback. Review custom buttons for a pressed state.
- Your animation is probably too long. Animation spends attention faster than anything else.
- If everything pops and fades, the app reads as a toy. The interaction must work without the animation.
- Honour Reduce Motion (see [ios-accessibility.md](ios-accessibility.md)).

## Haptics

Haptics confirm that what the user expected did happen. Standard pickers, switches, and sliders already produce them.

| Kind | Meaning |
| --- | --- |
| Impact | A physical metaphor: snapping into place, hitting a boundary. Choose weight by the force implied. |
| Notification | The outcome of a task, once known: success, warning (partly worked), error. |
| Selection | A selection changing as the user moves through values. |

- Use each for its intended meaning; recognisable patterns are the benefit.
- Not on every button. Add one where the action has a meaningful outcome.
- Custom patterns through Core Haptics suit games and very hands-on apps.
- Do not gate haptics on device idiom. Consider an in-app setting to turn them off.
- SwiftUI has declarative sensory feedback on recent releases; UIKit uses the feedback generators, prepared before firing.

## Undo and redo

Assume every user will change their mind or make a mistake. Treat undo as a baseline for any screen with a primary editing task, covering every operation in that task.

- Register with `UndoManager` and the system supplies shake, the three-finger gestures, the keyboard shortcuts, and edit-menu items. Standard text controls already do.
- Each mutating function registers its inverse before mutating. The symmetric pair gives redo for free.
- Name each action so the prompt reads "Undo Add Pizza", not "Undo".
- After an undo, point at what changed: highlight the row, scroll to the text.
- Before applying a stale stack entry, check the target still exists; sync may have changed it.
- Many people do not know the system gestures. Add visible undo and redo controls for high-impact editing, using the standard symbols in a bar.
- Bind their enabled state to `canUndo` and `canRedo`, never to your own model. Never leave a control enabled that does nothing.
- Shake-to-undo needs a first responder. Do not disable the system editing gestures outside games.

```swift
func add(_ item: Item) {
    undoManager?.registerUndo(withTarget: self) { $0.remove(item) }
    undoManager?.setActionName("Add \(item.name)")
    items.append(item)
}
```

## Menus

A context menu acts on the item it was invoked on and can preview a destination. A pull-down button acts on the button's subject or the whole screen.

- Consistency: if one list has context menus, comparable items everywhere have them.
- A menu is a shortcut, never the only path. Every item is reachable another way.
- Not a junk drawer: a few high-value actions, about three groups, at most one level of submenu.
- No title by default. Add one for a multi-selection ("3 messages selected") or inside a submenu.
- Mark destructive items with the destructive role, last.
- Invoked on empty space, offer "New …".
- Prefer a pull-down menu to a new screen when the options are light and concern the current view.
- Menus should be instant. Avoid deferred content where possible.
- Fix a square lift preview on a rounded cell with a targeted preview and a rounded path.
- For a general audience, a one-time tip that touch-and-hold exists is reasonable.

## Hardware keyboard

Excellent keyboard support is strong shortcut coverage plus navigation that respects the focus system.

- Tab moves between groups, arrows move within the focused group, Return or Space selects. Keep these if handling keys yourself, and call `super` for presses you do not handle.
- Holding Command shows the shortcut overlay on iPad. Organise shortcuts into its categories: SwiftUI `.commands` and `.keyboardShortcut`, or UIKit `buildMenu(with:)` with key commands. Prefer the menu builder to per-controller key command arrays.
- In SwiftUI a shortcut with no modifiers argument implies Command. Pass an empty set for a bare key, and use the semantic default and cancel actions where they apply.
- Keep an unavailable shortcut listed but disabled so people learn it exists. Validate titles and availability from app state.
- Implement the standard edit actions (cut, copy, paste, select all, text styles) on custom content and the standard shortcuts and menus work.
- In UIKit lists, let selection follow focus and move "open" logic to the primary action callback, so Return opens the row and arrowing does not navigate.
- Do not override system key behaviour.
- Debug focus with `UIFocusDebugger` in LLDB and the focus debugging launch arguments.

## Pointer

The iPadOS pointer adapts to what it is over. Stock controls carry the right effects; the work is an audit with a pointer attached.

| Effect | For |
| --- | --- |
| Highlight | Small controls with no background of their own |
| Lift | Controls that already have a background |
| Hover | Larger elements where morphing would be jarring |

- Fix regions that are wrong, such as a centred label whose hit area spans the full width.
- Do not add hover effects to list rows and large buttons. Large targets already confirm themselves.
- Check trackpad scrolling, pinch, and two-finger swipe on rows.
- A custom pointer shape can signal function, such as a beam over text or a crosshair on a canvas.
- Collection views that are not lists can support band selection.

## Text

1. Accessibility needs beat design preferences.
2. Text wraps; it does not clip.
3. Hierarchy comes from size, weight, and colour.
4. Platform text features stay on.

- Start most screens in a scroll view. Content that fits at the default size overflows on a small phone at the largest text size.
- Never truncate text that names or confirms an action. Give flexible height, a minimum scale factor as a fallback, or `ViewThatFits` with shorter copy variants.
- Question custom fonts. If the brand needs one, confine it to titles and scale it against a text style.
- Set a content type on every input field, with the matching keyboard, capitalisation, and correction settings. It enables AutoFill, one-time codes, and private email relay.
- When adding items to the text edit menu, keep the system's suggested actions.
- Give long text a readable width on wide windows.

## Symbols

SF Symbols are images that behave like text. They scale with Dynamic Type and Bold Text and align with adjacent type.

- Size them with a font or image scale, not a frame.
- Let context choose the variant. The system prefers fill in some bars and outline in others; set the variant on a container when a group should match.
- Choose the rendering mode on purpose: monochrome, hierarchical, palette, or multicolour. An unsupported mode falls back silently.
- Use variable value for strength and progress.
- Use symbol effects and content transitions for state changes, sparingly.
- Use the standard glyph for a standard action: share, undo, redo, delete, filter.
- Directional symbols must follow layout direction.
- Some symbols may be used only for the Apple feature they depict. Check the symbol's notes in the SF Symbols app, and its OS availability.

## Localisation

Internationalisation is designing for a global audience; translation is its most visible part, not the whole.

- Use natural alignment, never hard-coded left.
- Let text grow. A label's frame can quadruple.
- Never interpolate a raw number with a unit word. Use measurement, number, date, and list formatting.
- Check colour meaning per territory when colour reports a result.
- Slang and idiom rarely survive translation.
- Test with launch arguments for doubled strings, non-localised strings, forced right-to-left, and a specific language or locale (see [apple-verification.md](apple-verification.md)). Preview both layout directions.

## Purchases

The user must feel in control of the whole buying experience.

- Sell, do not just price. Say why the paid tier is worth having, in the app's voice.
- Show free and paid clearly without belittling the free tier. Mark paid features so nobody feels tricked; a setting to hide them is a courtesy.
- A pitch immediately on launch feels bad. Let the app prove its value first. Natural places: next to the paid feature, in settings, after a large update, or after a number of meaningful actions. Prefer a quiet call to action the user chooses to open over an unprompted modal.
- Where a subscription is required to use the app, state the value first and offer a read-only tour.
- Before a trial starts, show the timeline: today, the reminder a few days before the charge, and the charge date.
- No dark patterns: no hidden close button, no dishonest copy.
- Promotional copy tracks entitlement. Offer a free trial only to someone still eligible.
- Keep status, renewal date, and tier visible in the app, and offer the system refund request sheet in-app.

## Data in and out

People should own their data. Export and import build trust and matter most when someone wants to leave.

- Make models `Codable` early, and `Transferable` where they can be shared. List representations from most specific to most general so receivers fall back gracefully. One conformance serves copy and paste, drag and drop, and the share sheet.
- Use the system share sheet. Do not rebuild it.
- Put import and export where people look: settings, and in context while editing.
- Show progress for slow transfers. If an export is prepared on a server, say when and how it arrives.
- Make format choices obvious.
- Prefer the paste button or edit menu to reading the pasteboard programmatically; the latter triggers a permission prompt.
- Balance security-scoped access on received file URLs.
- Sync is not export. Offer both.

## Files and previews

Tapping a file should do something. Quick Look previews nearly any file type and gives zoom, paging, and the zoom transition for free. Default to it for image and document viewing, supply a readable title for each item, and use a dedicated player for video.

## System chrome

Hiding the status bar or home indicator, or deferring edge gestures, must be earned by an immersive context: full-screen media or a game. Elsewhere people rely on them.

In UIKit the root container is asked first. A child's preference is ignored unless the container forwards it with the matching `childFor…` override, and a modal that changes status bar appearance must opt in to capturing it. These are preferences; the system may override them.

## The app's website

The site is often the first contact.

- Match the app's voice; a playful site for a sober app sets a false expectation.
- Publish a factual press kit with plain, unframed screenshots for every platform.
- Host the app site association file and add the associated domains capability; universal links, shared credentials, Handoff with the web, and App Clips depend on it.
- Put Open Graph tags in static HTML. Link previews do not run JavaScript.
- Add a Smart App Banner.
