# Kulkas Virtual v0.7 — Loading and Fridge UX Improvements

This update preserves the English pretrained MiniLM `all-MiniLM-L6-v2` requirement, the category-restricted semantic search, the existing USDA FoodKeeper catalog, optional variants, date calculations, inventory data, Priority, and Trash. No paid runtime or API is added.

## Changes

1. Startup has no narrow/tall app-card background. It shows the app icon, Kulkas Virtual, a plain loading message, and a **determinate percentage bar** that updates only from completed setup stages and reported download bytes. The percentage is a progress estimate, because the model loader does not provide one authoritative total for all components. No endless animated progress bar; 100% is reserved for successful model initialization and test inference.
2. Saved-food count and priority summary appear in a single balanced two-column card, aligned with Priority foods and Trash below.
3. Colored storage-date indicator legend is centered. Green indicates the earliest guidance date is more than three days away, yellow means zero to three days, red means the earliest guidance date has passed.
4. The freezer is fixed; the refrigerator interior has **nine shelves in an independently scrolling area**. Scrolling shelves does not scroll the whole Fridge screen. Touch dragging near the scrolling area edges can advance the shelf list. Existing shelf positions are retained, and the Move shelf selector now includes all nine shelves.
5. The three existing food-emoji pets use brief, more visible **linear** walks and jumps in the dedicated strips outside the refrigerator cabinet. Reduced-motion preferences remain supported.
6. The old paragraph under the refrigerator was removed. The `(i)` button displays practical usage instructions instead of technical information about AI architecture. The dialog's Back to fridge button returns to the main screen.
7. Android versionCode set to 7, app versionName `0.7.0-scrollable-fridge`; asset cache/query revision bumped so WebView and PWA receive current files.

## Important validation limitations

The HTML/JavaScript, data mapping, and source tests pass. A headless Chromium test with a **simulated MiniLM-ready state** verified that the phone-sized view does not scroll the document, that nine fridge shelves scroll within their own container, and that the help dialog works. Actual model downloads/inference and the new APK still need a physical-device test; this environment cannot compile an Android APK.

## Deployment

Copy the update ZIP contents into the *root* of the existing `kulkas-virtual` repository, preserving nested folders and overwriting matching files. Commit and push to `main`, then run GitHub Actions → Build Android debug APK. After building, use its Artifacts section to download the APK.

Debug APKs rebuilt on separate runners might use different signing keys. Do not uninstall a prior version until you have considered the locally saved food inventory, which may be lost on uninstall.
