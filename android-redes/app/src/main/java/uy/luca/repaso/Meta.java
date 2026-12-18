package uy.luca.repaso;

import android.content.Context;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Lee si la meta diaria ya está cumplida. PROTOCOLO común a todos los sitios de estudio (Luca, 18/12; está en el skill
 * practica-tipo-duolingo): en la raíz del archivo de sincronización, metaCumplida = {"AAAA-MM-DD": 1}, con el DÍA DE
 * ESTUDIO, que cambia a las 4:00. Respaldo para el formato viejo de /estudiar: keys.sw1 → mt.rd[día].
 */
final class Meta {
    private Meta() {}

    /** Día de estudio: cambia a las 4:00 (Luca, 18/12). */
    static String hoy() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date(System.currentTimeMillis() - 4 * 3600 * 1000L));
    }

    /** Lo ya confirmado hoy (sin red). */
    static boolean cumplidaGuardada(Context c) {
        return hoy().equals(c.getSharedPreferences(Config.PREFS, Context.MODE_PRIVATE)
                .getString(Config.KEY_META_OK, ""));
    }

    /**
     * Consulta GitHub (bloqueante: llamar fuera del hilo principal).
     * Sin conexión o con error devuelve false: ante la duda, interrumpe.
     */
    static boolean cumplidaHoy(Context c) {
        if (cumplidaGuardada(c)) return true;
        HttpURLConnection con = null;
        try {
            con = (HttpURLConnection) new URL(Config.API_DATOS + Config.archivoProgreso(c) + "?ref=datos&t=" + System.currentTimeMillis())
                    .openConnection();
            con.setRequestProperty("Accept", "application/vnd.github.raw+json");
            con.setUseCaches(false);
            con.setConnectTimeout(8000);
            con.setReadTimeout(15000);
            if (con.getResponseCode() != 200) return false;
            InputStream in = con.getInputStream();
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            JSONObject raiz = new JSONObject(out.toString("UTF-8"));
            String h = hoy();
            JSONObject mc = raiz.optJSONObject("metaCumplida");
            boolean ok = mc != null && mc.has(h);
            if (!ok && raiz.optJSONObject("keys") != null && raiz.getJSONObject("keys").optJSONObject("sw1") != null) {
                JSONObject sw1 = new JSONObject(raiz.getJSONObject("keys").getJSONObject("sw1").getString("d"));
                JSONObject rd = sw1.optJSONObject("mt") == null ? null : sw1.getJSONObject("mt").optJSONObject("rd");
                ok = rd != null && rd.has(h);
            }
            if (ok) {
                c.getSharedPreferences(Config.PREFS, Context.MODE_PRIVATE).edit()
                        .putString(Config.KEY_META_OK, h).apply();
            }
            return ok;
        } catch (Exception e) {
            return false;
        } finally {
            if (con != null) con.disconnect();
        }
    }
}
