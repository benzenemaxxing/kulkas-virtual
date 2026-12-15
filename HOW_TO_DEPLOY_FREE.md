# Deploy Kulkas Virtual for free

## Existing GitHub repository (recommended)

The free **GitHub Desktop** application offers the least confusing way to apply an update to files that already exist on GitHub.

1. Download and extract the **full updated Android source ZIP**.
2. Install GitHub Desktop (free) from https://desktop.github.com/. Sign in to the same GitHub account.
3. In GitHub Desktop choose **File → Clone repository**, select `benzenemaxxing/kulkas-virtual`, and choose a folder.
4. Open that local cloned folder (Repository → Show in Explorer). Copy the **contents** of the extracted v0.6 source folder into the clone, replacing files of the same names. Keep all nested folders intact (including `.github`).
5. Return to GitHub Desktop. Review changes; use summary `Update Kulkas Virtual palette, actions, loading screen, and food emoji pets`.
6. Click **Commit to main → Push origin**. GitHub Actions should start building automatically.
7. On GitHub open **Actions → Build Android debug APK**. A green run has an artifact called `KulkasVirtual-debug-apk`, containing `app-debug.apk`.

All of these tools are free for a public repository. The website can be deployed via **Actions → Deploy browser prototype to GitHub Pages** when Pages is enabled in repository settings.

**Caution:** debug APK signing keys may change between GitHub Actions runs. Android may reject an in-place upgrade to an existing APK unless both versions use the same signing key. Uninstalling deletes locally saved inventory. Keep your data safe before trying to uninstall. This prototype currently has no dedicated backup/export function.

## Manual web upload

GitHub's **Add file → Upload files** is suitable for a new repository or new files, but replacing many existing files through the browser can be awkward. If uploads with existing names fail, use GitHub Desktop rather than creating duplicate nested folders.

## Cost

GitHub public repo, GitHub Pages, standard public-repo GitHub Actions runners, Android Studio, pretrained MiniLM and FoodKeeper are free. This workflow does not require Google Play publication or paid AI API access.
