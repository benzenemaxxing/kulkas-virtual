# Kulkas Virtual — Android source (v1.0)

Kulkas Virtual is a local-first fridge/freezer organizer with mandatory category-restricted MiniLM food search, USDA FoodKeeper storage recommendations, independently scrollable shelves, Priority, and recoverable Trash.

**Shimeji dialogue:** The two food-emoji companions below the refrigerator occasionally show small Clippy-style dialogue bubbles. There are 12 distinct lines when the fridge is empty and 10 templates mentioning a saved food. Their speech is decorative, not AI-generated or network-dependent. The emoji above the fridge does not speak.

A first comment appears after approximately 15–25 seconds on the fridge screen. Later comments are spaced approximately 50–80 seconds apart and disappear after 3.9 seconds. Comments pause while a toast or confirmation appears and do not block any input. Shelf changes do not restart the mascot animations.

**MiniLM is mandatory.** The free pretrained English model is downloaded on first use and tested before food search is available. Its embedding search is used only to find an existing FoodKeeper food; dates are retrieved from the catalog, never AI-predicted. The updated web shell reuses the v0.8 model asset cache so a UI update does not intentionally force another model download.

**New in v1.0:** Each new screen has a brief slide-and-fade transition. Forward navigation moves from the right, while returning to the fridge/categories moves from the left. Modern Android WebView uses the View Transitions API for a real outgoing/incoming screen transition; older WebViews use a lightweight CSS entrance animation. The fridge re-render after moving a food does not trigger a screen transition, and the persistent shimejis keep moving. Reduced-motion accessibility preferences disable transitions. No paid libraries or services are needed.

## Free Android build

1. Upload the contents of the update ZIP into the existing repository, preserving paths, or copy and push them using GitHub Desktop.
2. From GitHub Actions open **Build Android debug APK**.
3. On a successful run download the `KulkasVirtual-debug-apk` artifact, extract and install `app-debug.apk`.

On debug builds, signatures can differ across GitHub-hosted builds. Do not uninstall a previous copy without backing up or considering locally saved foods.

Storage dates are FoodKeeper recommendations rather than proof of spoilage or food safety. The Android background reminder system remains unchanged from v0.8.

## v1.0.1
Navigation transitions are horizontal-only and the bottom food emojis use ten custom food dialogue lines. See `UPDATE_NOTES_v1.0.1.md`.

## v1.0.3 — speech timing

The bottom food emojis now speak for the first time after 15–25 seconds on the Fridge screen and roughly every 50–80 seconds following the previous 3.9-second bubble. Their dialogue content, persistent animation, required MiniLM, FoodKeeper, and Android notifications are unchanged. No new permissions or services.
