package uy.luca.repaso;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.AlarmManager;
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
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

/**
 * Cada 5 s mira qué app está en primer plano (eventos de UsageStats).
 * Si pasan LIMITE_MS seguidos en alguna red, abre la página de estudio.
 * Salir a otra app o apagar la pantalla reinicia el contador.
 */
public class VigiaService extends Service {
    private static final String CANAL_FIJO = "vigia";
    private static final String CANAL_ICONO = "icono";
    private static final String CANAL_AVISO = "aviso";
    private static final int ID_FIJO = 1;
    private static final int ID_AVISO = 2;
    private static final int ID_CUENTA = 3;
    private static final String ACC_CUENTA_BORRADA = "uy.luca.repaso.CUENTA_BORRADA";
    private static final String ACC_FIJA_BORRADA = "uy.luca.repaso.FIJA_BORRADA";
    private static final String ACC_LIMITE = "uy.luca.repaso.LIMITE";
    private static final String CANAL_CUENTA = "cuenta";
    private static final long INTERVALO_MS = 5000;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private UsageStatsManager usm;
    private PowerManager pm;

    private String appActual = null;
    private long ultimoEvento = 0;
    private long inicioRacha = 0;
    private boolean consultando = false;
    private long ultimaEnRedes = 0;
    private boolean cuentaVisible = false;
    private WindowManager wm;
    private View tapa = null;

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
        wm = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
        crearCanales();
        Diag.anotar(this, "servicio (re)iniciado", System.currentTimeMillis());
        ultimoEvento = System.currentTimeMillis() - 60 * 60 * 1000L;
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        // Si deslizaste la cuenta regresiva, el próximo chequeo (inmediato) la vuelve a poner.
        // La notificación fija se vuelve a publicar abajo con startForeground.
        // Una sola notificación: el servicio la publica en modo «ícono»; si estás contando,
        // el chequeo inmediato de abajo la convierte otra vez en la cuenta regresiva.
        // (También sirve cuando la deslizás: vuelve a aparecer.)
        cuentaVisible = false;
        if (intent != null && ACC_LIMITE.equals(intent.getAction())) {
            Diag.anotar(this, "alarma: despierta al llegar a 0", System.currentTimeMillis());
        }
        Notification n = notifIcono();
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
        quitarTapa();
        super.onDestroy();
    }

    @Override public IBinder onBind(Intent intent) { return null; }

    private void actualizarAppActual(long ahora) {
        // Se consulta con 10 s de solapamiento por si algún evento llega tarde.
        UsageEvents eventos = usm.queryEvents(ultimoEvento - 10000, ahora);
        UsageEvents.Event e = new UsageEvents.Event();
        long maxVisto = ultimoEvento;
        while (eventos != null && eventos.hasNextEvent()) {
            eventos.getNextEvent(e);
            if (e.getTimeStamp() <= ultimoEvento) continue;
            if (e.getEventType() == UsageEvents.Event.ACTIVITY_RESUMED) {
                String pkg = e.getPackageName();
                if (!pkg.equals(appActual)) {
                    Diag.anotar(this, "→ " + pkg, e.getTimeStamp());
                    boolean antes = appActual != null && Config.REDES.contains(appActual);
                    boolean ahoraRed = Config.REDES.contains(pkg);
                    long t = e.getTimeStamp();
                    // El contador se arma con las horas reales del registro de uso. Al (re)iniciarse el
                    // servicio se repasa la última hora, así que retoma donde estaba aunque Honor lo cierre.
                    if (!antes && ahoraRed) {
                        if (inicioRacha == 0 || t - ultimaEnRedes > Config.TOLERANCIA_MS) {
                            inicioRacha = Math.max(t, ultimoDisparo());
                            Diag.anotar(this, "contador inicia (" + pkg + ")", inicioRacha);
                        }
                    }
                    if (antes && !ahoraRed) ultimaEnRedes = t;
                }
                appActual = pkg;
            }
            if (e.getTimeStamp() > maxVisto) maxVisto = e.getTimeStamp();
        }
        ultimoEvento = maxVisto;
    }

    private void revisar() {
        long ahora = System.currentTimeMillis();
        actualizarAppActual(ahora);
        boolean enRedesAhora = appActual != null && Config.REDES.contains(appActual);
        if (tapa != null) {
            // Mientras la pantalla de repaso está encima, no se cuenta.
            if (!enRedesAhora) quitarTapa();
            inicioRacha = 0;
            return;
        }

        boolean enRedes = pm.isInteractive() && appActual != null
                && Config.REDES.contains(appActual);
        if (Meta.cumplidaGuardada(this)) {
            if (inicioRacha != 0) quitarCuenta();
            inicioRacha = 0;
            return;
        }
        if (!enRedes) {
            // La cuenta regresiva se esconde apenas no te detecta en redes (sirve para ver qué pasa).
            if (cuentaVisible) quitarCuenta();
            // Salidas cortas (un video o enlace que abre otra ventana) no reinician el contador.
            if (inicioRacha != 0 && ahora - ultimaEnRedes > Config.TOLERANCIA_MS) {
                Diag.anotar(this, "contador a cero (fuera de redes)", ahora);
                quitarCuenta();
                inicioRacha = 0;
            }
            return;
        }
        ultimaEnRedes = ahora;
        if (inicioRacha != 0 && !cuentaVisible && ahora - inicioRacha < Config.limiteMs(this)) {
            mostrarCuenta(); // volviste dentro de la tolerancia: reaparece con el tiempo que quedaba
        }
        if (inicioRacha == 0) {
            // Ya estabas en la red desde antes de lo que cubre el registro.
            inicioRacha = Math.max(ahora, ultimoDisparo());
            Diag.anotar(this, "contador inicia (" + appActual + ")", inicioRacha);
            mostrarCuenta();
        } else if (ahora - inicioRacha >= Config.limiteMs(this) && !consultando) {
            quitarCuenta();
            // Antes de interrumpir, pregunta a GitHub si la meta de hoy ya está cumplida.
            consultando = true;
            new Thread(() -> {
                boolean ok = Meta.cumplidaHoy(this);
                Diag.anotar(this, ok ? "límite: meta cumplida, no interrumpe" : "límite: interrumpe", System.currentTimeMillis());
                handler.post(() -> {
                    consultando = false;
                    inicioRacha = 0;
                    // El próximo conteo arranca desde ahora (también si el servicio se reinicia).
                    getSharedPreferences(Config.PREFS, MODE_PRIVATE).edit()
                            .putLong(Config.KEY_ULTIMO_DISPARO, System.currentTimeMillis()).apply();
                    if (!ok) abrirEstudio();
                });
            }).start();
        }
    }

    private Intent intentEstudio() {
        return new Intent(Intent.ACTION_VIEW, Uri.parse(Config.URL_ESTUDIO))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
    }

    private void lanzarNavegador() {
        try {
            startActivity(intentEstudio());
        } catch (Exception ignorada) {
            // Queda la pantalla de repaso y la notificación.
        }
    }

    private void abrirEstudio() {
        Intent ver = intentEstudio();
        // 1) Tapa la red con una pantalla propia (con la tapa visible Android
        //    considera la app en primer plano y permite abrir el navegador).
        mostrarTapa();
        // 2) Intenta abrir el navegador solo; si entra, la tapa se quita.
        handler.postDelayed(this::lanzarNavegador, 400);
        handler.postDelayed(() -> {
            actualizarAppActual(System.currentTimeMillis());
            if (appActual == null || !Config.REDES.contains(appActual)) quitarTapa();
        }, 2000);
        PendingIntent pi = PendingIntent.getActivity(this, 1, ver,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification aviso = new Notification.Builder(this, CANAL_AVISO)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle(Config.limiteMin(this) + " minutos en redes")
                .setContentText("Hora de repasar 📚")
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        getSystemService(NotificationManager.class).notify(ID_AVISO, aviso);
    }

    private void mostrarTapa() {
        if (tapa != null) return;
        if (!Settings.canDrawOverlays(this)) {
            Diag.anotar(this, "sin permiso para mostrar encima", System.currentTimeMillis());
            return;
        }
        LinearLayout caja = new LinearLayout(this);
        caja.setOrientation(LinearLayout.VERTICAL);
        caja.setGravity(Gravity.CENTER);
        caja.setBackgroundColor(Color.rgb(16, 16, 28));
        int p = Math.round(32 * getResources().getDisplayMetrics().density);
        caja.setPadding(p, p, p, p);

        TextView t1 = new TextView(this);
        t1.setText(Config.limiteMin(this) + " minutos en redes");
        t1.setTextColor(Color.WHITE);
        t1.setTextSize(28);
        t1.setGravity(Gravity.CENTER);
        TextView t2 = new TextView(this);
        t2.setText("Hora de repasar 📚");
        t2.setTextColor(Color.LTGRAY);
        t2.setTextSize(20);
        t2.setGravity(Gravity.CENTER);
        t2.setPadding(0, p / 2, 0, p);
        Button ir = new Button(this);
        ir.setText("Ir a estudiar");
        ir.setOnClickListener(v -> {
            lanzarNavegador();
            quitarTapa();
        });
        caja.addView(t1);
        caja.addView(t2);
        caja.addView(ir);

        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT,
                WindowManager.LayoutParams.MATCH_PARENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                PixelFormat.OPAQUE);
        try {
            wm.addView(caja, lp);
            tapa = caja;
            Diag.anotar(this, "pantalla de repaso mostrada", System.currentTimeMillis());
        } catch (Exception ex) {
            tapa = null;
            Diag.anotar(this, "no se pudo mostrar la pantalla: " + ex.getClass().getSimpleName(), System.currentTimeMillis());
        }
    }

    private void quitarTapa() {
        if (tapa == null) return;
        try { wm.removeView(tapa); } catch (Exception ignorada) { }
        tapa = null;
    }

    /** Notificación con cuenta regresiva hasta el límite (el reloj lo anima Android). */
    private void mostrarCuenta() {
        PendingIntent pi = PendingIntent.getActivity(this, 2, intentEstudio(),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification n = new Notification.Builder(this, CANAL_CUENTA)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle("Tiempo en redes")
                .setContentText("Al llegar a 0 se abre /estudiar")
                .setWhen(inicioRacha + Config.limiteMs(this))
                .setShowWhen(true)
                .setUsesChronometer(true)
                .setChronometerCountDown(true)
                .setOnlyAlertOnce(true)
                .setOngoing(true)
                .setTimeoutAfter(Config.limiteMs(this) + 10000)
                .setContentIntent(pi)
                .setDeleteIntent(alBorrar(ACC_CUENTA_BORRADA, 10))
                .build();
        getSystemService(NotificationManager.class).notify(ID_FIJO, n);
        cuentaVisible = true;
        programarAlarma(inicioRacha + Config.limiteMs(this) + 1000);
    }

    /** Vuelve a dejar solo el ícono en la barra. */
    private void quitarCuenta() {
        if (!cuentaVisible) return;
        getSystemService(NotificationManager.class).notify(ID_FIJO, notifIcono());
        cuentaVisible = false;
    }

    /** Modo reposo: ícono en la barra de estado, silenciosa. */
    private Notification notifIcono() {
        return new Notification.Builder(this, CANAL_ICONO)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle("Repaso redes activo")
                .setContentText("TikTok, Instagram y X: " + Config.limiteMin(this) + " min seguidos → a estudiar")
                .setOngoing(true)
                .setShowWhen(false)
                .setContentIntent(PendingIntent.getActivity(this, 0,
                        new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE))
                .setDeleteIntent(alBorrar(ACC_FIJA_BORRADA, 11))
                .build();
    }

    /**
     * Alarma del sistema para el momento en que la cuenta llega a 0: despierta al servicio aunque
     * el sistema lo haya congelado. Si al despertar ya saliste de las redes, no pasa nada.
     */
    private void programarAlarma(long cuando) {
        AlarmManager am = getSystemService(AlarmManager.class);
        PendingIntent pi = PendingIntent.getForegroundService(this, 20,
                new Intent(this, VigiaService.class).setAction(ACC_LIMITE),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        try {
            if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cuando, pi);
            } else {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cuando, pi);
            }
        } catch (Exception ex) {
            Diag.anotar(this, "no se pudo programar la alarma: " + ex.getClass().getSimpleName(), System.currentTimeMillis());
        }
    }

    /** Avisa al servicio cuando deslizás una de sus notificaciones, para volver a ponerla. */
    private PendingIntent alBorrar(String accion, int codigo) {
        return PendingIntent.getService(this, codigo,
                new Intent(this, VigiaService.class).setAction(accion), PendingIntent.FLAG_IMMUTABLE);
    }

    private long ultimoDisparo() {
        return getSharedPreferences(Config.PREFS, MODE_PRIVATE).getLong(Config.KEY_ULTIMO_DISPARO, 0);
    }

    private void crearCanales() {
        NotificationManager nm = getSystemService(NotificationManager.class);
        nm.deleteNotificationChannel(CANAL_FIJO); // canal viejo (sin ícono en la barra)
        nm.cancel(ID_CUENTA);                      // notificación aparte de versiones anteriores
        nm.createNotificationChannel(new NotificationChannel(
                CANAL_ICONO, "Repaso activo (ícono)", NotificationManager.IMPORTANCE_LOW));
        nm.createNotificationChannel(new NotificationChannel(
                CANAL_AVISO, "Aviso de repaso", NotificationManager.IMPORTANCE_HIGH));
        NotificationChannel cuenta = new NotificationChannel(
                CANAL_CUENTA, "Cuenta regresiva en redes", NotificationManager.IMPORTANCE_HIGH);
        cuenta.setSound(null, null);
        cuenta.enableVibration(false);
        nm.createNotificationChannel(cuenta);
    }
}
