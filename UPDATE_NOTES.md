# Kulkas Virtual UX update (December 2026)

Changes based on the original Figma drawing and feedback:

- Food variant is OPTIONAL. Selecting a catalog food unlocks the storage-location and context fields even when variant is blank. If those inputs identify exactly one FoodKeeper row, the recommendation loads automatically. If multiple variants remain, the app explicitly asks the user to select a listed variant. It NEVER silently picks an arbitrary record.
- Food name examples are actual catalog names within the selected category. Variant suggestion chips list variants of the confirmed food. MiniLM is still required to start the app and to rank free-text search entries, with no non-AI fallback.
- Refrigerator layout now uses a more physical, taller cabinet with visible shelves and a distinct freezer on top; the category screen is unchanged.
- Added small spring animations and support for reduced-motion settings.
- FoodKeeper durations stay source-derived. Prior user inventory remains in local storage.
- Fixed GitHub Actions Android SDK setup action from v3 to v4.
- Version strings/cache names bumped to v3 to help load updated assets.

## Update existing GitHub repository

Upload the contents of the updated ZIP to your repository root, replacing files of the same name and keeping folders intact. GitHub's web upload UI may not overwrite existing files conveniently; GitHub Desktop is a free alternative for syncing this folder and committing the changes. Another option is edit/change individual files directly in the GitHub web UI. Commit directly to main; the build workflow runs automatically.

## Test

Run `node tests/test_search_and_dates.cjs`, `node tests/test_required_ai.cjs`, `node tests/test_render_smoke.cjs`, and `node tests/test_variant_optional.cjs`.

Note: actual on-device MiniLM model download/inference and Android APK build require an Android-capable environment. Model initialization is mandatory; no text-search fallback was added.
