# v0.8 verification

Local checks were run against `app/src/main/assets` and the Android source:

```
node tests/test_search_and_dates.cjs
node tests/test_required_ai.cjs
node tests/test_variant_optional.cjs
node tests/test_v4_features.cjs
node tests/test_v6_ui.cjs
node tests/test_v7_features.cjs
node tests/test_v8_features.cjs
node tests/test_render_smoke.cjs
python3 test_v8_browser.py
```

The tests cover catalog integrity, required MiniLM gate (simulated inference), variant selection, food storage dates, shelf movement, Trash, status views, no duplicate auto-archive on repeat checks, restoration not immediately re-archiving, persistent emoji DOM nodes, continuity of animation time across a redraw, uniform Fridge/Categories width, and nine scrollable shelves.

**Device testing still required:** Build APK; allow Android notification permission; add one item due within 3 days and one with best-before date yesterday; reopen app; verify one daily combined notification, auto-archived item in Trash with Restore, and no repeat notifications during the same local day. Background notification work may be delayed by Android's battery policies. Verify data persistence across an APK update without uninstalling.

The Java/Android WorkManager code was source-reviewed but not compiled locally; there is no Android SDK available in this container. Actual native notifications and model downloads are not yet verified on a phone.
