package uy.luca.repaso;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;

/**
 * Cada 5 s mira qué app está en primer plano (eventos de UsageStats).
 * Si pasan LIMITE_MS seguidos en alguna red, abre la página de estudio.
 * Salir a otra app o apagar la pantalla reinicia el contador.
 */
public class VigiaService extends Service {
    private static final String CANAL_FIJO = "vigia";
    private static final String CANAL_AVISO = "aviso";
    private static final int ID_FIJO = 1;
    private static final int ID_AVISO = 2;
    private static final long INTERVALO_MS = 5000;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private UsageStatsManager usm;
    private PowerManager pm;

    private String appActual = null;
    private long ultimoEvento = 0;
    private long inicioRacha = 0;

    private final Runnable tick = new Runnable() {
        @Override public void run() {
            revisar();
            handler.postDelayed(this, INTERVALO_MS);
        }
    };

    static void iniciar(Context c) {
        c.startForegroundService(new Intent(c, VigiaService.class));
    }

    static void detener(Context c) {
        c.stopService(new Intent(c, VigiaService.class));
    }

    @Override public void onCreate() {
        super.onCreate();
        usm = (UsageStatsManager) getSystemService(Context.USAGE_STATS_SERVICE);
        pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        crearCanales();
        ultimoEvento = System.currentTimeMillis() - 60 * 60 * 1000L;
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        Notification n = new Notification.Builder(this, CANAL_FIJO)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle("Repaso redes activo")
                .setContentText("TikTok, Instagram y X: 5 min seguidos → a estudiar")
                .setOngoing(true)
                .setContentIntent(PendingIntent.getActivity(this, 0,
                        new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE))
                .build();
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(ID_FIJO, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(ID_FIJO, n);
        }
        handler.removeCallbacks(tick);
        handler.post(tick);
        return START_STICKY;
    }

    @Override public void onDestroy() {
        handler.removeCallbacks(tick);
        super.onDestroy();
    }

    @Override public IBinder onBind(Intent intent) { return null; }

    private void revisar() {
        long ahora = System.currentTimeMillis();
        // Se consulta con 10 s de solapamiento por si algún evento llega tarde.
        UsageEvents eventos = usm.queryEvents(ultimoEvento - 10000, ahora);
        UsageEvents.Event e = new UsageEvents.Event();
        long maxVisto = ultimoEvento;
        while (eventos != null && eventos.hasNextEvent()) {
            eventos.getNextEvent(e);
            if (e.getTimeStamp() <= ultimoEvento) continue;
            if (e.getEventType() == UsageEvents.Event.ACTIVITY_RESUMED) {
                appActual = e.getPackageName();
            }
            if (e.getTimeStamp() > maxVisto) maxVisto = e.getTimeStamp();
        }
        ultimoEvento = maxVisto;

        boolean enRedes = pm.isInteractive() && appActual != null
                && Config.REDES.contains(appActual);
        if (!enRedes) {
            inicioRacha = 0;
            return;
        }
        if (inicioRacha == 0) {
            inicioRacha = ahora;
        } else if (ahora - inicioRacha >= Config.LIMITE_MS) {
            inicioRacha = 0;
            abrirEstudio();
        }
    }

    private void abrirEstudio() {
        Intent ver = new Intent(Intent.ACTION_VIEW, Uri.parse(Config.URL_ESTUDIO))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(ver);
        } catch (Exception ignorada) {
            // Si Android no deja abrirla, queda la notificación de abajo.
        }
        PendingIntent pi = PendingIntent.getActivity(this, 1, ver,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification aviso = new Notification.Builder(this, CANAL_AVISO)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle("5 minutos en redes")
                .setContentText("Hora de repasar 📚")
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        getSystemService(NotificationManager.class).notify(ID_AVISO, aviso);
    }

    private void crearCanales() {
        NotificationManager nm = getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel(
                CANAL_FIJO, "Vigilancia activa", NotificationManager.IMPORTANCE_MIN));
        nm.createNotificationChannel(new NotificationChannel(
                CANAL_AVISO, "Aviso de repaso", NotificationManager.IMPORTANCE_HIGH));
    }
}
