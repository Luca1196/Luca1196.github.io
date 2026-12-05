package uy.luca.repaso;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Vuelve a activar la vigilancia al reiniciar el celular o actualizar la app. */
public class InicioReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent intent) {
        boolean activo = c.getSharedPreferences(Config.PREFS, Context.MODE_PRIVATE)
                .getBoolean(Config.KEY_ACTIVO, false);
        if (activo && MainActivity.tieneUsoDeApps(c)) {
            VigiaService.iniciar(c);
        }
    }
}
