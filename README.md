# Kulkas Virtual — MiniLM-required Android prototype (v0.2)

The **English `all-MiniLM-L6-v2` model is required** for the app to open. The earlier optional-AI toggle and the automatic fuzzy-search fallback are removed. This project includes source and build instructions, **not a precompiled APK**.

## First-launch behavior

1. Load the 851 bundled USDA FoodKeeper refrigerator/freezer records.
2. Display a blocking "Setting up MiniLM" screen. Fetch the pinned Transformers.js 3.8.1 runtime, the `Xenova/all-MiniLM-L6-v2` tokenizer/configuration, quantized ONNX weights and WASM execution components. On a compatible runtime, cache downloaded model resources in browser storage. The Service Worker additionally caches compatible downloaded resources for repeat visits.
3. Run an **actual two-text inference** and verify the output contains a finite 384-element embedding.
4. Only after that check succeeds, enable the fridge, category browser and food-name/variant search. MiniLM is used for all ranked food-name and variant suggestions.

If any step fails or the device has no connectivity on its first installation, the app **does not open in text-matching mode**. It shows an error and a **Retry MiniLM setup** button. Users cannot dismiss this gate. A successful initial download can often be reused from cache; WebView/OS cache eviction or app-data deletion can require another download. Avoid promising guaranteed offline operation. A modern Android WebView is required; some devices may not support the Transformers.js WASM backend.

**Important: the MiniLM runtime download and inference have NOT been tested on an actual Android device here.** The offline build environment cannot access Hugging Face/jsDelivr or run Android SDK builds. The code was syntax-checked and startup-gate behavior verified with a mocked AI runtime. A successful Android build and model download must still be tested before deployment.

## Main interface

- Distinct freezer section and refrigerator shelves.
- `+` opens 14 food categories and recent categories.
- Two searches: required Food Name and optional Food Variant. Food searches are English-only and constrained to the chosen FoodKeeper category; variants are limited to the selected food.
- Shows up to three MiniLM-ranked candidates; user must confirm a match before adding food.
- Storage Location, Storage Context and relevant Start Date fields are dropdown/date inputs.
- Retrieves recorded `Min_Days` / `Max_Days` only after a matching FoodKeeper entry and storage-condition combination is chosen.
- Stores items on device, shows name and estimated earliest guidance date, allows moving items with a new start date. No nutrition panel or grocery list.
- Similarity cutoffs are **prototype heuristics** and do not establish real-world no-match accuracy.

## APK build in Android Studio

1. Install Android Studio, SDK Platform 35 and JDK 17.
2. Open the folder containing `settings.gradle` and wait for Gradle sync.
3. **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. Find `app/build/outputs/apk/debug/app-debug.apk` and install on an Android device.
5. With a network connection, launch the app. Do not proceed to testing food search until the MiniLM setup screen completes automatically. Test first launch, subsequent launches and failure/retry with the network disconnected.

Alternatively upload this source tree to GitHub and run `.github/workflows/build-apk.yml` to build a debug APK. This still does not deploy to Google Play; public distribution requires signing and store review.

## Web demo

The standalone HTML file opens directly in a modern browser and downloads MiniLM on first launch. It is not a fake preview and **will remain locked if the runtime/model cannot load**. The `app/src/main/assets` folder can be hosted on HTTPS or localhost; the Service Worker helps cache model downloads. On `file://` the Service Worker cannot run, so caching depends on the browser's own network cache.

## Accuracy and storage limitations

The selected final model is **pretrained English MiniLM Lite, without the trained logistic reranker**; the latter underperformed in the project's Experiment 2. FoodKeeper duration ranges are data retrieval, not model predictions. Calculated endpoints are not actual spoilage observations, manufacturer expiration dates or guarantees of food safety. Users must confirm a correct food and storage context.

No authentication or remote inventory storage is implemented. Downloaded model assets come from Hugging Face and jsDelivr; user food inputs are processed locally once the model is available.
