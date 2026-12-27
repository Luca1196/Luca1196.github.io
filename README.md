# Juegos de astronomía

Sitio: https://luca1196.github.io

- `index.html`, `estilo.css`, `menu.js`: el menú. Se arma solo a partir de `juegos.json`.
- Cada juego vive en su propia carpeta, con su `index.html`:
  - `exoplanetas/`: Sistemas Exoplanetas (contra bots). `estilo.css` y `js/` (datos, motor, bots, interfaz).
  - `astrofisica/`: repaso de astrofísica con repetición espaciada.
  - `preguntados/`: Ruleta OUA, preguntas estilo Preguntados para la 1ª etapa de la Olimpíada Uruguaya de Astronomía.
    `js/preguntas.js` (temas, teórico y banco), `js/azar.js` (semilla y códigos VS), `js/juego.js` (interfaz).
    El banco mezcla preguntas reales de las 1ª etapas OUA 2021-2025 (con `fuente`) y preguntas propias que cubren los subtemas del programa de Astronomía 1° EMS (2026) dentro de los temas de la OUA, sin ejercicios con cuentas (esas están en `js/preguntas-con-cuentas.js`, que no se carga); la opción «Solo preguntas de pruebas OUA» usa solo las reales.
    `js/progreso.js`: modo Aprendizaje (en la interfaz; antes «Progreso»), árbol tipo Duolingo (concepto por sección del teórico → repaso del tema → prueba estilo OUA → simulacro), con el mismo banco. Toda sección nueva del teórico va en `ORDEN_TEORIA`. Dentro de los bloques de concepto se intercala una pregunta vieja «🔁 Para repasar» cada (meta diaria − 1) preguntas, elegida por repetición espaciada (intervalos 0/1/3/7/16/35 días según aciertos seguidos). Desde el 16/12/2026 (DESDE_REGLAS_ESTRICTAS) un bloque se aprueba solo con el 100 % al primer intento, la fallada no vuelve en el mismo bloque y el resumen es una pista cerrada que, si se abre, anula ese acierto; el primero va tras n−1 preguntas, así con meta 1 se hace 1 repaso + 1 nueva. Botón «Repaso del día» con las vencidas; si ya no queda nada por aprender, 1 repaso alcanza para la meta.
    `teorico/`: el teórico en su propia página (/preguntados/teorico), con enlace por sección (#tema-seccion); usa los mismos datos que el juego.
    Para sumar preguntas: agregarlas **al final** de su tema en `preguntas.js` (la primera opción es la correcta). Cambiar el banco cambia lo que genera un código VS: si se reordena o se borra algo, subir `VERSION_BANCO`.
  - `sistema-solar/`: Sistema Solar a escala sobre el mapa de Montevideo, con las órbitas como bandas de perihelio a afelio.
    `mapa.json` (costa y barrios), `calles.json` (calles) y `lugares.json` (`[tipo, nombre, x, y, fuera]`, con `fuera` = 1 si no es de Montevideo: liceos, colegios, facultades, FING y planetario), `zonas.json` (manchas urbanas y ciudades de Uruguay), `rutas.json` (rutas del país y calles fuera de Montevideo) y `mundo.json` (contorno para la vista desde el espacio, con la nube de Oort y Próxima Centauri). Coordenadas en 1e-5 grados desde lat -34.9, lon -56.17.
    Datos: Intendencia de Montevideo, INE, AGESIC, Natural Earth, DGES y © colaboradores de OpenStreetMap (ODbL).
  - `estudiar/`: herramienta de estudio personal (Prog4 y Lógica). No está en `juegos.json`, por eso no aparece en el menú; se entra con `/estudiar`. Lleva `noindex`.

## Agregar un juego
1. Crea una carpeta nueva con su `index.html`.
2. Agrega una entrada en `juegos.json` (carpeta, título, descripción, tipo, icono).

Desarrollado por Luca Sallé en el Observatorio Astronómico de Montevideo.
