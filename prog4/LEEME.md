# /prog4

App de estudio de Programación 4, código nuevo (17/12/2026). Método: skill `practica-tipo-duolingo`. No usa nada de `/estudiar`.

| Archivo | Qué decide |
|---|---|
| `js/base.js` | Cómo se declara un patrón y una instancia, temas, fechas, azar con semilla |
| `js/cola.js` | Cajas, meta, racha y qué tarjeta sale |
| `js/uml.js` | Dibuja el UML de verdad: cajas con compartimentos, + y -, multiplicidades en cada punta, punteada, flechas y herencia. También los dibujos chicos de las opciones |
| `js/dibujo.js` | Mensaje de comunicación, clases, DSS, código |
| `js/tarjeta.js` | Cómo se ve y se responde una tarjeta |
| `patrones/2a-ejercicios.js` | Datos de los 14 ejercicios de comunicación completos (167 mensajes): letra, diagramas y una línea por mensaje |
| `js/ejercicio.js` | Motor de esos ejercicios: parte cada mensaje en ideas (una pantalla cada una), los sigue en orden hasta el final, repite adentro lo fallado y en los repasos pide el mensaje completo |
| `js/arboles.js` | Las secciones (Practicar, Árbol de progreso, Árbol de decisiones, Errores) y el dibujo de los dos árboles |
| `js/errores.js` | Sección Errores: estadística por día y por tema, lo más flojo, confusiones repetidas, historial y «Copiar para Claude» |
| `patrones/cadenas.js` | Cada ejercicio de examen como cadena de paquetes unidos por decisiones: tarjetas «¿qué paquete sigue?» |
| `patrones/paquetes.js` | Paquetes que se repiten entre ejercicios (sumar, filtrar, niveles, delegar, crear, baja, singleton): ¿qué sigue?, ¿qué falta?, ¿qué está mal? |
| `patrones/arbol.js` | El árbol de decisiones (condición → método → tarjeta) y el nombre corto de cada tarjeta. Un patrón nuevo lleva su nombre; si es de tipo «camino», también su rama |
| `js/sync.js` | Rama `datos`, archivo `prog4.json` |
| `patrones/<tema>.js` | Las tarjetas (379). Cada patrón declara qué decide, qué varía, sus trampas y de dónde sale |

Se arma todo el proyecto de una y después se retoca (Luca, 17/12). Para retocar: se cambia el patrón en `patrones/<tema>.js`, se sube el `?v=` en `index.html` y se regenera la tabla con `probar.py --tabla herramientas/prog4/tabla.csv`. La tabla se exporta, no se edita.

Antes de publicar: `python3 herramientas/prog4/probar.py --mazo mazo.jsonl` y `controlar.py mazo mazo.jsonl`.
