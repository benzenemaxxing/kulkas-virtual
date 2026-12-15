# Kulkas Virtual — Fridge & Priority UX update (v4)

- Removed the stray decorative grey arch above the freezer, keeping the grey cabinet frame.
- Replaced the top title “My little fridge” with “Fridge”; splash and navigation no longer use “My fridge”.
- Bottom dock: Trash, central + (opens all categories), Priority. Removed redundant My Fridge and Categories nav.
- Added X close button on Categories, Add Food, Priority and Trash to return to Fridge; back arrow in Add Food still returns to categories.
- Removed search box on the 14-category screen. Category cards, recent, popular remain.
- Food-name helpers now randomly sample existing FoodKeeper food names on each category visit. Tap “Show different foods” to reshuffle. No fabricated foods.
- Added shelf and order positions to local inventory. On Android touch and desktop drag, rearrange within shelves or drag to a different shelf without changing storage dates. Cross-compartment moves still require storage-context/date confirmation, with no made-up records. A Move shelf dialog supports accessible repositioning.
- Added Trash view. Drag food to Trash or use Trash in the food detail dialog; select Used/Consumed, Spoiled, No Longer Needed or Other. Restore and permanently empty functions save locally.
- Added Priority view grouping inventory by earliest FoodKeeper storage guidance date, with clearer statements that this is guidance, not a guaranteed spoilage/expiry date.
- Retained required MiniLM startup/inference, optional variant handling, category restriction, and exact FoodKeeper lookup.

## Local tests

Run `node tests/test_search_and_dates.cjs`, `node tests/test_required_ai.cjs`, `node tests/test_render_smoke.cjs`, `node tests/test_variant_optional.cjs`, `node tests/test_v4_features.cjs`.

## Deploy

Replace the existing GitHub repository files with this project and commit to main. The GitHub Actions APK build should run automatically. Actual APK build and live on-device MiniLM inference still require testing.
