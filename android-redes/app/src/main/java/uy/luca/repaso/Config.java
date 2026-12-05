package uy.luca.repaso;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

final class Config {
    private Config() {}

    static final String URL_ESTUDIO = "https://luca1196.github.io/estudiar/";

    /** Minutos seguidos en redes antes de abrir la página de estudio. */
    static final int LIMITE_MIN = 3;
    static final long LIMITE_MS = LIMITE_MIN * 60 * 1000L;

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
