package com.kulkasvirtual.app;

import android.content.Context;
import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

/** WorkManager runs even while the activity is closed, subject to Android scheduling limits. */
public final class ReminderWorker extends Worker {
    public ReminderWorker(@NonNull Context context, @NonNull WorkerParameters params) { super(context, params); }
    @NonNull @Override public Result doWork() {
        try { ReminderEngine.process(getApplicationContext()); return Result.success(); }
        catch (Exception e) { return Result.retry(); }
    }
}
