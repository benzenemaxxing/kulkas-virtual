package com.kulkasvirtual.app;

import android.Manifest;
import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.graphics.Color;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.ServiceWorkerControllerCompat;
import androidx.webkit.ServiceWorkerClientCompat;
import androidx.webkit.WebViewFeature;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import java.util.concurrent.TimeUnit;

/** Local-first Android shell; Android reminders do not require an account, payment, or server. */
public class MainActivity extends Activity {
    private WebView browser;
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html?kv=12-icon-update";
    private static final int NOTIFICATION_PERMISSION = 602;

    /** The loaded app is an APK-bundled page; only local inventory/reminder methods are exposed. */
    public static final class LocalReminderBridge {
        private final android.content.Context context;
        LocalReminderBridge(android.content.Context context) { this.context = context.getApplicationContext(); }
        @JavascriptInterface public void saveInventory(String json) { ReminderEngine.saveInventory(context, json); }
        @JavascriptInterface public String processNow() { return ReminderEngine.process(context); }
        @JavascriptInterface public void acknowledge(String events) { ReminderEngine.acknowledge(context, events); }
    }

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(232,238,242));
        getWindow().getDecorView().setSystemUiVisibility(android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        ReminderEngine.createChannel(this);
        PeriodicWorkRequest daily = new PeriodicWorkRequest.Builder(ReminderWorker.class, 12, TimeUnit.HOURS).build();
        // Checks can run more than once in a day but the notification is suppressed after the first daily alert.
        WorkManager.getInstance(getApplicationContext()).enqueueUniquePeriodicWork(
            "kulkas-food-daily-check", ExistingPeriodicWorkPolicy.KEEP, daily);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        if (WebViewFeature.isFeatureSupported(WebViewFeature.SERVICE_WORKER_BASIC_USAGE)) {
            ServiceWorkerControllerCompat.getInstance().setServiceWorkerClient(new ServiceWorkerClientCompat() {
                @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) {
                    return loader.shouldInterceptRequest(request.getUrl());
                }
            });
        }
        browser = new WebView(this);
        browser.setLayoutParams(new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        browser.setBackgroundColor(Color.rgb(232,238,242));
        WebSettings cfg = browser.getSettings();
        cfg.setJavaScriptEnabled(true);
        cfg.setDomStorageEnabled(true);
        cfg.setAllowFileAccess(false);
        cfg.setAllowContentAccess(false);
        cfg.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        browser.addJavascriptInterface(new LocalReminderBridge(this), "KVAndroid");
        browser.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return loader.shouldInterceptRequest(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u=req.getUrl();
                if("appassets.androidplatform.net".equals(u.getHost())) return false;
                if("https".equals(u.getScheme())) startActivity(new Intent(Intent.ACTION_VIEW,u));
                return true;
            }
        });
        setContentView(browser);
        browser.loadUrl(HOME);
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIFICATION_PERMISSION);
        }
    }

    @Override public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == NOTIFICATION_PERMISSION && results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED)
            if (browser != null) browser.evaluateJavascript("window.kvReconcileNative && window.kvReconcileNative()", null);
    }
    @Override protected void onResume() {
        super.onResume();
        if (browser != null) browser.evaluateJavascript("window.kvReconcileNative && window.kvReconcileNative()", null);
    }
    @Override public void onBackPressed() {
        if(browser!=null) browser.evaluateJavascript("window.kvAndroidBack ? window.kvAndroidBack() : false", value -> {
            if("false".equals(value)) MainActivity.super.onBackPressed();
        });
        else super.onBackPressed();
    }
    @Override protected void onDestroy() {
        if(browser!=null){browser.destroy();browser=null;}
        super.onDestroy();
    }
}
