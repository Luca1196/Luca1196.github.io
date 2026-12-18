package uy.luca.repaso;

import android.accessibilityservice.AccessibilityService;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.service.notification.StatusBarNotification;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.view.accessibility.AccessibilityEvent;
import android.view.inputmethod.InputMethodInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.HashSet;
import java.util.Set;

/**
 * Servicio de accesibilidad (Honor congela los servicios comunes y retrasa las alarmas; este no).
 * Android avisa al instante cada cambio de app. Si pasás el límite seguido en TikTok/Instagram/X,
 * tapa la red con una pantalla propia y abre la página de estudio. Salidas de menos de 20 s no reinician.
 * En reposo no muestra ninguna notificación; mientras contás, una cuenta regresiva.
 */
public class Accesibilidad extends AccessibilityService {
    private static final String CANAL_CUENTA = "cuenta";
    private static final String CANAL_AVISO = "aviso";
    private static final int ID_CUENTA = 3;
    private static final int ID_AVISO = 2;
    private static final long INTERVALO_MS = 2000;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private PowerManager pm;
    private WindowManager wm;
    private NotificationManager nm;
    private final Set<String> ignorar = new HashSet<>();

    private String appActual = null;
    private long inicioRacha = 0;
    private long ultimaEnRedes = 0;
    private boolean consultando = false;
    private View tapa = null;

    private long ultimoLatido = 0;

    private final Runnable tick = new Runnable() {
        @Override public void run() {
            long t = System.currentTimeMillis();
            if (t - ultimoLatido > 30000) {
                ultimoLatido = t;
                getSharedPreferences(Config.PREFS, MODE_PRIVATE).edit().putLong(Config.KEY_LATIDO, t).apply();
            }
            revisar();
            handler.postDelayed(this, INTERVALO_MS);
        }
    };

    @Override protected void onServiceConnected() {
        pm = getSystemService(PowerManager.class);
        wm = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
        nm = getSystemService(NotificationManager.class);
        crearCanales();
        // Ventanas que no son «una app al frente»: barra del sistema, teclados y esta misma app.
        ignorar.add("com.android.systemui");
        ignorar.add(getPackageName());
        try {
            for (InputMethodInfo imi : getSystemService(InputMethodManager.class).getEnabledInputMethodList()) {
                ignorar.add(imi.getPackageName());
            }
        } catch (Exception ignorada) { }
        Diag.anotar(this, "accesibilidad conectada", System.currentTimeMillis());
        handler.removeCallbacks(tick);
        handler.post(tick);
    }

    @Override public void onAccessibilityEvent(AccessibilityEvent e) {
        if (e.getEventType() != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED || e.getPackageName() == null) return;
        String pkg = e.getPackageName().toString();
        if (ignorar.contains(pkg) || pkg.equals(appActual)) return;
        long t = System.currentTimeMillis();
        Diag.anotar(this, "→ " + pkg, t);
        boolean antes = esRed(appActual);
        boolean ahora = esRed(pkg);
        appActual = pkg;
        if (antes && !ahora) ultimaEnRedes = t;
        if (!antes && ahora && activo() && (inicioRacha == 0 || t - ultimaEnRedes > Config.TOLERANCIA_MS)) {
            inicioRacha = Math.max(t, ultimoDisparo());
            Diag.anotar(this, "contador inicia (" + pkg + ")", inicioRacha);
        }
        revisar();
    }

    @Override public void onInterrupt() { }

    @Override public boolean onUnbind(Intent intent) {
        Diag.anotar(this, "accesibilidad desconectada por el sistema", System.currentTimeMillis());
        return super.onUnbind(intent);
    }

    @Override public void onDestroy() {
        handler.removeCallbacks(tick);
        quitarTapa();
        quitarCuenta();
        super.onDestroy();
    }

    private static boolean esRed(String pkg) {
        return pkg != null && Config.REDES.contains(pkg);
    }

    private boolean activo() {
        return getSharedPreferences(Config.PREFS, MODE_PRIVATE).getBoolean(Config.KEY_ACTIVO, true);
    }

    private void revisar() {
        long ahora = System.currentTimeMillis();
        boolean enRedes = esRed(appActual) && pm.isInteractive();

        if (tapa != null) {
            // Mientras la pantalla de repaso está encima no se cuenta; se va al salir de la red.
            if (!esRed(appActual)) quitarTapa();
            inicioRacha = 0;
            quitarCuenta();
            return;
        }
        if (!activo() || Meta.cumplidaGuardada(this)) {
            inicioRacha = 0;
            quitarCuenta();
            return;
        }
        if (!enRedes) {
            quitarCuenta(); // se esconde apenas no estás en redes
            if (inicioRacha != 0 && ahora - ultimaEnRedes > Config.TOLERANCIA_MS) {
                Diag.anotar(this, "contador a cero (fuera de redes)", ahora);
                inicioRacha = 0;
            }
            return;
        }
        ultimaEnRedes = ahora;
        if (inicioRacha == 0) {
            inicioRacha = Math.max(ahora, ultimoDisparo());
            Diag.anotar(this, "contador inicia (" + appActual + ")", inicioRacha);
        }
        if (ahora - inicioRacha < Config.limiteMs(this)) {
            if (!cuentaVisible()) mostrarCuenta(); // también la repone si la deslizaste
            return;
        }
        if (consultando) return;
        quitarCuenta();
        consultando = true;
        // Antes de interrumpir, pregunta a GitHub si la meta de hoy ya está cumplida.
        new Thread(() -> {
            boolean ok = Meta.cumplidaHoy(this);
            Diag.anotar(this, ok ? "límite: meta cumplida, no interrumpe" : "límite: interrumpe", System.currentTimeMillis());
            handler.post(() -> {
                consultando = false;
                inicioRacha = 0;
                getSharedPreferences(Config.PREFS, MODE_PRIVATE).edit()
                        .putLong(Config.KEY_ULTIMO_DISPARO, System.currentTimeMillis()).apply();
                if (!ok) interrumpir();
            });
        }).start();
    }

    private long ultimoDisparo() {
        return getSharedPreferences(Config.PREFS, MODE_PRIVATE).getLong(Config.KEY_ULTIMO_DISPARO, 0);
    }

    // ---------- Interrupción ----------

    private Intent intentEstudio() {
        return new Intent(Intent.ACTION_VIEW, Uri.parse(Config.urlEstudio(this)))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
    }

    private void lanzarNavegador() {
        try {
            startActivity(intentEstudio());
        } catch (Exception ex) {
            Diag.anotar(this, "no se pudo abrir el navegador: " + ex.getClass().getSimpleName(), System.currentTimeMillis());
        }
    }

    private void interrumpir() {
        mostrarTapa();
        handler.postDelayed(this::lanzarNavegador, 400);
        PendingIntent pi = PendingIntent.getActivity(this, 1, intentEstudio(),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        nm.notify(ID_AVISO, new Notification.Builder(this, CANAL_AVISO)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle(Config.limiteMin(this) + " minutos en redes")
                .setContentText("Hora de repasar 📚")
                .setContentIntent(pi)
                .setAutoCancel(true)
                .setTimeoutAfter(60000)
                .build());
    }

    /** Pantalla encima de la red (overlay de accesibilidad: no necesita permiso aparte). */
    private void mostrarTapa() {
        if (tapa != null) return;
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
                WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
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

    // ---------- Cuenta regresiva ----------

    private boolean cuentaVisible() {
        try {
            for (StatusBarNotification s : nm.getActiveNotifications()) {
                if (s.getId() == ID_CUENTA) return true;
            }
        } catch (Exception ignorada) { }
        return false;
    }

    /** El reloj lo anima Android; la app solo indica cuándo llega a 0. */
    private void mostrarCuenta() {
        PendingIntent pi = PendingIntent.getActivity(this, 2, intentEstudio(),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        nm.notify(ID_CUENTA, new Notification.Builder(this, CANAL_CUENTA)
                .setSmallIcon(android.R.drawable.ic_menu_agenda)
                .setContentTitle("Tiempo en redes")
                .setContentText("Al llegar a 0 se abre la página de estudio")
                .setWhen(inicioRacha + Config.limiteMs(this))
                .setShowWhen(true)
                .setUsesChronometer(true)
                .setChronometerCountDown(true)
                .setOnlyAlertOnce(true)
                .setOngoing(true)
                .setContentIntent(pi)
                .build());
    }

    private void quitarCuenta() {
        nm.cancel(ID_CUENTA);
    }

    private void crearCanales() {
        // Canales y notificaciones de versiones anteriores (servicio en primer plano), ya no se usan.
        nm.cancel(1);
        nm.deleteNotificationChannel("vigia");
        nm.deleteNotificationChannel("icono");
        nm.createNotificationChannel(new NotificationChannel(
                CANAL_AVISO, "Aviso de repaso", NotificationManager.IMPORTANCE_HIGH));
        NotificationChannel cuenta = new NotificationChannel(
                CANAL_CUENTA, "Cuenta regresiva en redes", NotificationManager.IMPORTANCE_HIGH);
        cuenta.setSound(null, null);
        cuenta.enableVibration(false);
        nm.createNotificationChannel(cuenta);
    }
}
