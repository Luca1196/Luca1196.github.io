# /prog4

App de estudio de Programación 4, código nuevo (17/12/2026). Método: skill `practica-tipo-duolingo`. No usa nada de `/estudiar`.

| Archivo | Qué decide |
|---|---|
| `js/base.js` | Cómo se declara un patrón y una instancia, temas, fechas, azar con semilla |
| `js/cola.js` | Cajas, meta, racha y qué tarjeta sale |
| `js/dibujo.js` | Mensaje de comunicación, clases, DSS, código |
| `js/tarjeta.js` | Cómo se ve y se responde una tarjeta |
| `js/sync.js` | Rama `datos`, archivo `prog4.json` |
| `patrones/<tema>.js` | Las tarjetas. Salen de `herramientas/prog4/tablas/`, ya revisadas por Luca |

Para sumar un tema: tabla → `controlar.py tabla` → Luca la corrige → `patrones/<tema>.js` → `<script>` en `index.html` antes de `sync.js`.

Antes de publicar: `python3 herramientas/prog4/probar.py --mazo mazo.jsonl` y `controlar.py mazo mazo.jsonl`.
