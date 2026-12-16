# Kulkas Virtual v1.0 — Screen transitions

- Adds a subtle ~0.28 s slide/fade when opening a different screen (Fridge, Categories, Add food, Priority foods, Trash).
- Navigating back uses the reverse direction; shelf moves do not trigger transitions.
- Uses native View Transitions API where available, with a CSS animation for older Android WebViews.
- Honors reduced-motion preferences. The external persistent shimeji layer continues its animation.
- Android version updated to `versionCode 10`, `versionName 1.0.0`.
- Browser service worker shell cache updated so users receive the new UI files; the AI model asset cache is preserved.
- All other v0.9 features unchanged, including mandatory MiniLM, FoodKeeper, notifications, and food emoji dialogue.

- Restored required Android app icon and PWA icons in the complete project so builds and offline installation find them.
