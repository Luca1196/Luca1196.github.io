package uy.luca.repaso;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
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

        boolean acc = accesibilidadActiva(this);
        boolean notif = Build.VERSION.SDK_INT < 33
                || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;

        paso(acc, "1. Accesibilidad", "Ajustes → Accesibilidad → Repaso redes → activar. "
                + "Si aparece bloqueado: Apps → Repaso redes → ⋮ → Permitir ajustes restringidos.", v ->
                startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)));
        paso(notif, "2. Notificaciones", "Para la cuenta regresiva.", v ->
                requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1));
        espacio();

        boolean activo = prefs.getBoolean(Config.KEY_ACTIVO, true);
        Button interruptor = new Button(this);
        interruptor.setText(activo ? "Pausar" : "Reanudar");
        interruptor.setOnClickListener(v -> {
            prefs.edit().putBoolean(Config.KEY_ACTIVO, !prefs.getBoolean(Config.KEY_ACTIVO, true)).apply();
            dibujar();
        });
        lista.addView(interruptor);
        long latido = prefs.getLong(Config.KEY_LATIDO, 0);
        long hace = (System.currentTimeMillis() - latido) / 1000;
        boolean corriendo = acc && latido > 0 && hace < 90;
        if (!acc) texto("Falta el paso 1", 16);
        else if (!corriendo) {
            texto("⚠️ El sistema detuvo el servicio"
                    + (latido > 0 ? " (última señal hace " + (hace < 3600 ? hace / 60 + " min" : hace / 3600 + " h") + ")" : "")
                    + ". En Accesibilidad, desactivá y volvé a activar Repaso redes.", 16);
            Button reactivar = new Button(this);
            reactivar.setText("Ir a Accesibilidad");
            reactivar.setOnClickListener(v -> startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)));
            lista.addView(reactivar);
        } else texto(activo ? "✅ Activa y funcionando" : "⏸ En pausa", 16);
        texto("Si la meta diaria ya está cumplida, no te interrumpe hasta las 4:00 del día siguiente."
                + (Meta.cumplidaGuardada(this) ? "\n🔥 Hoy ya la cumpliste: libre." : ""), 14);
        espacio();

        Button probar = new Button(this);
        probar.setText("Abrir la página de estudio");
        probar.setOnClickListener(v -> startActivity(
                new Intent(Intent.ACTION_VIEW, Uri.parse(Config.urlEstudio(this)))));
        lista.addView(probar);
        espacio();

        texto("Página de estudio (la que se abre)", 16);
        android.widget.EditText url = campo(Config.urlEstudio(this));
        texto("Archivo de progreso en la rama datos (de ahí lee la meta)", 16);
        android.widget.EditText archivo = campo(Config.archivoProgreso(this));
        Button guardar = new Button(this);
        guardar.setText("Guardar enlace y archivo");
        guardar.setOnClickListener(v -> {
            String u = url.getText().toString().trim(), f = archivo.getText().toString().trim();
            prefs.edit().putString(Config.KEY_URL, u.isEmpty() ? Config.URL_DEFECTO : u)
                    .putString(Config.KEY_ARCHIVO, f.isEmpty() ? Config.ARCHIVO_DEFECTO : f)
                    .remove(Config.KEY_META_OK).apply(); // la meta se vuelve a consultar en el archivo nuevo
            android.widget.Toast.makeText(this, "Guardado", android.widget.Toast.LENGTH_SHORT).show();
            dibujar();
        });
        lista.addView(guardar);
        espacio();

        texto("Diagnóstico (lo más nuevo arriba)", 16);
        TextView d = new TextView(this);
        d.setText(Diag.leer(this));
        d.setTextSize(12);
        d.setTypeface(android.graphics.Typeface.MONOSPACE);
        d.setTextIsSelectable(true);
        lista.addView(d);
        Button refrescar = new Button(this);
        refrescar.setText("Actualizar diagnóstico (" + new java.text.SimpleDateFormat("HH:mm:ss",
                java.util.Locale.US).format(new java.util.Date()) + ")");
        refrescar.setOnClickListener(v -> dibujar());
        lista.addView(refrescar);
    }

    private android.widget.EditText campo(String valor) {
        android.widget.EditText e = new android.widget.EditText(this);
        e.setText(valor);
        e.setSingleLine(true);
        e.setTextSize(14);
        lista.addView(e);
        return e;
    }

    private void cambiarLimite(int d) {
        int n = Math.max(1, Math.min(60, Config.limiteMin(this) + d));
        prefs.edit().putInt(Config.KEY_LIMITE, n).apply();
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

    static boolean accesibilidadActiva(Context c) {
        String s = Settings.Secure.getString(c.getContentResolver(),
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
        return s != null && s.contains(c.getPackageName() + "/");
    }
}
