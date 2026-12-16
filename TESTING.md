# Kulkas Virtual v0.7 testing

From the repository root, using Node.js 18+:

```bash
node tests/test_search_and_dates.cjs
node tests/test_required_ai.cjs
node tests/test_variant_optional.cjs
node tests/test_v4_features.cjs
node tests/test_v6_ui.cjs
node tests/test_v7_features.cjs
node tests/test_render_smoke.cjs
```

Smoke-tested visually in headless Chromium with simulated AI readiness at phone and tablet sizes. The 390×844 viewport had a 240px-high internal shelf viewport containing nine 110px shelves, allowing scrolling without document scrolling. On 360×640 the shelf viewport was 181px. A loading-preview screenshot at 48% showed the intended centered no-card design. Actual model inference, HTTPS download/cache operation, shelf dragging on a physical Android phone, APK signing, and full accessibility checks are NOT verified in this environment.
