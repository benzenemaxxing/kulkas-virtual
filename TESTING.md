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


## v0.9 food emoji dialogue

- Open the fridge with no foods. One of 12 short empty-fridge lines should appear after roughly 24–40 seconds; no overlay before that.
- Add a food and remain on the fridge screen. After a later interval, a bottom emoji may mention an actual saved food.
- Only 🍞 and 🍊 speak. 🍓 above the fridge must remain silent.
- Dialogue bubbles dismiss automatically after ~4 seconds, do not block taps, and do not interfere with drag-and-drop.
- Reposition an item and verify food-emoji movement does not restart.
- Navigate to another screen and verify dialogue is not displayed there.
- Verify no additional paid service or online AI generation is used for dialogue.


## v1.0 transition checks

- `node tests/test_v10_transitions.cjs` tests forward/back navigation, older-WebView CSS fallback, reduced-motion preferences, and makes sure ordinary fridge redraws do not transition.
- In an Android browser, open Categories using the + button, choose a category, return to Categories, then Back to fridge. These page changes should slide/fade subtly (about 0.28 s).
- Move a food between shelves; the screen should **not** play a page transition and the persistent mascots should continue moving.
- In Android accessibility settings, enable reduced motion if supported and confirm the page transitions are suppressed.

## v1.0.3
Run `node tests/test_v9_speech.cjs`. Verify randomized first delay is 15–25 seconds and subsequent delay 50–80 seconds after the previous bubble hides. The speech stops when leaving the fridge and is not synchronized to food-shelf redraws.
