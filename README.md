# Kulkas Virtual v0.6 — MiniLM-required Android prototype

This repository contains the Android source and web assets, not a compiled APK. **MiniLM is required** at startup: the application downloads the `Xenova/all-MiniLM-L6-v2` model and its runtime components, runs a real 384-dimensional inference check and only then opens. There is no automatic fuzzy-search fallback. Model download/inference on Android must be tested on the target phone.

## What changed in v0.6

- Opening screen title: **Fridge**; the unwanted decorative arch above the freezer has been removed while retaining the surrounding gray frame.
- Bottom controls: **Trash**, centered **+** (opens category selection), and **Priority**. No separate My Fridge or Categories navigation tabs. Each secondary screen has an X to return to Fridge.
- All **14 FoodKeeper categories** are shown without a category search field. Food-name suggestion chips are randomized from names that actually occur in the selected category, with a refresh control. The selected food's real variants are shown as suggestions; the variant field is optional when the catalog supports unambiguous guidance.
- Shelf positions are stored with food inventory. Drag a tile to another shelf in the same compartment without modifying its date. Dragging between fridge and freezer asks for a valid FoodKeeper storage context/start date, because recommendations may change. The **Move shelf** dialog is an alternative to dragging.
- Priority tab lists food ordered by *earliest recommended FoodKeeper storage date*, grouped into past, within 3 days, 4–7 days, and later. These dates are **not measured spoilage or guaranteed expiration dates**.
- Trash tab allows removal by reason (consumed, spoiled, unwanted, other), restoration, and emptying permanently. Users may also drag a tile onto the Trash icon in the dock. Inventory and Trash are stored locally.
- No nutrition table, grocery list, or external AI API keys.

## Free APK build with GitHub Actions

Push the repository to the `main` branch. Open **Actions → Build Android debug APK → Run workflow** (the push may also trigger it automatically). On success, download the `KulkasVirtual-debug-apk` artifact and extract `app-debug.apk`. This is a debug test build, not a published app.

### Important warning about existing installations

GitHub Actions free hosted machines typically generate new Android **debug signing keys** for each build. Even with a higher version code, a new APK might not install *over* an earlier APK signed with a different key. Android may require uninstalling the previous debug APK, which erases the app's locally saved inventory/trash. Do not uninstall if your saved inventory matters until you have a reliable backup. Consistent signed upgrades require configuring the same signing key for subsequent builds; use a private secret for a production signing key, never commit a production private key to a public repository.

## Local checks

From the project root (Node.js):

```bash
node tests/test_search_and_dates.cjs
node tests/test_required_ai.cjs
node tests/test_render_smoke.cjs
node tests/test_variant_optional.cjs
node tests/test_v4_features.cjs
```

The test suite includes a **simulated** MiniLM runtime for startup behaviors; it does not replace real on-device inference validation. A separate browser smoke test covers category browsing, random helper refresh, shelf positioning, Priority, Trash, and Restore. The app intentionally does not guess FoodKeeper durations.

## v0.6 UI changes
See `UPDATE_NOTES.md`. The source still requires a real MiniLM inference test before the app unlocks.
