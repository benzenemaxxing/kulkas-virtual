# Kulkas Virtual v1.0.3 — shimeji timing

- First speech after **15–25 seconds** of being on the Fridge screen (previously 24–40 seconds).
- Later speech after **50–80 seconds**, counted after the preceding speech bubble closes (previously 90–145 seconds).
- Speech bubbles remain visible approximately **3.9 seconds**.
- Existing ten food-dialogue templates and twelve empty-fridge templates remain unchanged.
- Shimeji movement, MiniLM, FoodKeeper, notifications, and rest of UI remain unchanged.
- Uses app versionName **1.0.3** and versionCode **13**.
- The PWA shell cache was updated to pick up JavaScript changes; the cached MiniLM model is retained.

**Update procedure:** Extract the GitHub update ZIP, merge its `app/` and `tests/` folders into your local repository, commit and push to `main`, and use the existing GitHub Actions workflow to build the debug APK. Do not uninstall the existing app without backing up local inventory.
