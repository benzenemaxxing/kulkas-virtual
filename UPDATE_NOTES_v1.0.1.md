# Kulkas Virtual v1.0.1 — dialogue and navigation patch

## Dialogue
- The 14 older food-aware mascot lines are replaced with **exactly 10 lines supplied by the project owner**, including their punctuation and kaomoji.
- Twelve empty-fridge lines keep their original concepts but add a similar playful tone and kaomoji.
- Only the bread and orange mascots speak; speech timing, cache and food selection are unchanged.

## Transition performance
- Removed the native View Transitions API screenshot/morph path; it can stutter on the first screen navigation, especially when old and new pages have different dimensions.
- Each new page now slides and fades in **horizontally only** by 14 pixels, over 175 ms, with no scaling or vertical translation.
- The app doesn't animate same-page inventory updates or reset mascot animation after moving food.
- Reduced-motion preferences still suppress page transitions.
- Web asset cache keys updated to v11 so an updated Android APK doesn't display old transitions.

## Verification status
- Static syntax, unit checks and browser simulation are available locally.
- Real Android WebView performance still requires checking on a physical device. Initial AI loading can independently be costly; this patch specifically removes transition snapshot overhead.
