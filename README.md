# Kulkas Virtual — Android source (v0.8)

Kulkas Virtual is a local-first fridge/freezer organizer with category-restricted MiniLM food search, USDA FoodKeeper storage recommendations, customizable shelves, Priority, and recoverable Trash.

**MiniLM is mandatory.** The app downloads its free English pretrained model on first use and verifies inference before unlocking search. The model identifies catalog foods; it does not predict storage duration. FoodKeeper's reference periods are used to calculate guidance dates.

**New in v0.8:** persistent food-emoji animations that do not reset after changing shelves; consistent page widths; Android background reminders once per calendar day at most; automatic movement of past-guidance-date items to recoverable Trash.

### Free Android build

1. Upload this project's contents (not the ZIP) to the root of your public GitHub repository.
2. Open **Actions → Build Android debug APK → Run workflow**.
3. Download the artifact from the successful build, extract it, and install `app-debug.apk` on Android.
4. Allow Android notification permission if prompted. On Android 13+, you may enable it later in **Android Settings → Apps → Kulkas Virtual → Notifications**.

No paid domain, server, Play Store, or AI API is required. Android notification scheduling uses WorkManager, which is subject to phone battery restrictions. The browser version cannot send the same background Android notifications.

**Storage dates are guidance, not evidence of spoilage.** Foods past the earliest recommended date are moved only from the app's active inventory into recoverable Trash. See `UPDATE_NOTES_v8.md` for full details.
