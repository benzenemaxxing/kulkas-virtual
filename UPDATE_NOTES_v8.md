# Kulkas Virtual v0.8 — Persistent food emojis and Android reminders

This update retains **mandatory pretrained MiniLM**, FoodKeeper-based storage lookup, optional food variants, strict category filtering, the nine scrollable shelves, and existing inventory/Trash. All code and services used are free.

## Changes

1. **Persistent food-emoji mascots.** The three animated food emojis are created once as a fixed, pointer-transparent overlay outside the `#app` redraw region. Dragging a food item or moving shelves no longer restarts their animation. They have a high drawing order so hops are not clipped by the fridge panels. They remain above/below, not on, the fridge. Reduced-motion settings still disable animation.
2. **Same-width backgrounds.** `#app` no longer shrink-wraps the fridge screen. Fridge and Categories use the same responsive maximum page width, avoiding the mismatched card widths in the screenshots.
3. **Native Android daily reminders.** A local `WorkManager` job checks the saved inventory approximately every 12 hours; a per-calendar-day guard permits **at most one combined Android notification per day**. Items whose *earliest recommended date* is today or within three days appear in the summary. This does not require a cloud service, account, or payment.
4. **Automatic recoverable Trash.** When an item's *earliest recommended storage date* is earlier than the current calendar date, Android queues the item for automatic archiving and the app moves it into **Trash** on the next open/resume. It is recoverable. Restoring an automatically archived item pauses future auto-archiving of that item until it is deliberately removed. The Android notification describes the archiving.
5. **Permission handling.** Android 13+ requests `POST_NOTIFICATIONS`. If the user declines, the local archiving still happens, but notifications will not appear. Users can enable them later in Android Settings.
6. **Updated version and offline shell cache.** `versionCode=8`, `versionName=0.8.0-reminders` and new asset cache identifiers.

## Important interpretation and limitations

- USDA FoodKeeper provides recommended storage periods, **not verified spoilage, expiration, or food safety**. The app only removes items from the active digital fridge and places them in recoverable Trash. It does not mean food must be physically discarded; check food conditions and packaging guidance.
- Android WorkManager is battery-aware and may delay the background check. The app limits notification counts to one per local calendar day, but **cannot guarantee one notification will arrive at an exact time every day**. If Android notifications are denied, none will appear.
- The website/standalone HTML version has no native Android background worker. It archives past-date foods on app startup/return while the webpage is open, but cannot send native Android background notifications.
- The model still needs its initial download and a successful 384-dimensional embedding inference before free-text search is enabled. The live model was not downloaded in this environment; source tests simulate it.
- No APK was compiled or tested on a physical Android device in this environment. Use the included free GitHub Actions workflow to build and test the update.

## Updating an existing installation

Commit the contents of `KulkasVirtual_v8_GitHub_Update.zip` over your existing GitHub repository files, preserving directory structure. In Actions, run **Build Android debug APK** and download the artifact. Do not uninstall your previous build without planning to retain inventory; uninstalling may erase WebView local storage. Debug signing keys can differ between builds.
