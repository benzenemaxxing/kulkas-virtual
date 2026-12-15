package com.kulkasvirtual.app;

import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.graphics.Color;
import android.view.ViewGroup;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.ServiceWorkerControllerCompat;
import androidx.webkit.ServiceWorkerClientCompat;
import androidx.webkit.WebViewFeature;

/** Simple native shell: all food records are packaged with the APK and stay local. */
public class MainActivity extends Activity {
    private WebView browser;
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html?kv=4-fridge-priority";
    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(247,246,241));
        getWindow().getDecorView().setSystemUiVisibility(android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        // Local assets must also resolve when requested through the Service Worker.
        if (WebViewFeature.isFeatureSupported(WebViewFeature.SERVICE_WORKER_BASIC_USAGE)) {
            ServiceWorkerControllerCompat.getInstance().setServiceWorkerClient(new ServiceWorkerClientCompat() {
                @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) {
                    return loader.shouldInterceptRequest(request.getUrl());
                }
            });
        }
        browser = new WebView(this);
        browser.setLayoutParams(new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        browser.setBackgroundColor(Color.rgb(247,246,241));
        WebSettings cfg = browser.getSettings();
        cfg.setJavaScriptEnabled(true);
        cfg.setDomStorageEnabled(true);
        cfg.setAllowFileAccess(false);
        cfg.setAllowContentAccess(false);
        cfg.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        browser.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return loader.shouldInterceptRequest(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u=req.getUrl();
                if("appassets.androidplatform.net".equals(u.getHost())) return false;
                if("https".equals(u.getScheme())) {
                    startActivity(new Intent(Intent.ACTION_VIEW,u));
                }
                return true;
            }
        });
        setContentView(browser);
        browser.loadUrl(HOME);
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
