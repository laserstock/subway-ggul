package com.subwayggul;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.location.Location;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.Log;

import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationCallback;
import com.google.android.gms.location.LocationRequest;
import com.google.android.gms.location.LocationResult;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * Arrival alarm that keeps running after the app is closed: a location foreground service that
 * alerts once the rider reaches the stop before the destination, and again on arrival.
 * The web app hands over everything it needs (coordinates and already-localized texts) in one JSON config.
 */
public class ArrivalAlarmService extends Service {
    static final String ACTION_START = "com.subwayggul.arrival.START";
    static final String ACTION_STOP = "com.subwayggul.arrival.STOP";
    static final String EXTRA_CONFIG = "config";
    static final String PREFS = "arrival_alarm";

    private static final String TRACKING_CHANNEL = "arrival-tracking";
    private static final String ALERT_CHANNEL = "arrival-alert";
    private static final int TRACKING_ID = 41001;
    private static final int ALERT_ID = 41002;
    private static final long MAX_AGE_MS = 3 * 60 * 60 * 1000L;
    private static final long INTERVAL_MS = 5000;
    /** Cell-tower fixes vaguer than this can't tell neighbouring stations apart. */
    private static final float IGNORE_ACCURACY_METERS = 2000;
    private static final double ARRIVED_METERS = 300;
    private static final double PREVIOUS_STOP_METERS = 400;
    private static final double SHORT_HOP_METERS = 1300;
    private static final long SHORT_BACKUP_MS = 100_000L;
    private static final long LONG_BACKUP_MS = 130_000L;
    private static final String TAG = "arrival-alarm";
    /** Used only when the stop before the destination isn't known. */
    private static final double APPROACH_METERS = 1200;
    private static final long[] VIBRATION = {0, 400, 200, 400, 200, 800};

    /** A fix this close to a stop on the route counts as being at that stop. */
    private static final double ROUTE_MATCH_METERS = 400;
    private static final float ROUTE_ACCURACY_METERS = 800;
    /** An accurate fix this far from every stop means the rider left the train, so the countdown stops. */
    private static final double OFF_ROUTE_METERS = 3000;
    private static final long STALE_FIX_NANOS = 30_000_000_000L;

    private static final class ApproachPoint {
        double lat;
        double lng;
        double radius;
        String title;
        String body;
    }

    private static final class RoutePoint {
        double lat;
        double lng;
        long seconds;
    }

    /** A stop before the destination on the current leg, with the riding time from there to the destination. */
    private static final class LegStop {
        double lat;
        double lng;
        long toArrivalSeconds;
    }

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable expire = this::finish;
    /** Tunnels often block every fix near the stop before, so riding time from the last stop seen stands in. */
    private final Runnable timeUp = this::onCountdownEnd;
    /** Fires the arrival alert on schedule after the one-stop alert, even if GPS never sees the destination. */
    private final Runnable arrivalDue = this::onArrivalDue;
    private PowerManager.WakeLock wakeLock;
    private FusedLocationProviderClient client;
    private LocationCallback callback;

    private long armedAt;
    private String stage = "armed";
    private double targetLat;
    private double targetLng;
    /** Past this distance to the destination the rider has passed the previous stop even if no fix landed there. */
    private double passedMeters = APPROACH_METERS;
    private final List<ApproachPoint> approach = new ArrayList<>();
    private final List<RoutePoint> route = new ArrayList<>();
    private final List<LegStop> legStops = new ArrayList<>();
    /** Separate flags so a wake-up that jumps straight to the destination can't tangle the two alerts. */
    private boolean preAlertFired;
    private boolean finalAlertFired;
    /** Furthest stop on the route seen so far; the rider only moves forward. */
    private int routeIndex = -1;
    private String trackingTitle;
    private String trackingBody;
    private String cancelLabel;
    private String approachTitle;
    private String approachBody;
    private String arrivalTitle;
    private String arrivalBody;
    private String trackingChannelName;
    private String alertChannelName;

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP.equals(intent.getAction())) {
            finish();
            return START_NOT_STICKY;
        }
        try {
            configure(new JSONObject(intent.getStringExtra(EXTRA_CONFIG)));
        } catch (JSONException | NullPointerException error) {
            finish();
            return START_NOT_STICKY;
        }
        createChannels();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(TRACKING_ID, trackingNotification(), ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
            } else {
                startForeground(TRACKING_ID, trackingNotification());
            }
        } catch (Exception error) {
            finish();
            return START_NOT_STICKY;
        }
        long remaining = armedAt + MAX_AGE_MS - System.currentTimeMillis();
        if (remaining <= 0) {
            finish();
            return START_NOT_STICKY;
        }
        saveState(true);
        handler.removeCallbacks(expire);
        handler.postDelayed(expire, remaining);
        resumeCountdown();
        requestUpdates();
        return START_REDELIVER_INTENT;
    }

    private void configure(JSONObject config) throws JSONException {
        long nextArmedAt = config.getLong("armedAt");
        SharedPreferences prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        // A redelivered start after the system restarted the service keeps the stage already reached.
        boolean sameAlarm = prefs.getLong("armedAt", 0) == nextArmedAt;
        stage = sameAlarm ? prefs.getString("stage", "armed") : "armed";
        if (!sameAlarm) prefs.edit().remove("deadline").remove("arrivalDeadline").remove("preAlertFired").remove("finalAlertFired").apply();
        preAlertFired = sameAlarm && prefs.getBoolean("preAlertFired", false);
        finalAlertFired = sameAlarm && prefs.getBoolean("finalAlertFired", false);
        armedAt = nextArmedAt;

        legStops.clear();
        JSONArray leg = config.optJSONArray("legStops");
        for (int i = 0; leg != null && i < leg.length(); i++) {
            JSONObject item = leg.getJSONObject(i);
            LegStop stop = new LegStop();
            stop.lat = item.getDouble("lat");
            stop.lng = item.getDouble("lng");
            stop.toArrivalSeconds = Math.max(0, item.getLong("toArrivalSeconds"));
            legStops.add(stop);
        }

        JSONObject target = config.getJSONObject("target");
        targetLat = target.getDouble("lat");
        targetLng = target.getDouble("lng");

        approach.clear();
        double nearestGap = Double.MAX_VALUE;
        JSONArray points = config.optJSONArray("approach");
        for (int i = 0; points != null && i < points.length(); i++) {
            JSONObject item = points.getJSONObject(i);
            ApproachPoint point = new ApproachPoint();
            point.lat = item.getDouble("lat");
            point.lng = item.getDouble("lng");
            double gap = distance(point.lat, point.lng, targetLat, targetLng);
            point.radius = Math.max(250, Math.min(700, gap * 0.45));
            point.title = item.getString("title");
            point.body = item.getString("body");
            approach.add(point);
            nearestGap = Math.min(nearestGap, gap);
        }
        if (!approach.isEmpty()) passedMeters = Math.min(APPROACH_METERS, nearestGap * 0.7);

        route.clear();
        routeIndex = -1;
        JSONArray stops = config.optJSONArray("route");
        for (int i = 0; stops != null && i < stops.length(); i++) {
            JSONObject item = stops.getJSONObject(i);
            RoutePoint point = new RoutePoint();
            point.lat = item.getDouble("lat");
            point.lng = item.getDouble("lng");
            point.seconds = Math.max(0, item.getLong("seconds"));
            route.add(point);
        }

        JSONObject texts = config.getJSONObject("texts");
        trackingTitle = texts.getString("trackingTitle");
        trackingBody = texts.getString("trackingBody");
        cancelLabel = texts.getString("cancel");
        approachTitle = texts.getString("approachTitle");
        approachBody = texts.getString("approachBody");
        arrivalTitle = texts.getString("arrivalTitle");
        arrivalBody = texts.getString("arrivalBody");
        trackingChannelName = texts.getString("trackingChannel");
        alertChannelName = texts.getString("alertChannel");
    }

    private void requestUpdates() {
        if (
            ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED
        ) {
            finish();
            return;
        }
        if (client == null) client = LocationServices.getFusedLocationProviderClient(this);
        if (callback != null) client.removeLocationUpdates(callback);
        callback = new LocationCallback() {
            @Override
            public void onLocationResult(LocationResult result) {
                Location location = result.getLastLocation();
                if (location != null) onLocation(location);
            }
        };
        LocationRequest request = new LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, INTERVAL_MS)
            .setMinUpdateIntervalMillis(2000)
            .build();
        try {
            client.requestLocationUpdates(request, callback, Looper.getMainLooper());
        } catch (SecurityException error) {
            finish();
        }
    }

    /** Good fixes use 300m. Vague cell fixes widen to 450–650m so a 400m jump still counts. */
    private static double arrivalRadius(Location location) {
        float accuracy = location.hasAccuracy() ? location.getAccuracy() : 0f;
        if (accuracy <= 100f) return ARRIVED_METERS;
        return Math.max(450d, Math.min(accuracy * 1.2d, 650d));
    }

    private void onLocation(Location location) {
        if (location.hasAccuracy() && location.getAccuracy() > IGNORE_ACCURACY_METERS) return;
        double lat = location.getLatitude();
        double lng = location.getLongitude();
        double toTarget = distance(lat, lng, targetLat, targetLng);
        float accuracy = location.hasAccuracy() ? location.getAccuracy() : 0f;
        double radius = arrivalRadius(location);
        boolean previousSeen = false;
        double toPrevious = Double.POSITIVE_INFINITY;
        if (!legStops.isEmpty()) {
            LegStop previous = legStops.get(0);
            toPrevious = distance(lat, lng, previous.lat, previous.lng);
            previousSeen = toPrevious <= PREVIOUS_STOP_METERS || preAlertFired;
        }
        long backupLeft = 0;
        if (preAlertFired && !finalAlertFired) {
            long deadline = getSharedPreferences(PREFS, Context.MODE_PRIVATE).getLong("arrivalDeadline", 0);
            backupLeft = deadline > 0 ? Math.max(0, (deadline - System.currentTimeMillis()) / 1000L) : 0;
        }
        Log.d(TAG, "accuracy=" + accuracy + " radius=" + Math.round(radius)
            + " toTarget=" + Math.round(toTarget) + " previousSeen=" + previousSeen
            + " backupLeftSeconds=" + backupLeft);
        // Closer to the previous stop than the destination: the widened radius must not count as arrival.
        boolean closerToTarget = legStops.isEmpty() || toTarget <= toPrevious;
        if (!finalAlertFired && toTarget <= radius && closerToTarget) {
            fireArrival();
            return;
        }
        if (finalAlertFired || !"armed".equals(stage)) return;

        // With leg stops known, only the stop right before the destination may fire the one-stop alert.
        // A fix at an earlier stop must never trigger it, however close the crow-flies distance looks.
        if (!legStops.isEmpty()) {
            LegStop previous = legStops.get(0);
            if (distance(lat, lng, previous.lat, previous.lng) <= PREVIOUS_STOP_METERS) {
                markApproaching(approachTitle, approachBody);
                return;
            }
            boolean atEarlierStop = false;
            for (int i = 1; i < legStops.size(); i++) {
                LegStop stop = legStops.get(i);
                if (distance(lat, lng, stop.lat, stop.lng) <= ROUTE_MATCH_METERS) atEarlierStop = true;
            }
            // Being at an earlier stop rules out the one-stop alert; the route countdown still runs below.
            if (atEarlierStop) {
                followRoute(location, toTarget);
                return;
            }
        } else {
            for (ApproachPoint point : approach) {
                if (distance(lat, lng, point.lat, point.lng) <= point.radius) {
                    markApproaching(point.title, point.body);
                    return;
                }
            }
            if (toTarget <= passedMeters) {
                markApproaching(approachTitle, approachBody);
                return;
            }
        }
        followRoute(location, toTarget);
    }

    private void fireArrival() {
        if (finalAlertFired) return;
        finalAlertFired = true;
        stage = "arrived";
        handler.removeCallbacks(arrivalDue);
        getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove("arrivalDeadline").apply();
        alert(arrivalTitle, arrivalBody);
        finish();
    }

    private void onArrivalDue() {
        if (!finalAlertFired) fireArrival();
    }

    private void followRoute(Location location, double toTarget) {
        if (route.isEmpty()) return;
        if (location.hasAccuracy() && location.getAccuracy() > ROUTE_ACCURACY_METERS) return;
        if (SystemClock.elapsedRealtimeNanos() - location.getElapsedRealtimeNanos() > STALE_FIX_NANOS) return;
        double lat = location.getLatitude();
        double lng = location.getLongitude();
        int match = -1;
        double best = ROUTE_MATCH_METERS;
        double nearest = toTarget;
        for (int i = 0; i < route.size(); i++) {
            RoutePoint point = route.get(i);
            double gap = distance(lat, lng, point.lat, point.lng);
            nearest = Math.min(nearest, gap);
            if (i >= Math.max(0, routeIndex) && gap <= best) {
                best = gap;
                match = i;
            }
        }
        if (match >= 0) {
            // Every fix at a stop restarts its countdown, so the last one, near departure, sets the time.
            routeIndex = match;
            startCountdown(System.currentTimeMillis() + route.get(match).seconds * 1000L);
        } else if (location.hasAccuracy() && location.getAccuracy() <= ARRIVED_METERS && nearest > OFF_ROUTE_METERS) {
            routeIndex = -1;
            stopCountdown();
        }
    }

    private void startCountdown(long deadline) {
        long delay = Math.max(0, deadline - System.currentTimeMillis());
        handler.removeCallbacks(timeUp);
        handler.postDelayed(timeUp, delay);
        // The handler clock stops while the CPU sleeps, so it stays awake until the countdown ends.
        if (wakeLock == null) {
            PowerManager power = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (power != null) {
                wakeLock = power.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "subwayggul:arrival-countdown");
                wakeLock.setReferenceCounted(false);
            }
        }
        if (wakeLock != null) wakeLock.acquire(delay + 60_000L);
        getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putLong("deadline", deadline).apply();
    }

    private void onCountdownEnd() {
        releaseWakeLock();
        if ("armed".equals(stage)) markApproaching(approachTitle, approachBody);
    }

    /** A service restarted by the system picks the countdown back up. */
    private void resumeCountdown() {
        SharedPreferences prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        long deadline = prefs.getLong("deadline", 0);
        if (deadline > 0 && "armed".equals(stage)) startCountdown(deadline);
        else stopCountdown();
        long arrivalDeadline = prefs.getLong("arrivalDeadline", 0);
        if (arrivalDeadline > 0 && preAlertFired && !finalAlertFired) {
            handler.removeCallbacks(arrivalDue);
            handler.postDelayed(arrivalDue, Math.max(0, arrivalDeadline - System.currentTimeMillis()));
        }
    }

    private void stopCountdown() {
        handler.removeCallbacks(timeUp);
        releaseWakeLock();
        getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove("deadline").apply();
    }

    private void releaseWakeLock() {
        if (wakeLock != null && wakeLock.isHeld()) wakeLock.release();
    }

    private void markApproaching(String title, String body) {
        if (preAlertFired || finalAlertFired) return;
        preAlertFired = true;
        stage = "approaching";
        stopCountdown();
        saveState(true);
        alert(title, body);
        // Backup arrival timer: 100s on a short hop, 130s when the previous stop is more than 1.3km away.
        // A GPS arrival before this deadline calls fireArrival, which removes this callback.
        if (!legStops.isEmpty()) {
            LegStop previous = legStops.get(0);
            double span = distance(previous.lat, previous.lng, targetLat, targetLng);
            long delay = span <= SHORT_HOP_METERS ? SHORT_BACKUP_MS : LONG_BACKUP_MS;
            Log.d(TAG, "backup timer started span=" + Math.round(span) + " delaySeconds=" + (delay / 1000));
            handler.removeCallbacks(arrivalDue);
            handler.postDelayed(arrivalDue, delay);
            getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit()
                .putLong("arrivalDeadline", System.currentTimeMillis() + delay)
                .apply();
        }
    }

    private void alert(String title, String body) {
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager != null) {
            Notification notification = new NotificationCompat.Builder(this, ALERT_CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_alarm)
                .setColor(0xFFF5B800)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setVibrate(VIBRATION)
                .setDefaults(NotificationCompat.DEFAULT_SOUND)
                .setAutoCancel(true)
                .setContentIntent(openAppIntent())
                .build();
            manager.notify(ALERT_ID, notification);
        }
        vibrate();
    }

    private void vibrate() {
        Vibrator vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        if (vibrator == null || !vibrator.hasVibrator()) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.vibrate(VibrationEffect.createWaveform(VIBRATION, -1));
        } else {
            vibrator.vibrate(VIBRATION, -1);
        }
    }

    private Notification trackingNotification() {
        Intent stop = new Intent(this, ArrivalAlarmService.class).setAction(ACTION_STOP);
        PendingIntent stopIntent = PendingIntent.getService(
            this, 1, stop, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT
        );
        return new NotificationCompat.Builder(this, TRACKING_CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_alarm)
            .setColor(0xFFF5B800)
            .setContentTitle(trackingTitle)
            .setContentText(trackingBody)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setContentIntent(openAppIntent())
            .addAction(0, cancelLabel, stopIntent)
            .build();
    }

    private PendingIntent openAppIntent() {
        Intent launch = getPackageManager().getLaunchIntentForPackage(getPackageName());
        if (launch == null) launch = new Intent(this, MainActivity.class);
        launch.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(this, 0, launch, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private void createChannels() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager == null) return;
        NotificationChannel tracking = new NotificationChannel(
            TRACKING_CHANNEL, trackingChannelName, NotificationManager.IMPORTANCE_LOW
        );
        tracking.setShowBadge(false);
        manager.createNotificationChannel(tracking);
        NotificationChannel alerts = new NotificationChannel(
            ALERT_CHANNEL, alertChannelName, NotificationManager.IMPORTANCE_HIGH
        );
        alerts.enableVibration(true);
        alerts.setVibrationPattern(VIBRATION);
        alerts.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        manager.createNotificationChannel(alerts);
    }

    private void saveState(boolean active) {
        getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putBoolean("active", active)
            .putString("stage", stage)
            .putLong("armedAt", armedAt)
            .putBoolean("preAlertFired", preAlertFired)
            .putBoolean("finalAlertFired", finalAlertFired)
            .apply();
    }

    private void finish() {
        handler.removeCallbacks(expire);
        handler.removeCallbacks(arrivalDue);
        getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove("arrivalDeadline").apply();
        stopCountdown();
        if (client != null && callback != null) client.removeLocationUpdates(callback);
        callback = null;
        if (armedAt != 0) saveState(false);
        stopForeground(STOP_FOREGROUND_REMOVE);
        stopSelf();
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(expire);
        handler.removeCallbacks(timeUp);
        handler.removeCallbacks(arrivalDue);
        releaseWakeLock();
        if (client != null && callback != null) client.removeLocationUpdates(callback);
        callback = null;
        if (armedAt != 0) saveState(false);
        super.onDestroy();
    }

    private static double distance(double lat1, double lng1, double lat2, double lng2) {
        float[] result = new float[1];
        Location.distanceBetween(lat1, lng1, lat2, lng2, result);
        return result[0];
    }
}
