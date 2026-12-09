package uy.luca.repaso;

import android.content.Context;
import android.content.SharedPreferences;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/** Registro corto (últimas 25 líneas) para ver en la app qué detectó el servicio. */
final class Diag {
    private Diag() {}
    private static final String KEY = "diag";
    private static final int MAX = 25;

    static synchronized void anotar(Context c, String txt, long cuando) {
        SharedPreferences p = c.getSharedPreferences(Config.PREFS, Context.MODE_PRIVATE);
        String linea = new SimpleDateFormat("dd/MM HH:mm:ss", Locale.US).format(new Date(cuando)) + "  " + txt;
        String[] viejas = p.getString(KEY, "").split("\n");
        StringBuilder sb = new StringBuilder(linea);
        for (int i = 0; i < viejas.length && i < MAX - 1; i++) {
            if (!viejas[i].isEmpty()) sb.append('\n').append(viejas[i]);
        }
        p.edit().putString(KEY, sb.toString()).apply();
    }

    static String leer(Context c) {
        String s = c.getSharedPreferences(Config.PREFS, Context.MODE_PRIVATE).getString(KEY, "");
        return s.isEmpty() ? "(todavía nada)" : s;
    }
}
