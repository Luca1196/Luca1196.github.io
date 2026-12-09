package uy.luca.repaso;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

final class Config {
    private Config() {}

    static final String URL_ESTUDIO = "https://luca1196.github.io/estudiar/";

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

    /** Progreso sincronizado por /estudiar (rama datos). sw1.mt.rd[día] = 1 cuando se cumplió la meta. */
    static final String URL_PROGRESO =
            "https://api.github.com/repos/Luca1196/Luca1196.github.io/contents/progreso.json?ref=datos";

    static final String PREFS = "repaso";
    static final String KEY_META_OK = "metaOk";
    static final String KEY_ACTIVO = "activo";
}
