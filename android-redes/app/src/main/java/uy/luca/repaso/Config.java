package uy.luca.repaso;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

final class Config {
    private Config() {}

    /** Página que se abre y archivo de progreso (rama datos) que se lee: se cambian desde la app (Luca, 18/12). */
    static final String KEY_URL = "urlEstudio";
    static final String KEY_ARCHIVO = "archivoProgreso";
    static final String URL_DEFECTO = "https://luca1196.github.io/prog4/";
    static final String ARCHIVO_DEFECTO = "prog4.json";

    static String urlEstudio(android.content.Context c) {
        return c.getSharedPreferences(PREFS, android.content.Context.MODE_PRIVATE).getString(KEY_URL, URL_DEFECTO);
    }

    static String archivoProgreso(android.content.Context c) {
        return c.getSharedPreferences(PREFS, android.content.Context.MODE_PRIVATE).getString(KEY_ARCHIVO, ARCHIVO_DEFECTO);
    }

    /** Minutos seguidos en redes antes de abrir la página de estudio. */
    /** Minutos seguidos en redes antes de interrumpir (se cambia desde la app). */
    static final int LIMITE_DEFECTO = 3;
    static final String KEY_LIMITE = "limiteMin";
    static final String KEY_ULTIMO_DISPARO = "ultimoDisparo";
    /** Hora del último «latido» del servicio de accesibilidad (cada 30 s mientras corre). */
    static final String KEY_LATIDO = "latido";

    static int limiteMin(android.content.Context c) {
        return c.getSharedPreferences(PREFS, android.content.Context.MODE_PRIVATE)
                .getInt(KEY_LIMITE, LIMITE_DEFECTO);
    }

    static long limiteMs(android.content.Context c) {
        return limiteMin(c) * 60 * 1000L;
    }

    /** Segundos fuera de las redes que se toleran sin reiniciar el contador. */
    static final long TOLERANCIA_MS = 20 * 1000L;

    /** TikTok, Instagram y X (incluye versiones Lite y regionales). */
    static final Set<String> REDES = new HashSet<>(Arrays.asList(
            "com.zhiliaoapp.musically",
            "com.zhiliaoapp.musically.go",
            "com.ss.android.ugc.trill",
            "com.ss.android.ugc.aweme",
            "com.instagram.android",
            "com.instagram.lite",
            "com.twitter.android"
    ));

    /** Archivo de sincronización de los sitios de estudio (rama datos del repo). */
    static final String API_DATOS = "https://api.github.com/repos/Luca1196/Luca1196.github.io/contents/";

    static final String PREFS = "repaso";
    static final String KEY_META_OK = "metaOk";
    static final String KEY_ACTIVO = "activo";
}
