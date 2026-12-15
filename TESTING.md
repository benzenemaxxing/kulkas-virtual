# Testing Kulkas Virtual v0.4

## Local validations performed

- JavaScript syntax and all Node.js tests pass.
- Browser test using a **simulated AI runtime** passed: navigate + to 14 categories, refresh random suggestions, return with X, move a food by dialog and by desktop drag to another shelf without altering its storage date, open Priority, send to Trash and restore.
- The actual MiniLM model download/inference was not performed in these tests, and this environment has no Android SDK to compile/verify an APK.

## On-phone checks after GitHub APK build

1. Ensure the required MiniLM model downloads, initializes and completes its inference test. Verify offline/failure blocks the app, not switches to text matching.
2. Tap +: all 14 categories appear, no search bar, category cards still work.
3. Open the same category several times: see different FoodKeeper food-name helper suggestions; variant suggestions stay within the selected food. Confirm an actual match via MiniLM.
4. Add a food where FoodKeeper has an unambiguous refrigerator record. Confirm the date range uses the catalog's stored Min_Days and Max_Days.
5. Hold and drag food to different refrigerator shelves. Verify new shelf position survives restart; guidance date remains unchanged.
6. Try moving food to freezer: verify the app asks for matching storage context and relevant date, or blocks if no source record exists.
7. Open Priority: confirm items are ordered by earliest guidance date and grouped correctly.
8. Tap food → Trash, choose reason. Open Trash and restore. Try drag-to-trash with a touch gesture.
9. Verify X buttons return to Fridge. Bottom + returns to Categories; there is no My Fridge/Categories nav tab.
10. Check data preservation before installing another debug APK; different GitHub debug signatures may require uninstall and erase local data.

## v0.6
Run `node tests/test_v6_ui.cjs` to verify the layout and messaging. `node tests/test_required_ai.cjs` tests the locked startup with a simulated inference runtime (not a live Android model download).
