# Testing checklist — Mandatory MiniLM

Source tests (`node tests/test_search_and_dates.cjs`, `node tests/test_render_smoke.cjs`, `node tests/test_required_ai.cjs`) must pass. `test_required_ai.cjs` uses a simulated model and does **not** verify real ONNX inference.

On an actual Android build/device, check:
1. Fresh app install: startup blocked by MiniLM download until the quantized ONNX model, tokenizer and WASM backend are loaded and the embedding smoke test succeeds.
2. No internet before first installation: app stays at error/retry; no fridge or text-matching fallback.
3. Tap retry online: model loads, then app opens and search works.
4. Force close and restart: cached assets load when available; if WebView cache was cleared, app requires download again.
5. Search `chicken breast` inside Poultry: MiniLM generates suggestions and user must confirm; try `salmon` in Poultry and check category restriction.
6. Variant matches only for selected food.
7. Storage conditions limited to exact catalog rows; FoodKeeper durations and calculated dates correct.
8. Test on older WebView versions and devices with limited storage. Model initialization can fail without a compatible backend.
9. Prevent a previously cached v0.1 application from bypassing the new mandatory-AI gate (cache/version URLs and update checks).

Do not mark the app deployed or MiniLM verified until checked on actual hardware.
