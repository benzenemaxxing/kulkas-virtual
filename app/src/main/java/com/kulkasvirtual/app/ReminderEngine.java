package com.kulkasvirtual.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

/** Native, local-only reminder store. No account, cloud server or paid service. */
public final class ReminderEngine {
    private static final String PREF = "kv_native_reminders_v8";
    private static final String KEY_ITEMS = "items";
    private static final String KEY_PENDING = "pending_archives";
    private static final String KEY_LAST_DAY = "last_reminder_day";
    private static final String CHANNEL = "kulkas_food_reminders";
    private static final Object LOCK = new Object();
    private ReminderEngine() {}

    private static SharedPreferences prefs(Context c) {
        return c.getApplicationContext().getSharedPreferences(PREF, Context.MODE_PRIVATE);
    }
    private static JSONArray readArray(String json) {
        try { return new JSONArray(json); } catch (Exception e) { return new JSONArray(); }
    }
    private static String iso(Calendar date) {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(date.getTime());
    }
    private static boolean isIsoDate(String s) {
        return s != null && s.matches("\\d{4}-\\d{2}-\\d{2}");
    }
    static void createChannel(Context c) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Food storage reminders", NotificationManager.IMPORTANCE_DEFAULT));
    }

    /** Called whenever the JS inventory changes. A future background Worker reads this snapshot. */
    public static void saveInventory(Context c, String json) {
        if (json == null || json.length() > 1024 * 1024) return;
        synchronized (LOCK) {
            try {
                JSONObject state = new JSONObject(json);
                JSONArray inventory = state.optJSONArray("inventory");
                if (inventory == null || inventory.length() > 3000) return;
                prefs(c).edit().putString(KEY_ITEMS, inventory.toString()).apply();
            } catch (Exception ignored) { }
        }
    }

    /** Check due foods, add recoverable auto-archive events and send at most one notification per calendar day. */
    public static String process(Context c) {
        synchronized (LOCK) {
            SharedPreferences store = prefs(c);
            JSONArray stored = readArray(store.getString(KEY_ITEMS, "[]"));
            JSONArray pending = readArray(store.getString(KEY_PENDING, "[]"));
            JSONArray remaining = new JSONArray();
            Set<String> pendingKeys = new HashSet<>();
            for (int i = 0; i < pending.length(); i++) {
                JSONObject event = pending.optJSONObject(i);
                if (event != null) pendingKeys.add(event.optString("uid") + "|" + event.optString("bestBefore"));
            }
            Calendar now = Calendar.getInstance();
            String today = iso(now);
            Set<String> soonDates = new HashSet<>();
            for (int d = 0; d <= 3; d++) {
                Calendar upcoming = (Calendar) now.clone();
                upcoming.add(Calendar.DATE, d);
                soonDates.add(iso(upcoming));
            }
            int dueSoon = 0;
            for (int i = 0; i < stored.length(); i++) {
                JSONObject item = stored.optJSONObject(i);
                if (item == null) continue;
                String uid = item.optString("uid", "");
                String date = item.optString("bestBefore", "");
                if (!uid.isEmpty() && isIsoDate(date) && date.compareTo(today) < 0 && !item.optBoolean("autoArchivePaused", false)) {
                    String key = uid + "|" + date;
                    if (!pendingKeys.contains(key)) {
                        JSONObject event = new JSONObject();
                        try { event.put("uid", uid); event.put("bestBefore", date); event.put("name", item.optString("name", "Food")); event.put("alerted", false); } catch (Exception ignored) {}
                        pending.put(event);
                        pendingKeys.add(key);
                    }
                } else {
                    remaining.put(item);
                    if (soonDates.contains(date)) dueSoon++;
                }
            }
            // This is an archive request, not a claim that the food is spoiled.
            store.edit().putString(KEY_ITEMS, remaining.toString()).putString(KEY_PENDING, pending.toString()).apply();
            int unalertedArchives = 0;
            for (int i = 0; i < pending.length(); i++) {
                JSONObject event = pending.optJSONObject(i);
                if (event != null && !event.optBoolean("alerted", false)) unalertedArchives++;
            }
            if (unalertedArchives + dueSoon > 0 && !today.equals(store.getString(KEY_LAST_DAY, ""))) {
                if (postReminder(c, unalertedArchives, dueSoon)) {
                    // Never notify again for an already-reported archived item.
                    for (int i = 0; i < pending.length(); i++) {
                        JSONObject event = pending.optJSONObject(i);
                        if (event != null) try { event.put("alerted", true); } catch (Exception ignored) {}
                    }
                    store.edit().putString(KEY_LAST_DAY, today).putString(KEY_PENDING, pending.toString()).apply();
                }
            }
            return pending.toString();
        }
    }

    public static void acknowledge(Context c, String json) {
        if (json == null || json.length() > 1024 * 1024) return;
        synchronized (LOCK) {
            JSONArray done = readArray(json);
            Set<String> ack = new HashSet<>();
            for (int i = 0; i < done.length(); i++) {
                JSONObject item = done.optJSONObject(i);
                if (item != null) ack.add(item.optString("uid") + "|" + item.optString("bestBefore"));
            }
            JSONArray before = readArray(prefs(c).getString(KEY_PENDING, "[]"));
            JSONArray after = new JSONArray();
            for (int i = 0; i < before.length(); i++) {
                JSONObject item = before.optJSONObject(i);
                if (item != null && !ack.contains(item.optString("uid") + "|" + item.optString("bestBefore"))) after.put(item);
            }
            prefs(c).edit().putString(KEY_PENDING, after.toString()).apply();
        }
    }

    private static boolean postReminder(Context c, int archived, int dueSoon) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false;
        NotificationManager manager = (NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager == null || !manager.areNotificationsEnabled()) return false;
        createChannel(c);
        StringBuilder message = new StringBuilder();
        if (archived > 0) message.append(archived).append(archived == 1 ? " food moved to recoverable Trash after its recommended date" : " foods moved to recoverable Trash after their recommended dates");
        if (dueSoon > 0) {
            if (message.length() > 0) message.append(". ");
            message.append(dueSoon).append(dueSoon == 1 ? " food needs attention within 3 days" : " foods need attention within 3 days");
        }
        message.append(". Check your fridge; dates do not confirm spoilage.");
        Intent open = new Intent(c, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pending = PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder builder = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CHANNEL) : new Notification.Builder(c);
        builder.setContentTitle("Kulkas Virtual · Daily food reminder")
                .setContentText(message.toString())
                .setStyle(new Notification.BigTextStyle().bigText(message.toString()))
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setAutoCancel(true).setContentIntent(pending);
        try { manager.notify(804, builder.build()); return true; }
        catch (SecurityException e) { return false; }
    }
}
