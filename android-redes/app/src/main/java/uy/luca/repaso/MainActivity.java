package uy.luca.repaso;

import android.Manifest;
import android.app.Activity;
import android.app.AppOpsManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.os.Process;
import android.provider.Settings;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** Pantalla única: permisos + interruptor de la vigilancia. */
public class MainActivity extends Activity {
    private LinearLayout lista;
    private SharedPreferences prefs;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        prefs = getSharedPreferences(Config.PREFS, MODE_PRIVATE);
        ScrollView scroll = new ScrollView(this);
        lista = new LinearLayout(this);
        lista.setOrientation(LinearLayout.VERTICAL);
        int p = dp(20);
        lista.setPadding(p, p * 2, p, p);
        scroll.addView(lista);
        setContentView(scroll);
    }

    @Override protected void onResume() {
        super.onResume();
        dibujar();
    }

    private void dibujar() {
        lista.removeAllViews();
        texto("Repaso redes", 26);
        int lim = Config.limiteMin(this);
        texto(lim + " " + (lim == 1 ? "minuto seguido" : "minutos seguidos")
                + " en TikTok, Instagram o X → se abre la página de estudio.", 16);
        LinearLayout fila = new LinearLayout(this);
        fila.setOrientation(LinearLayout.HORIZONTAL);
        fila.setGravity(android.view.Gravity.CENTER_VERTICAL);
        Button menos = new Button(this);
        menos.setText("−");
        menos.setOnClickListener(v -> cambiarLimite(-1));
        TextView valor = new TextView(this);
        valor.setText("  " + lim + " min  ");
        valor.setTextSize(20);
        Button mas = new Button(this);
        mas.setText("+");
        mas.setOnClickListener(v -> cambiarLimite(+1));
        fila.addView(menos);
        fila.addView(valor);
        fila.addView(mas);
        lista.addView(fila);
        espacio();

        boolean uso = tieneUsoDeApps(this);
        boolean encima = Settings.canDrawOverlays(this);
        boolean notif = Build.VERSION.SDK_INT < 33
                || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        boolean bateria = getSystemService(PowerManager.class).isIgnoringBatteryOptimizations(getPackageName());

        paso(uso, "1. Acceso a datos de uso", "Para saber qué app tenés abierta.", v ->
                startActivity(new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)));
        paso(encima, "2. Mostrar sobre otras apps", "Para poder abrir la página encima de la red.", v ->
                startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:" + getPackageName()))));
        paso(notif, "3. Notificaciones", "Aviso de respaldo si Android no deja abrir la página.", v ->
                requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1));
        paso(bateria, "4. Sin restricción de batería", "Para que Android no la cierre en segundo plano.", v ->
                startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                        Uri.parse("package:" + getPackageName()))));
        espacio();

        boolean activo = prefs.getBoolean(Config.KEY_ACTIVO, false);
        if (activo && uso) VigiaService.iniciar(this);

        Button interruptor = new Button(this);
        interruptor.setText(activo ? "Desactivar" : "Activar");
        interruptor.setEnabled(activo || uso);
        interruptor.setOnClickListener(v -> {
            boolean nuevo = !prefs.getBoolean(Config.KEY_ACTIVO, false);
            prefs.edit().putBoolean(Config.KEY_ACTIVO, nuevo).apply();
            if (nuevo) VigiaService.iniciar(this); else VigiaService.detener(this);
            dibujar();
        });
        lista.addView(interruptor);
        texto(activo ? "✅ Activa" : (uso ? "Desactivada" : "Falta el permiso 1 para activar"), 16);
        texto("Si la meta diaria de /estudiar ya está cumplida, no te interrumpe."
                + (Meta.cumplidaGuardada(this) ? "\n🔥 Hoy ya la cumpliste: libre." : ""), 14);
        espacio();

        Button probar = new Button(this);
        probar.setText("Abrir la página de estudio");
        probar.setOnClickListener(v -> startActivity(
                new Intent(Intent.ACTION_VIEW, Uri.parse(Config.URL_ESTUDIO))));
        lista.addView(probar);
        espacio();

        texto("Diagnóstico (lo más nuevo arriba)", 16);
        TextView d = new TextView(this);
        d.setText(Diag.leer(this));
        d.setTextSize(12);
        d.setTypeface(android.graphics.Typeface.MONOSPACE);
        d.setTextIsSelectable(true);
        lista.addView(d);
        Button refrescar = new Button(this);
        refrescar.setText("Actualizar diagnóstico");
        refrescar.setOnClickListener(v -> dibujar());
        lista.addView(refrescar);
    }

    private void cambiarLimite(int d) {
        int n = Math.max(1, Math.min(60, Config.limiteMin(this) + d));
        prefs.edit().putInt(Config.KEY_LIMITE, n).apply();
        if (prefs.getBoolean(Config.KEY_ACTIVO, false) && tieneUsoDeApps(this)) VigiaService.iniciar(this);
        dibujar();
    }

    private void paso(boolean ok, String titulo, String detalle, View.OnClickListener accion) {
        texto((ok ? "✅ " : "⬜ ") + titulo, 18);
        texto(detalle, 14);
        if (!ok) {
            Button b = new Button(this);
            b.setText("Dar permiso");
            b.setOnClickListener(accion);
            lista.addView(b);
        }
        espacio();
    }

    private void texto(String s, int sp) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        lista.addView(t);
    }

    private void espacio() {
        View v = new View(this);
        v.setLayoutParams(new LinearLayout.LayoutParams(1, dp(14)));
        lista.addView(v);
    }

    private int dp(int x) {
        return Math.round(x * getResources().getDisplayMetrics().density);
    }

    static boolean tieneUsoDeApps(Context c) {
        AppOpsManager ops = (AppOpsManager) c.getSystemService(Context.APP_OPS_SERVICE);
        @SuppressWarnings("deprecation")
        int modo = ops.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS,
                Process.myUid(), c.getPackageName());
        return modo == AppOpsManager.MODE_ALLOWED;
    }
}
