# Kulkas Virtual — Free deployment guide

This package places the Android project at the repository ROOT. Do not upload the containing folder or the ZIP itself as an application. Extract and upload the **contents**.

## Free Android APK build (public GitHub repository)
1. Create a **public** repository named `kulkas-virtual` on github.com (GitHub Free).
2. Extract this ZIP; upload the extracted *contents* to the root of the repository (not inside an extra `KulkasVirtual...` folder). Upload via **Add file > Upload files** or Git push.
3. Confirm these files are at the repository root: `settings.gradle`, `build.gradle`, `app/build.gradle`, and `app/src/main/assets/index.html`.
4. Confirm `.github/workflows/build-apk.yml` is present. If uploading hidden directories via browser failed, use **Add file > Create new file**, name it `.github/workflows/build-apk.yml`, and paste the content in the distributed `build-apk.yml` file (also in this package).
5. Go to **Actions > Build Android debug APK > Run workflow**. After a successful run, open the run and download the artifact `KulkasVirtual-debug-apk` under **Artifacts**; extract to get `app-debug.apk`.
6. Install the debug APK on an Android device after reviewing the install permission warning. This is a debug build, not a Play Store release.

## Free public browser deployment (same repository)
1. Verify `.github/workflows/deploy-browser.yml` exists. If not, create it as above from the included file.
2. Go to **Settings > Pages > Build and deployment > Source**, choose **GitHub Actions**.
3. Go to **Actions > Deploy browser prototype to GitHub Pages > Run workflow**.
4. The site will be at `https://YOUR-USERNAME.github.io/kulkas-virtual/` when published.

## Important limitations
- Model: the app **requires** pretrained `Xenova/all-MiniLM-L6-v2` to download and pass inference before loading; there is no fuzzy-search fallback. The model and runtime are fetched online on initial launch; these downloads require internet and device storage, but do not require a paid API.
- This source has not been compiled in Android or tested with actual MiniLM inference on an Android device in this environment. A successful GitHub build is not proof the model will run on your phone.
- GitHub Pages serves a public website; no private data server or login is included. Data is stored locally on each device/browser. Public repository code is visible to others.
- Public GitHub-hosted standard runners and GitHub Pages for public repositories are free under currently published plans, subject to providers' policies and availability. Do not enable paid runners or paid add-ons.
