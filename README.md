# Kulkas Virtual Android prototype — v0.7

The Android app is a Java WebView wrapper around the offline-installed HTML/CSS/JavaScript application. The food catalog ships with the APK. On startup the app **requires** the free English `all-MiniLM-L6-v2` model and its JS runtime for semantic text matching. A successful first-launch download plus real inference are required to open the app; no fuzzy-only fallback exists. FoodKeeper, not MiniLM, provides storage periods.

The UI has category-first search, optional food variants, confirmation of matching records, refrigerator/freezer tracking, independent fridge-shelf scrolling (nine shelves), Priority foods, Trash/restoration, and movable emoji food companions.

### Free APK build via GitHub

1. Upload or push the source tree to a public GitHub repository; include the `.github` folder at the repository root.
2. Go to GitHub → Actions → Build Android debug APK → Run workflow on `main`.
3. Download `KulkasVirtual-debug-apk` from the successful run. Extract the ZIP and install `app-debug.apk` on Android.

The workflow compiles the APK; a successful build does **not** prove that model files will download and run on an Android device. Test on hardware before distribution. MiniLM is not a food-safety classifier; display dates are storage guidance, not a guarantee of edibility.

See `UPDATE_NOTES_v7.md` for this release's changes.
