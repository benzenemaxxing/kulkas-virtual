# Kulkas Virtual — Launcher Logo Update (v1.0.2)

This update integrates the **user-supplied K-pixel logo** as the Android app launcher icon, adds an Android 13+ themed icon layer, and changes the startup image and browser/PWA icons. It does not change food data, matching, storage calculations, or notifications.

## Update your GitHub repository (free)

1. Extract `KulkasVirtual_v1.0.2_Logo_GitHub_Update.zip`.
2. Copy **the contents** into your local `kulkas-virtual` repository, preserving the `app/src/main/...` folders. Allow file replacement.
3. In GitHub Desktop, **Commit to main**, then **Push origin**.
4. In GitHub, open **Actions → Build Android debug APK**, and check the latest build; download its APK artifact.
5. Install the updated APK on your phone. Avoid uninstalling the old app unless you have backed up your locally stored foods.

## Launcher icon behavior

- Android 8+ uses an adaptive launcher icon with the provided pixel-K silhouette on an Alice Blue background.
- Android 13+ can tint the icon using the phone theme **when the launcher supports themed icons and the setting is enabled**.
- Older Android versions use traditional PNG launcher icons.
- The application loading screen and web/PWA icons also show the new logo.
- If the old icon remains visible, refresh the launcher or restart the phone; launcher icons can be cached.

**Verification:** XML/PNG asset validation completed. APK compilation and themed-icon display on a physical Samsung phone have not been verified in this environment.
