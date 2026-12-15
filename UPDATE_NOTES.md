# Kulkas Virtual — v0.6 UI update

- Priority foods is the prominent left action above the fridge; Trash is the prominent right action, both visibly styled.
- One modest central + is the only bottom control and opens the unchanged category chooser.
- Splash uses the app name **Kulkas Virtual**. No more "My little fridge" or standalone "Fridge." splash text.
- Startup now tells the user only "Kulkas Virtual is loading..."; model download and verification remain mandatory behind the scenes. Failure offers a plain-language retry.
- Applied palette #E8EEF2, #D6C9C9, #C7D3DD, #77B6EA, #37393A.
- Back to fridge is a textual navigation action on secondary screens.
- Status dots have an explicit date-based legend; they are not indicators of food safety.
- Three small animated food emoji companions (strawberry, bread, orange) move occasionally in dedicated strips above/below the cabinet. They cannot overlap the fridge or buttons.
- Trash remains a drop target (now the top-right action); Priority and Trash features remain functional.
- Food-name random helpers, optional variants, strict category filtering, FoodKeeper lookup, shelf drag-and-drop, and MiniLM-required startup are preserved.
- The service worker's cached shell asset versions now match index.html, avoiding the earlier version mismatch.

Run `node tests/test_v6_ui.cjs`, `node tests/test_search_and_dates.cjs`, `node tests/test_variant_optional.cjs`, `node tests/test_required_ai.cjs`, and `node tests/test_render_smoke.cjs`.
