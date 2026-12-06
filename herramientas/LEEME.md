# Simuladores (Node + jsdom) para probar estudiar/ sin navegador

Instalar: `npm i jsdom` en una carpeta cualquiera y correr con `NODE_PATH` apuntando a su node_modules.

- `node herramientas/sim42.js` → verifica que los ids de Lógica sean únicos y que no haya errores de carga.
- `node herramientas/sim61.js "Práctica · probar" "Feb" "Jul" "Dic" "1P" "2P"` → juega de punta a punta todas las tarjetas de los paquetes cuyo título empieza así. Debe decir «fallan 0».
- `PROG=/tmp/progreso.json node herramientas/sim48b.js` → carga el progreso real de Luca. Bajarlo antes con:
  `gh api "repos/Luca1196/Luca1196.github.io/contents/progreso.json?ref=datos" --jq .content | base64 -d > /tmp/progreso.json`

Correr los tres antes de cada push.

- `python3 herramientas/diagnostico.py /tmp/progreso.json` → señales de estancamiento (en qué ficha falla, conceptos que no mejoran, tarjetas falladas en varios días). Correrlo en cada «actualizá / dame feedback» y contarle a Luca cada ⚠ con su dato y una propuesta.
