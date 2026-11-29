// ═════════ Teórico desarrollado, nivel libro de texto (pedido de Luca, 28/11) ═════════
// Cada sección del teórico tiene dos capas:
//   - s.texto: el resumen corto («En pocas palabras»). Se usa en las tarjetas de pregunta y en los errores.
//   - s.desarrollo: la explicación completa para estudiar el curso (tablas y diagramas primero; texto propio).
//     Se lee en la pantalla Teórico y en la tarjeta de lectura con la que empieza cada concepto del árbol.
// Estándar de contenidos: el temario de la 1ª prueba de la OUA (vigente desde 2024), sus pruebas 2021–2025 y el
// Manual de astronomía (Santillana, Biblioteca País). El texto es propio: no se copia el libro.
// Las claves son "tema:sección" con los mismos id de preguntas.js (no renombrarlos: de ellos dependen el árbol y el progreso).
// Cajas: <p class="clave"> idea clave · <p class="uy"> cómo se ve desde Uruguay · <table class="teo-tabla"> · <figure class="teo-fig">.

const DESARROLLO = {};
function des(tema, sec, html) { DESARROLLO[tema + ":" + sec] = html; }

// ═════════════════════ CIELO A SIMPLE VISTA Y CON TELESCOPIOS ═════════════════════

des("cielo", "constelaciones", `
<p>Mirando el cielo nocturno, las personas de todas las épocas agruparon las estrellas brillantes en figuras: las <b>constelaciones</b>. Sirven para orientarse en el cielo, para nombrar estrellas y para ubicar cualquier otro objeto («Júpiter está en Leo»).</p>
<h5>Constelación, asterismo y región del cielo</h5>
<p>En 1922 la Unión Astronómica Internacional (UAI) fijó una lista oficial de <b>88 constelaciones</b>, y en 1930 trazó sus límites. Desde entonces una constelación no es solo un dibujo: es una <b>región del cielo</b> con bordes definidos, como un país en un mapa, y todo punto del cielo pertenece a exactamente una de ellas. Un <b>asterismo</b> es un dibujo conocido que no es una constelación oficial: las Tres Marías (parte de Orión) o la «Falsa Cruz» (formada por estrellas de Vela y Carina) son asterismos.</p>
<h5>Las estrellas de una constelación no están juntas</h5>
<p>Vemos el cielo como si todas las estrellas estuvieran pegadas en una cúpula, pero están a distancias muy distintas. Dos estrellas vecinas en una constelación pueden estar una a 20 años luz y otra a 1000. Si mirásemos desde otro lugar de la galaxia, las figuras serían otras. Una constelación es un efecto de <b>perspectiva</b>, no un grupo físico de estrellas.</p>
<table class="teo-tabla"><tr><th>Constelación</th><th>Estrellas a reconocer</th><th>Cuándo se ve alta desde Uruguay al anochecer</th></tr>
<tr><td>Orión</td><td>Betelgeuse (rojiza), Rigel (azulada), las Tres Marías: Alnitak, Alnilam, Mintaka</td><td>Verano</td></tr>
<tr><td>Can Mayor</td><td>Sirio, la estrella más brillante de la noche</td><td>Verano</td></tr>
<tr><td>Escorpión</td><td>Antares, roja, el «corazón»</td><td>Invierno</td></tr>
<tr><td>Cruz del Sur</td><td>Acrux (pie), Gacrux (cabeza), Mimosa</td><td>Todo el año (circumpolar en Montevideo), más alta en otoño</td></tr>
<tr><td>Centauro</td><td>Alfa y Beta Centauri, los «punteros» de la Cruz</td><td>Otoño e invierno</td></tr>
<tr><td>Carina / Eridano</td><td>Canopus (2.ª más brillante) / Achernar</td><td>Verano / primavera</td></tr></table>
<p class="clave">💡 Constelación = región oficial del cielo (hay 88). Sus estrellas solo parecen juntas: están a distancias muy distintas.</p>`);

des("cielo", "cultural", `
<p>La lista oficial de constelaciones es una herencia sobre todo europea, pero cada cultura armó su propio cielo, con figuras e historias que servían para medir el tiempo, orientarse y transmitir conocimientos.</p>
<h5>De dónde vienen las constelaciones oficiales</h5>
<table class="teo-tabla"><tr><th>Origen</th><th>Ejemplos</th></tr>
<tr><td>Mesopotamia y Grecia: <b>48 constelaciones</b> listadas por Ptolomeo (siglo II)</td><td>Orión, Escorpión, las 12 del zodíaco, Centauro</td></tr>
<tr><td>Navegantes y astrónomos europeos de los siglos XVI–XVIII, para el cielo austral que no se ve desde Europa</td><td>Tucán, Pavo, Grulla; Lacaille les puso nombres de instrumentos: Telescopio, Microscopio, Compás, Octante</td></tr></table>
<h5>Otros cielos</h5>
<p>Los pueblos andinos y los aborígenes australianos reconocían también <b>constelaciones oscuras</b>: figuras formadas por las nubes de polvo que manchan la Vía Láctea. Para los incas, una llama recorre la Vía Láctea y sus ojos brillantes son Alfa y Beta Centauri; para los aborígenes australianos, la cabeza de un emú es el Saco de Carbón, junto a la Cruz del Sur. Las <b>Pléyades</b> marcaban calendarios agrícolas y el año nuevo en culturas de todo el mundo, desde los andes hasta Nueva Zelanda.</p>
<p>Los mitos también explican el cielo. Para los griegos, Orión murió por la picadura del Escorpión, y por eso fueron puestos en lados <b>opuestos</b> del cielo: están separados unos 180°, de modo que cuando Orión se pone, el Escorpión sale, y nunca se ven altos al mismo tiempo.</p>
<p class="uy">🇺🇾 En el territorio de Uruguay hay estudios de arqueoastronomía sobre la orientación de construcciones prehispánicas (como los «cerritos de indios»), y la astronomía de los guaraníes y charrúas es parte del patrimonio regional.</p>
<p class="clave">💡 Cada cultura arma su cielo. Las constelaciones australes oficiales son modernas (siglos XVI–XVIII); los pueblos del sur también vieron figuras en las manchas oscuras de la Vía Láctea.</p>`);

des("cielo", "zodiaco", `
<p>Durante el año, el Sol recorre una línea del cielo llamada <b>eclíptica</b> (ver «Estaciones»). La Luna y los planetas también se mueven siempre cerca de ella, porque sus órbitas están casi en el mismo plano que la órbita de la Tierra: el Sistema Solar es casi plano. La franja de unos 8° a cada lado de la eclíptica es el <b>zodíaco</b> («círculo de animales», en griego).</p>
<p>Los astrónomos de la Antigüedad dividieron esa franja en <b>12 partes de 30°</b>, una por mes, cada una asociada a la constelación que estaba allí: Aries, Tauro, Géminis, Cáncer, Leo, Virgo, Libra, Escorpio, Sagitario, Capricornio, Acuario y Piscis.</p>
<h5>Constelaciones y signos no son lo mismo</h5>
<table class="teo-tabla"><tr><th></th><th>Constelaciones del zodíaco</th><th>Signos astrológicos</th></tr>
<tr><td>Qué son</td><td>Regiones reales del cielo, de tamaños distintos</td><td>12 sectores iguales de 30° fijados hace unos 2000 años</td></tr>
<tr><td>Cuántas</td><td>13: la eclíptica también cruza <b>Ofiuco</b></td><td>12</td></tr>
<tr><td>Fechas</td><td>Cambian lentamente por la precesión</td><td>Fijas: hoy están corridas casi una constelación</td></tr></table>
<p class="clave">💡 El zodíaco es la franja del cielo por donde se mueven el Sol, la Luna y los planetas. Los «signos» son una convención antigua que ya no coincide con el cielo real.</p>`);

des("cielo", "magnitud", `
<p>El brillo con que vemos un astro se mide con la <b>magnitud aparente</b> (m). Es una escala «al revés»: cuanto <b>menor</b> el número, <b>más brillante</b> el astro. Puede ser negativa para los objetos más brillantes.</p>
<figure class="teo-fig"><svg viewBox="0 0 340 92" role="img" aria-label="Escala de magnitudes">
<defs><linearGradient id="gmag" x1="0" x2="1"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#1b2152"/></linearGradient></defs>
<rect x="10" y="30" width="320" height="14" rx="7" fill="url(#gmag)"/>
<g font-size="9" fill="#dfe3ff" text-anchor="middle">
<text x="10" y="22">−27</text><text x="10" y="62">Sol</text>
<text x="85" y="22">−12,7</text><text x="85" y="62">Luna llena</text>
<text x="150" y="22">−4,6</text><text x="150" y="62">Venus</text>
<text x="190" y="22">−1,5</text><text x="190" y="62">Sirio</text>
<text x="245" y="22">+6</text><text x="245" y="62">límite del ojo</text>
<text x="326" y="22">+30</text><text x="296" y="74">telescopios</text></g>
<text x="170" y="90" font-size="9" fill="#aab2e6" text-anchor="middle">más brillante ←      → más débil (escala no proporcional)</text></svg>
<figcaption>Magnitudes aparentes de algunos objetos.</figcaption></figure>
<h5>Cómo funciona la escala</h5>
<p>Cada magnitud equivale a un factor de unas <b>2,512 veces</b> en brillo, y 5 magnitudes equivalen exactamente a un factor <b>100</b>. Una estrella de magnitud 1 es 100 veces más brillante que una de magnitud 6; una de magnitud 2 es unas 6,3 veces (2,512²) más brillante que una de magnitud 4.</p>
<table class="teo-tabla"><tr><th>Diferencia de magnitud</th><th>1</th><th>2</th><th>3</th><th>5</th><th>10</th></tr>
<tr><td>Razón de brillos</td><td>2,5</td><td>6,3</td><td>16</td><td>100</td><td>10 000</td></tr></table>
<p>El brillo aparente depende de cuánta luz emite el astro <b>y</b> de su distancia: una estrella muy luminosa y lejana puede verse más débil que una modesta y cercana. Por eso el brillo aparente no dice, por sí solo, ni el tamaño ni la distancia.</p>
<p class="clave">💡 Menor magnitud = más brillante. 5 magnitudes = factor 100. A simple vista se llega a magnitud 6.</p>`);

des("cielo", "historiamag", `
<p>La escala de magnitudes es una de las herramientas más antiguas de la astronomía. En el siglo II a. C., el griego <b>Hiparco</b> armó un catálogo de estrellas y las clasificó por brillo en seis grupos: las más brillantes eran de «primera magnitud» (primera importancia) y las apenas visibles, de «sexta». Por eso la escala quedó invertida: un número mayor significa una estrella más débil.</p>
<p>En 1856 el inglés <b>Norman Pogson</b> notó que el ojo percibe el brillo de forma aproximadamente logarítmica y definió la escala con precisión: una diferencia de 5 magnitudes es un factor 100 en brillo. Así la escala se pudo extender hacia los objetos más brillantes (magnitudes negativas) y hacia los más débiles, invisibles sin instrumentos.</p>
<table class="teo-tabla"><tr><th>Instrumento</th><th>Magnitud límite aproximada</th></tr>
<tr><td>Ojo, en una ciudad</td><td>2 a 4</td></tr>
<tr><td>Ojo, cielo oscuro de campo</td><td>6</td></tr>
<tr><td>Binoculares</td><td>9 a 10</td></tr>
<tr><td>Telescopio de aficionado (20 cm)</td><td>13 a 14</td></tr>
<tr><td>Grandes telescopios y Hubble</td><td>hasta 30</td></tr></table>
<p class="clave">💡 Hiparco clasificó las estrellas en 6 magnitudes (1.ª = las más brillantes). Pogson fijó que 5 magnitudes = factor 100. Los instrumentos permiten llegar a magnitudes mucho mayores (objetos más débiles).</p>`);

des("cielo", "estrellas", `
<h5>Color y temperatura</h5>
<p>Las estrellas no son todas blancas: con atención se ven <b>colores</b>. El color indica la <b>temperatura de su superficie</b>, como pasa con un metal que se calienta: primero brilla rojo, después amarillo y al final blanco azulado.</p>
<table class="teo-tabla"><tr><th>Color</th><th>Temperatura superficial</th><th>Ejemplos</th></tr>
<tr><td>Azulado</td><td>más de 10 000 K</td><td>Rigel, las Pléyades</td></tr>
<tr><td>Blanco</td><td>unos 7500–10 000 K</td><td>Sirio, Vega</td></tr>
<tr><td>Amarillo</td><td>unos 5000–6000 K</td><td>el Sol, Alfa Centauri</td></tr>
<tr><td>Anaranjado-rojizo</td><td>menos de 4000 K</td><td>Antares, Betelgeuse</td></tr></table>
<h5>Por qué titilan</h5>
<p>Las estrellas están tan lejos que su luz nos llega como desde un punto. Al cruzar la atmósfera, la turbulencia del aire desvía ese rayo constantemente y la estrella parece temblar y cambiar de brillo y color: <b>titila</b>. Cerca del horizonte, donde la luz atraviesa más aire, titila más. Los planetas se ven como pequeños discos y las desviaciones se compensan entre sí: titilan menos. En el espacio, fuera de la atmósfera, las estrellas no titilan.</p>
<h5>Por qué de día no se ven</h5>
<p>Las estrellas siguen en el cielo durante el día, pero la atmósfera <b>dispersa</b> la luz del Sol (sobre todo la azul) y el cielo entero se vuelve brillante, tapando la luz débil de las estrellas. En un eclipse total de Sol, al apagarse esa luz, aparecen las estrellas más brillantes.</p>
<p class="clave">💡 Rojizas = frías, azuladas = calientes. Titilan por la turbulencia del aire. De día están, pero el cielo brillante las tapa.</p>`);

des("cielo", "planetas", `
<p>A simple vista se ven cinco planetas: <b>Mercurio, Venus, Marte, Júpiter y Saturno</b>, conocidos desde la Antigüedad. Urano está justo en el límite de visibilidad (magnitud 5,7) y Neptuno solo se ve con instrumentos.</p>
<h5>Cómo distinguir un planeta de una estrella</h5>
<table class="teo-tabla"><tr><th></th><th>Planeta</th><th>Estrella</th></tr>
<tr><td>Posición</td><td>Se desplaza entre las estrellas con el paso de los días («planeta» = errante)</td><td>Fija respecto a las demás</td></tr>
<tr><td>Dónde aparece</td><td>Siempre cerca de la eclíptica (en el zodíaco)</td><td>En cualquier parte del cielo</td></tr>
<tr><td>Titileo</td><td>Poco: se ve como un pequeño disco</td><td>Más: se ve como un punto</td></tr>
<tr><td>Luz</td><td>Refleja la del Sol</td><td>Propia</td></tr></table>
<h5>Planetas interiores y exteriores</h5>
<p><b>Mercurio y Venus</b> orbitan más cerca del Sol que la Tierra. Vistos desde aquí, nunca se alejan mucho del Sol en el cielo (Mercurio, hasta unos 28°; Venus, hasta unos 47°): solo se ven <b>al atardecer, hacia el oeste</b>, o <b>al amanecer, hacia el este</b>, y nunca a medianoche. Venus es el «lucero» de la tarde o de la mañana y, después del Sol y la Luna, el astro más brillante del cielo. Los planetas exteriores (Marte, Júpiter, Saturno) pueden verse a cualquier hora de la noche y, cuando están opuestos al Sol, se ven toda la noche y más brillantes.</p>
<p class="clave">💡 Cinco planetas a simple vista. Se mueven entre las estrellas, cerca de la eclíptica, y titilan poco. Mercurio y Venus solo al amanecer o al atardecer.</p>`);

des("cielo", "satelites", `
<p>Además de los astros, en el cielo nocturno se ven objetos fabricados por las personas. Hay miles de <b>satélites artificiales</b> orbitando la Tierra, y muchos se ven a simple vista.</p>
<h5>Cómo reconocer un satélite</h5>
<p>Un satélite se ve como un punto que cruza el cielo en unos pocos minutos, a velocidad constante y <b>sin parpadear</b>. No tiene luz propia: brilla porque <b>refleja la luz del Sol</b>. Por eso se ven sobre todo en la primera hora después del atardecer y antes del amanecer: el suelo ya está a oscuras, pero el satélite, a cientos de kilómetros de altura, todavía recibe sol. Si en su recorrido entra en la <b>sombra de la Tierra</b>, se apaga de golpe en medio del cielo. Pasada la medianoche, la mayoría está dentro de esa sombra.</p>
<table class="teo-tabla"><tr><th>Lo que se ve</th><th>Cómo se distingue</th></tr>
<tr><td>Satélite</td><td>Punto que cruza en minutos, luz constante, sin colores</td></tr>
<tr><td>Avión</td><td>Luces de colores que parpadean; a veces se oye</td></tr>
<tr><td>Meteoro («estrella fugaz»)</td><td>Rayo de luz que dura menos de un segundo</td></tr>
<tr><td>Planeta</td><td>No se mueve a simple vista en minutos</td></tr></table>
<h5>La Estación Espacial Internacional</h5>
<p>La ISS es un laboratorio construido entre varias agencias espaciales, donde viven astronautas. Orbita a unos <b>400 km</b> de altura, a unos 28 000 km/h, y da una vuelta a la Tierra cada <b>90 minutos</b>. Con sus enormes paneles solares es uno de los objetos más brillantes del cielo nocturno. Los satélites <b>Starlink</b> recién lanzados se ven como un «tren» de puntos en fila.</p>
<p class="clave">💡 Los satélites brillan con luz solar reflejada: se ven al anochecer o antes del amanecer, y se apagan al entrar en la sombra de la Tierra.</p>`);

des("cielo", "objetos", `
<p>Además de estrellas sueltas y planetas, en el cielo hay objetos difusos o agrupados, llamados objetos de <b>cielo profundo</b>. Varios se ven a simple vista desde un lugar oscuro.</p>
<table class="teo-tabla"><tr><th>Tipo</th><th>Qué es</th><th>Ejemplo visible desde Uruguay</th></tr>
<tr><td>Cúmulo abierto</td><td>Grupo de decenas a cientos de estrellas jóvenes nacidas juntas</td><td>Las Pléyades (en Tauro)</td></tr>
<tr><td>Cúmulo globular</td><td>Esfera de cientos de miles de estrellas viejas</td><td>Omega Centauri, 47 Tucanae</td></tr>
<tr><td>Nebulosa de emisión</td><td>Nube de gas donde nacen estrellas, iluminada por ellas</td><td>Nebulosa de Orión</td></tr>
<tr><td>Nebulosa oscura</td><td>Nube de polvo que tapa las estrellas de atrás</td><td>El Saco de Carbón</td></tr>
<tr><td>Galaxia</td><td>Sistema de miles de millones de estrellas, fuera de la Vía Láctea</td><td>Nubes de Magallanes; Andrómeda (débil, baja)</td></tr></table>
<p>La <b>Vía Láctea</b> es la franja blanquecina que cruza el cielo en noches oscuras y sin Luna. Es nuestra propia galaxia vista desde adentro: como el Sol está dentro de un disco de estrellas, en la dirección del disco vemos muchísimas estrellas lejanas que se funden en un resplandor.</p>
<p>Las <b>Nubes de Magallanes</b>, la Grande y la Pequeña, parecen nubecitas separadas de la Vía Láctea. Son dos <b>galaxias satélites</b> de la nuestra, a unos 160 000 y 200 000 años luz. Están cerca del polo sur celeste, así que desde el hemisferio sur se ven bien y desde el norte casi no.</p>
<p class="clave">💡 Cúmulos (abiertos, jóvenes; globulares, viejos), nebulosas (de gas o de polvo) y galaxias. La Vía Láctea es el disco de nuestra galaxia visto desde adentro.</p>`);

des("cielo", "galaxia", `
<p>Todas las estrellas que vemos a simple vista pertenecen a una misma galaxia, la <b>Vía Láctea</b>. Es una galaxia <b>espiral barrada</b> con unos cientos de miles de millones de estrellas, gas y polvo.</p>
<figure class="teo-fig"><svg viewBox="0 0 320 150" role="img" aria-label="Estructura de la Vía Láctea">
<g transform="translate(80,75)"><circle r="62" fill="none" stroke="#4a5296" stroke-dasharray="3 4"/>
<circle r="50" fill="#9aa6ff" opacity=".08"/><path d="M14 0 Q20 -22 0 -32 Q-30 -40 -48 -14 M-14 0 Q-20 22 0 32 Q30 40 48 14 M0 -6 Q-24 -10 -30 14 Q-30 38 -8 50 M0 6 Q24 10 30 -14 Q30 -38 8 -50" stroke="#9aa6ff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
<rect x="-14" y="-5" width="28" height="10" rx="5" fill="#ffe08a"/><circle cx="30" cy="22" r="3.5" fill="#ffc83d"/>
<text x="34" y="34" font-size="9" fill="#ffc83d">Sol</text><text x="0" y="-66" font-size="9" fill="#aab2e6" text-anchor="middle">halo</text></g>
<g transform="translate(240,75)"><ellipse rx="70" ry="10" fill="#9aa6ff" opacity=".55"/><ellipse rx="16" ry="12" fill="#ffe08a"/><ellipse rx="70" ry="42" fill="none" stroke="#4a5296" stroke-dasharray="3 4"/>
<text x="0" y="-48" font-size="9" fill="#aab2e6" text-anchor="middle">vista de canto</text><text x="0" y="26" font-size="9" fill="#dfe3ff" text-anchor="middle">bulbo · disco</text></g></svg>
<figcaption>Vista desde arriba (izquierda) y de canto (derecha). Esquema, no a escala.</figcaption></figure>
<table class="teo-tabla"><tr><th>Parte</th><th>Qué contiene</th></tr>
<tr><td>Bulbo y barra centrales</td><td>Estrellas viejas muy juntas; en el centro, el agujero negro supermasivo <b>Sagitario A*</b>, de unos 4 millones de masas solares</td></tr>
<tr><td>Disco con brazos espirales</td><td>Gas, polvo, estrellas jóvenes, cúmulos abiertos y nebulosas: allí nacen las estrellas</td></tr>
<tr><td>Halo</td><td>Casi esférico: estrellas viejas y cúmulos globulares</td></tr></table>
<p>El disco mide unos <b>100 000 años luz</b> de diámetro y apenas un millar de espesor. El Sol está en el disco, en el <b>brazo de Orión</b>, a unos <b>26 000 años luz</b> del centro, y lo rodea a unos 220 km/s: da una vuelta cada unos <b>240 millones de años</b>. El centro de la galaxia está en dirección a <b>Sagitario</b>, junto al Escorpión.</p>
<p>La galaxia no gira como un disco rígido. Las estrellas lejanas al centro giran más rápido de lo que se esperaría por la masa que se ve, lo que indica que hay mucha <b>materia oscura</b>, que no emite luz.</p>
<p class="clave">💡 Espiral barrada: bulbo, disco con brazos y halo. El Sol está en el brazo de Orión, a 26 000 años luz del centro, y da una vuelta cada 240 millones de años.</p>`);

des("cielo", "profundo", `
<p>Desde Uruguay se ve una de las regiones más ricas del cielo: el centro de nuestra galaxia y varios de los mejores objetos de cielo profundo, invisibles o muy bajos desde el hemisferio norte.</p>
<table class="teo-tabla"><tr><th>Objeto</th><th>Dónde buscarlo</th><th>Qué es y cuándo</th></tr>
<tr><td>Centro galáctico</td><td>Sagitario, junto al Escorpión</td><td>La zona más brillante y ancha de la Vía Láctea; alta en noches de <b>invierno</b></td></tr>
<tr><td>Saco de Carbón</td><td>Junto a la Cruz del Sur</td><td>Nebulosa oscura de polvo, a unos 600 años luz</td></tr>
<tr><td>Omega Centauri</td><td>En Centauro</td><td>El mayor cúmulo globular de la galaxia; a simple vista, una «estrella» borrosa</td></tr>
<tr><td>47 Tucanae</td><td>Junto a la Nube Pequeña de Magallanes</td><td>Cúmulo globular brillante</td></tr>
<tr><td>Nebulosa de Orión</td><td>Debajo de las Tres Marías</td><td>Región de formación estelar; en <b>verano</b></td></tr>
<tr><td>Pléyades</td><td>En Tauro</td><td>Cúmulo abierto joven; noches de primavera y verano</td></tr>
<tr><td>Galaxia de Andrómeda</td><td>Baja hacia el norte, en primavera</td><td>A 2,5 millones de años luz: el objeto más lejano visible a simple vista</td></tr></table>
<p class="uy">🇺🇾 Para verlos hace falta alejarse de las luces de la ciudad, esperar unos 20 minutos a que la vista se adapte y usar una linterna roja, que no arruina esa adaptación.</p>
<p class="clave">💡 El centro galáctico (Sagitario) se ve alto en las noches de invierno. Omega Centauri y 47 Tucanae son cúmulos globulares; el Saco de Carbón, polvo oscuro.</p>`);

des("cielo", "calidad", `
<p>No todas las noches ni todos los lugares son iguales para observar. La calidad del cielo depende de tres factores distintos:</p>
<table class="teo-tabla"><tr><th>Factor</th><th>Qué es</th><th>Qué lo empeora</th></tr>
<tr><td><b>Oscuridad</b></td><td>Cuán negro es el fondo del cielo</td><td>Luces de la ciudad, Luna llena, crepúsculo</td></tr>
<tr><td><b>Transparencia</b></td><td>Cuánta luz deja pasar el aire</td><td>Humedad, nubes finas, polvo, humo</td></tr>
<tr><td><b>Estabilidad</b> (<i>seeing</i>)</td><td>Cuán quieto está el aire</td><td>Turbulencia: las estrellas titilan mucho y las imágenes del telescopio «hierven»</td></tr></table>
<p>Una noche puede ser oscura y transparente pero turbulenta (mala para ver detalles de planetas), o estable pero húmeda (mala para nebulosas débiles). Por eso los grandes observatorios se construyen en <b>montañas altas y desiertos secos</b>, como Atacama en Chile o Mauna Kea en Hawái: quedan por encima de buena parte de la atmósfera, con aire seco, estable y lejos de las ciudades.</p>
<p class="uy">🇺🇾 En Uruguay hay observatorios dedicados a la enseñanza y la divulgación: el Observatorio Astronómico de Montevideo y el del IPA, el Observatorio Astronómico Los Molinos (OALM), del Ministerio de Educación y Cultura, y el Planetario de Montevideo, entre otros. Ver Manual de astronomía, págs. 38–41.</p>
<p class="clave">💡 Oscuridad, transparencia y estabilidad del aire. Los grandes observatorios van en montañas secas y alejadas.</p>`);

des("cielo", "contaminacion", `
<p>La <b>contaminación lumínica</b> es el exceso de luz artificial nocturna, o la luz dirigida hacia donde no hace falta. La luz que se escapa hacia arriba se dispersa en la atmósfera y forma un resplandor sobre las ciudades que aclara el fondo del cielo y <b>oculta las estrellas débiles</b>.</p>
<table class="teo-tabla"><tr><th>Dónde</th><th>Estrellas visibles aproximadas</th></tr>
<tr><td>Centro de una ciudad</td><td>Unas decenas; no se ve la Vía Láctea</td></tr>
<tr><td>Barrio o pueblo</td><td>Algunos cientos</td></tr>
<tr><td>Campo oscuro, sin Luna</td><td>Varios miles; la Vía Láctea proyecta sombras</td></tr></table>
<h5>Consecuencias</h5>
<p>Además de esconder el cielo, que forma parte del patrimonio de la humanidad, la contaminación lumínica <b>desperdicia energía</b>, altera el comportamiento de muchos animales (aves migratorias que se desorientan, tortugas marinas recién nacidas que van hacia las luces en vez de al mar, insectos atrapados alrededor de los focos) y puede afectar el sueño de las personas.</p>
<h5>Cómo reducirla</h5>
<p>Luminarias <b>apantalladas</b> que apunten hacia abajo, luz de tono cálido (menos azul), la intensidad necesaria y no más, y apagar lo que no se usa. No se trata de apagar la ciudad, sino de iluminar bien.</p>
<p class="clave">💡 Luz artificial mal dirigida que aclara el cielo: oculta estrellas, desperdicia energía y afecta a los animales. Se reduce iluminando hacia abajo y solo lo necesario.</p>`);

des("cielo", "telescopios", `
<p>La función principal de un telescopio no es «agrandar», sino <b>captar más luz</b> que el ojo. Por eso su característica más importante es el <b>diámetro del objetivo</b> (la apertura): un objetivo de 20 cm recoge unas 800 veces más luz que la pupila. Una apertura mayor también da más <b>resolución</b>, es decir, permite separar detalles más finos.</p>
<figure class="teo-fig"><svg viewBox="0 0 320 120" role="img" aria-label="Refractor y reflector">
<g stroke="#dfe3ff" fill="none" stroke-width="1.5"><rect x="10" y="20" width="130" height="24" rx="3"/><ellipse cx="14" cy="32" rx="3" ry="12" fill="#8ec5ff" stroke="#8ec5ff"/><rect x="140" y="27" width="10" height="10"/>
<path d="M0 22 L140 32 M0 42 L140 32" stroke="#ffc83d" stroke-width="1"/></g>
<text x="75" y="62" font-size="10" fill="#dfe3ff" text-anchor="middle">Refractor: lente objetivo</text>
<g stroke="#dfe3ff" fill="none" stroke-width="1.5"><rect x="170" y="68" width="130" height="30" rx="3"/><path d="M298 70 Q290 83 298 96" stroke="#8ec5ff" stroke-width="3"/><line x1="200" y1="76" x2="210" y2="90" stroke="#8ec5ff" stroke-width="3"/><rect x="200" y="98" width="10" height="10"/>
<path d="M160 72 L296 78 L205 83 M160 94 L296 88 L205 83" stroke="#ffc83d" stroke-width="1"/></g>
<text x="235" y="62" font-size="10" fill="#dfe3ff" text-anchor="middle">Reflector: espejo objetivo</text></svg>
<figcaption>El objetivo (lente o espejo) junta la luz en el foco; el ocular amplía esa imagen.</figcaption></figure>
<table class="teo-tabla"><tr><th></th><th>Refractor</th><th>Reflector (newtoniano)</th></tr>
<tr><td>Objetivo</td><td>Lente</td><td>Espejo cóncavo</td></tr>
<tr><td>Aberración cromática (bordes de colores)</td><td>Sí, porque la lente desvía distinto cada color</td><td>No: el espejo refleja todos los colores igual</td></tr>
<tr><td>Ventaja</td><td>Imagen nítida, poco mantenimiento</td><td>Más apertura por el mismo precio</td></tr></table>
<h5>Las partes</h5>
<p>El <b>objetivo</b> forma la imagen; el <b>ocular</b> la amplía; el <b>buscador</b> es un pequeño telescopio para apuntar; la <b>montura</b> sostiene el tubo y lo mueve, y puede tener un motor que compense la rotación de la Tierra para <b>seguir</b> a un astro; el trípode o la columna le dan estabilidad.</p>
<h5>Aumento y poder separador</h5>
<p>El aumento depende del ocular: <b>A = f<sub>objetivo</sub> / f<sub>ocular</sub></b>. Cambiar de ocular cambia el aumento, pero aumentar demasiado solo agranda una imagen borrosa. El <b>poder separador</b> (resolución) es el menor ángulo entre dos estrellas que el telescopio muestra separadas; un sistema doble más cerrado que ese se ve como una sola estrella.</p>
<p class="clave">⚠️ <b>Nunca</b> se apunta un telescopio, binocular o cámara al Sol sin un filtro solar certificado colocado <b>delante</b> del objetivo: la luz concentrada causa ceguera en un instante.</p>`);

des("cielo", "espaciales", `
<p>Observar desde la superficie tiene dos limitaciones: la <b>turbulencia</b> de la atmósfera borronea las imágenes y la atmósfera <b>bloquea</b> buena parte de la luz que no vemos (ultravioleta, rayos X y gran parte del infrarrojo). Por eso se ponen telescopios en el espacio: no para acercarse a las estrellas, que siguen igual de lejos, sino para sacarlos de la atmósfera.</p>
<table class="teo-tabla"><tr><th>Telescopio</th><th>Dónde</th><th>Qué observa</th><th>Por qué es importante</th></tr>
<tr><td>Hubble (1990)</td><td>Órbita a unos 540 km</td><td>Visible y ultravioleta</td><td>Imágenes muy nítidas; ayudó a medir la expansión del Universo</td></tr>
<tr><td>James Webb (2021)</td><td>A 1,5 millones de km, lejos del calor de la Tierra</td><td><b>Infrarrojo</b></td><td>Espejo de 6,5 m; ve galaxias muy lejanas y estrellas que se forman dentro del polvo</td></tr></table>
<p>En tierra, los grandes telescopios modernos tienen espejos de 8 a 10 metros (y se construyen de casi 40 m) y se instalan en sitios altos, secos y oscuros. El desierto de <b>Atacama</b>, en Chile, concentra muchos de los más importantes del mundo.</p>
<p class="uy">🇺🇾 En Uruguay, el Observatorio Astronómico Los Molinos participa en programas de seguimiento de asteroides y cometas, y astrónomos uruguayos trabajan con datos de observatorios de Chile y de misiones espaciales.</p>
<p class="clave">💡 Los telescopios espaciales evitan la turbulencia y ven la luz que la atmósfera bloquea. El Webb observa en infrarrojo.</p>`);

des("cielo", "pseudociencia", `
<p>La <b>astronomía</b> es una ciencia: explica los fenómenos del cielo con modelos que hacen predicciones y que se ponen a prueba con observaciones. Gracias a eso se predicen eclipses con siglos de anticipación. La <b>astrología</b> afirma que la posición de los astros al nacer influye en la personalidad o el destino. Se estudió muchas veces con pruebas controladas y no se encontró ninguna relación: no es una ciencia.</p>
<h5>Errores frecuentes</h5>
<table class="teo-tabla"><tr><th>Se dice</th><th>Lo que muestra la astronomía</th></tr>
<tr><td>«Nací bajo el signo de Aries, el Sol estaba en Aries»</td><td>Por la <b>precesión</b>, en las fechas de «Aries» el Sol está hoy en Piscis. Y el Sol también atraviesa <b>Ofiuco</b>, que la astrología no cuenta.</td></tr>
<tr><td>«La superluna causa terremotos»</td><td>Una superluna es una Luna llena cerca del perigeo: se ve hasta un 14 % más grande que en el apogeo, nada más.</td></tr>
<tr><td>«Una alineación de planetas provocará desastres»</td><td>Los planetas están tan lejos que su atracción sobre la Tierra es muchísimo menor que la de la Luna, alineados o no.</td></tr>
<tr><td>«El eclipse es peligroso para las embarazadas o los alimentos»</td><td>Un eclipse es una sombra; el único peligro real es mirar el Sol sin protección.</td></tr></table>
<h5>Cómo evaluar una noticia</h5>
<p>¿Quién lo dice y en qué se basa? ¿Lo informa una agencia espacial, un observatorio o una universidad? ¿Da datos que se pueden verificar? Desconfiar de lo que promete catástrofes o efectos sin explicar cómo se producirían.</p>
<p class="clave">💡 La astronomía pone a prueba sus explicaciones; la astrología no tiene evidencia. Ante una noticia llamativa, buscar la fuente y la evidencia.</p>`);

// ═════════════════════ MOVIMIENTO DIURNO GENERAL ═════════════════════

des("diurno", "rotacion", `
<p>Si observamos el cielo durante unas horas, todo parece moverse: el Sol sale, sube y se pone; de noche, las estrellas salen por el lado este, cruzan el cielo y se ponen por el oeste. Es el <b>movimiento diurno</b> (de «día»), y es <b>aparente</b>: lo que se mueve es la Tierra.</p>
<p>La Tierra <b>rota</b> sobre su eje de <b>oeste a este</b>, una vuelta por día. Como nosotros giramos con ella, vemos que el cielo entero gira en sentido contrario, de <b>este a oeste</b>, alrededor de un eje imaginario: el <b>eje del mundo</b>, la prolongación del eje terrestre, que corta el cielo en los <b>polos celestes</b>.</p>
<table class="teo-tabla"><tr><th>Lo que se observa</th><th>Por qué</th></tr>
<tr><td>Todos los astros salen por el lado este y se ponen por el lado oeste</td><td>La Tierra gira de oeste a este</td></tr>
<tr><td>Cada astro describe un círculo <b>paralelo al ecuador celeste</b></td><td>El cielo gira alrededor del eje del mundo</td></tr>
<tr><td>Todos giran con la <b>misma velocidad angular</b>: 15° por hora (360° en un día)</td><td>Gira todo el cielo junto, como una sola esfera; cambia el tamaño del círculo, no la velocidad angular</td></tr>
<tr><td>Una estrella sale siempre por el <b>mismo punto</b> del horizonte</td><td>Su posición en la esfera celeste casi no cambia; el Sol y la Luna, que se mueven entre las estrellas, sí cambian su punto de salida</td></tr></table>
<p class="uy">🇺🇾 Mirando hacia el <b>sur</b> desde Uruguay, las estrellas giran alrededor del polo sur celeste en <b>sentido horario</b>: salen por la izquierda (este), pasan por encima del polo y se ponen por la derecha (oeste). Una foto de larga exposición muestra arcos concéntricos: en 2 horas cada estrella recorre un arco de 30°.</p>
<p class="clave">💡 El movimiento diurno es aparente: la Tierra rota de oeste a este y el cielo parece girar de este a oeste, 15° por hora, en círculos paralelos al ecuador celeste.</p>`);

des("diurno", "esfera", `
<p>Para describir dónde están los astros, se usa un modelo: la <b>esfera celeste</b>, una esfera imaginaria muy grande, con el observador en el centro, sobre la que vemos proyectados todos los astros. No importa a qué distancia estén: solo importa en qué dirección los vemos.</p>
<figure class="teo-fig"><svg viewBox="0 0 300 230" role="img" aria-label="Esfera celeste para un observador en Uruguay">
<circle cx="150" cy="115" r="95" fill="none" stroke="#5361c9" stroke-width="1.5"/>
<ellipse cx="150" cy="115" rx="95" ry="22" fill="#2a3a2a" fill-opacity=".45" stroke="#6fd08c" stroke-width="1.5"/>
<line x1="150" y1="20" x2="150" y2="210" stroke="#aab2e6" stroke-dasharray="3 3"/>
<line x1="72" y1="60" x2="228" y2="170" stroke="#ffc83d" stroke-width="1.5"/><circle cx="72" cy="60" r="3" fill="#ffc83d"/>
<ellipse cx="150" cy="115" rx="95" ry="30" transform="rotate(-55 150 115)" fill="none" stroke="#ff7a3d" stroke-width="1.5"/>
<circle cx="150" cy="115" r="3" fill="#fff"/>
<g font-size="9" fill="#dfe3ff"><text x="154" y="18">Cenit</text><text x="154" y="222">Nadir</text>
<text x="40" y="120">S</text><text x="252" y="120">N</text>
<text x="12" y="50" fill="#ffc83d">Polo sur celeste</text><text x="200" y="186" fill="#ffc83d">Polo norte celeste</text>
<text x="200" y="70" fill="#ff7a3d">Ecuador celeste</text><text x="168" y="150" fill="#6fd08c">Horizonte</text>
<path d="M70 115 A 80 80 0 0 1 84 80" stroke="#ffc83d" fill="none"/><text x="56" y="100" fill="#ffc83d">35°</text></g></svg>
<figcaption>Esfera celeste vista por un observador en Montevideo (latitud 35° S). El polo sur celeste está 35° sobre el horizonte sur.</figcaption></figure>
<table class="teo-tabla"><tr><th>Elemento</th><th>Definición</th></tr>
<tr><td>Cenit / nadir</td><td>Punto justo sobre la cabeza / el opuesto, bajo los pies</td></tr>
<tr><td>Horizonte</td><td>Círculo que separa la mitad visible del cielo de la invisible</td></tr>
<tr><td>Polos celestes</td><td>Donde el eje de la Tierra prolongado corta la esfera celeste</td></tr>
<tr><td>Ecuador celeste</td><td>Proyección del ecuador terrestre; divide el cielo en hemisferios norte y sur. Corta el horizonte en los puntos <b>este y oeste</b></td></tr>
<tr><td>Meridiano del lugar</td><td>Círculo que pasa por los polos celestes, el cenit y los puntos cardinales <b>norte y sur</b>; divide el cielo en mitad este y mitad oeste</td></tr></table>
<p>Cuando un astro cruza el meridiano alcanza su mayor altura del día: es su <b>culminación</b>. Un astro solo pasa por el cenit si su distancia al ecuador celeste es igual a la latitud del lugar.</p>
<p>Una relación fundamental: la <b>altura del polo celeste</b> sobre el horizonte es igual a la <b>latitud</b> del observador. En el polo terrestre (latitud 90°) el polo celeste está en el cenit; en el ecuador (0°), en el horizonte; en Montevideo (35° S), el polo sur celeste está a 35° sobre el horizonte sur.</p>
<p class="clave">💡 Cenit, horizonte, polos, ecuador celeste (corta al horizonte en E y O) y meridiano (pasa por N, S y el cenit). Altura del polo = latitud.</p>`);

des("diurno", "coordenadas", `
<p>Para dar la posición exacta de un astro se usan dos ángulos, como la latitud y la longitud en la Tierra. Hay dos sistemas principales, y la diferencia clave es si dependen o no del observador.</p>
<table class="teo-tabla"><tr><th></th><th>Horizontales (locales)</th><th>Ecuatoriales</th></tr>
<tr><td>Círculo de referencia</td><td>Horizonte</td><td>Ecuador celeste</td></tr>
<tr><td>Ángulo «hacia arriba»</td><td><b>Altura</b>: de 0° en el horizonte a 90° en el cenit</td><td><b>Declinación</b>: de 0° en el ecuador celeste a ±90° en los polos (como la latitud)</td></tr>
<tr><td>Ángulo «alrededor»</td><td><b>Acimut</b>: dirección sobre el horizonte (en astronomía suele medirse desde el sur hacia el oeste: S 0°, O 90°, N 180°, E 270°)</td><td><b>Ascensión recta</b>: medida desde el punto Aries, en horas (como la longitud)</td></tr>
<tr><td>¿Cambian durante la noche?</td><td>Sí, continuamente, por la rotación</td><td>No (casi nada en muchos años)</td></tr>
<tr><td>¿Dependen del lugar?</td><td>Sí</td><td>No: son las mismas para todos los observadores</td></tr>
<tr><td>Se usan para</td><td>Decir «dónde mirar ahora desde acá»</td><td>Catálogos y cartas celestes</td></tr></table>
<p>Ejemplo: dos personas, una en Montevideo y otra en Madrid, miran Sirio a la misma hora. Lo ven a distinta altura y en distinta dirección (coordenadas horizontales distintas), pero su declinación y su ascensión recta son las mismas para ambas.</p>
<p>La declinación de un astro decide cómo lo vemos desde cada latitud: si es circumpolar, si nunca sale y a qué altura culmina. El Sol cambia su declinación durante el año (de +23,4° a −23,4°), y eso produce las estaciones.</p>
<p class="clave">💡 Altura y acimut dependen del lugar y la hora. Declinación y ascensión recta son iguales para todos y no cambian.</p>`);

des("diurno", "circumpolares", `
<p>Desde una latitud dada, algunas estrellas están tan cerca del polo celeste visible que su círculo diario queda <b>entero sobre el horizonte</b>: nunca se ponen. Son las estrellas <b>circumpolares</b>. Del otro lado, las estrellas cercanas al polo opuesto quedan siempre bajo el horizonte: <b>nunca salen</b>. Las demás salen y se ponen.</p>
<figure class="teo-fig"><svg viewBox="0 0 300 170" role="img" aria-label="Estrellas circumpolares">
<line x1="10" y1="140" x2="290" y2="140" stroke="#6fd08c" stroke-width="2"/><text x="14" y="156" font-size="9" fill="#6fd08c">horizonte sur</text>
<circle cx="150" cy="90" r="3" fill="#ffc83d"/><text x="156" y="88" font-size="9" fill="#ffc83d">polo sur celeste (35° de altura)</text>
<circle cx="150" cy="90" r="22" fill="none" stroke="#8ec5ff"/><circle cx="150" cy="90" r="45" fill="none" stroke="#8ec5ff"/>
<circle cx="150" cy="90" r="80" fill="none" stroke="#e8475f" stroke-dasharray="4 3"/>
<text x="200" y="40" font-size="9" fill="#8ec5ff">circumpolares:</text><text x="200" y="51" font-size="9" fill="#8ec5ff">nunca se ponen</text><text x="230" y="168" font-size="9" fill="#e8475f">sale y se pone</text></svg>
<figcaption>Mirando al sur desde Montevideo: los círculos que no tocan el horizonte son de estrellas circumpolares.</figcaption></figure>
<p>El límite depende de la latitud: en Montevideo (35° S) son circumpolares las estrellas a menos de <b>35°</b> del polo sur celeste, como la Cruz del Sur, Alfa y Beta Centauri y la Nube Pequeña de Magallanes. Las que están a menos de 35° del polo norte celeste <b>nunca salen</b>: por eso desde Uruguay no se ve la estrella Polar ni la Osa Mayor completa.</p>
<p>Una estrella circumpolar culmina dos veces por día: una por encima del polo (<b>culminación superior</b>) y otra por debajo (<b>inferior</b>), ambas sobre el meridiano. Si p es su distancia al polo y φ la latitud, sus alturas son φ + p y φ − p.</p>
<p>Las constelaciones cercanas al <b>ecuador celeste</b>, como Orión, no son circumpolares en ningún lugar del planeta (salvo justo en los polos, donde quedan sobre el horizonte, rozándolo).</p>
<p class="clave">💡 Circumpolar = nunca se pone. Desde Montevideo, las que están a menos de 35° del polo sur celeste; la Cruz del Sur es circumpolar. La Polar nunca sale.</p>`);

des("diurno", "latitud", `
<p>El aspecto del movimiento diurno cambia con la latitud, porque cambia la altura del polo celeste y, con ella, la inclinación con que los astros cruzan el horizonte.</p>
<table class="teo-tabla"><tr><th></th><th>Polo (90°)</th><th>Montevideo (35° S)</th><th>Ecuador (0°)</th></tr>
<tr><td>Altura del polo celeste</td><td>90°: en el cenit</td><td>35°</td><td>0°: en el horizonte</td></tr>
<tr><td>Cómo se mueven los astros</td><td>En círculos paralelos al horizonte</td><td>En círculos oblicuos al horizonte</td><td>Salen y se ponen perpendiculares al horizonte</td></tr>
<tr><td>Circumpolares</td><td>Todas las del hemisferio visible; ninguna sale ni se pone</td><td>Las de menos de 35° del polo sur</td><td>Ninguna</td></tr>
<tr><td>Parte del cielo que nunca se ve</td><td>Todo el hemisferio celeste opuesto</td><td>Lo que está a menos de 35° del polo norte</td><td>Nada: a lo largo del año se ve todo el cielo</td></tr>
<tr><td>Duración del día</td><td>Medio año de día y medio año de noche</td><td>Varía con las estaciones</td><td>Unas 12 horas todo el año</td></tr></table>
<p>Por eso los navegantes que viajaban hacia el sur veían «hundirse» la estrella Polar en el horizonte y aparecer estrellas nuevas, como la Cruz del Sur. Medir la altura del polo celeste es una forma de medir la latitud.</p>
<p class="clave">💡 En el polo los astros giran paralelos al horizonte; en el ecuador salen verticales y se ve todo el cielo; en latitudes medias, una situación intermedia.</p>`);

des("diurno", "sidereo", `
<p>La Tierra tarda <b>23 h 56 min</b> en dar una vuelta completa respecto a las estrellas: es el <b>día sidéreo</b>. Pero el día que usamos, de 24 h, se mide respecto al Sol: es el <b>día solar</b>. ¿Por qué la diferencia de unos 4 minutos?</p>
<p>Mientras la Tierra rota, también avanza en su órbita alrededor del Sol, cerca de 1° por día. Después de una vuelta completa respecto a las estrellas, el Sol todavía no está en la misma posición del cielo: la Tierra tiene que girar ese grado más, unos 4 minutos, para que el Sol vuelva al meridiano.</p>
<h5>Consecuencias</h5>
<table class="teo-tabla"><tr><th>Cada día</th><th>Cada mes</th><th>En un año</th></tr>
<tr><td>Una estrella sale unos 4 minutos antes</td><td>Unas 2 horas antes</td><td>Vuelve a salir a la misma hora</td></tr></table>
<p>Por eso las constelaciones que vemos a una misma hora <b>cambian a lo largo del año</b>: las que están del lado del Sol quedan ocultas en el día y las que están del lado opuesto se ven toda la noche. Desde Uruguay, al anochecer, Orión domina en verano y el Escorpión en invierno. En junio el Sol está cerca de Sirio, así que al atardecer Sirio se ve bajo hacia el oeste, a punto de ponerse.</p>
<p class="clave">💡 Día sidéreo 23 h 56 min; día solar 24 h. Las estrellas salen 4 minutos antes cada día, y las constelaciones visibles cambian con las estaciones.</p>`);

// ═════════════════════ MÉTODOS DE ORIENTACIÓN ═════════════════════

des("orientacion", "sol", `
<p>El Sol es la referencia más simple para orientarse de día, pero hay que saber cómo cambia su recorrido durante el año.</p>
<table class="teo-tabla"><tr><th>Época (hemisferio sur)</th><th>Sale por</th><th>Al mediodía solar</th><th>Se pone por</th></tr>
<tr><td>Equinoccios (marzo, setiembre)</td><td><b>Este exacto</b></td><td>Hacia el norte, a media altura</td><td><b>Oeste exacto</b></td></tr>
<tr><td>Verano (diciembre)</td><td>Sudeste</td><td>Hacia el norte, muy alto</td><td>Sudoeste</td></tr>
<tr><td>Invierno (junio)</td><td>Noreste</td><td>Hacia el norte, bajo</td><td>Noroeste</td></tr></table>
<p>Decir «el Sol sale por el este» es una aproximación: solo es exacto en los equinoccios. En verano sale desplazado hacia el sur y en invierno hacia el norte.</p>
<p class="uy">🇺🇾 Uruguay está al sur del trópico de Capricornio, así que al mediodía solar el Sol está <b>siempre hacia el norte</b> y las sombras apuntan <b>al sur</b>. Las casas con ventanas al norte reciben sol en invierno.</p>
<h5>Los puntos cardinales entre sí</h5>
<p>Mirando al norte: el este queda a la derecha, el oeste a la izquierda y el sur atrás. Mirando al sur: el este queda a la izquierda.</p>
<p class="clave">💡 El Sol sale por el este exacto solo en los equinoccios. En Uruguay, al mediodía está siempre al norte y la sombra apunta al sur.</p>`);

des("orientacion", "gnomon", `
<p>Un <b>gnomon</b> es un palo vertical. Es el instrumento astronómico más antiguo: con su sombra se puede encontrar la dirección norte–sur, medir el tiempo y hasta seguir el año.</p>
<figure class="teo-fig"><svg viewBox="0 0 300 150" role="img" aria-label="Método de las sombras iguales">
<line x1="10" y1="120" x2="290" y2="120" stroke="#6fd08c"/><line x1="150" y1="120" x2="150" y2="40" stroke="#fff" stroke-width="4"/>
<path d="M150 120 L70 135 M150 120 L230 135 M150 120 L150 100" stroke="#8ec5ff" stroke-width="2"/>
<path d="M70 135 L230 135" stroke="#ffc83d" stroke-dasharray="4 3"/>
<g font-size="9" fill="#dfe3ff"><text x="30" y="148">sombra de la mañana</text><text x="200" y="148">sombra de la tarde</text>
<text x="156" y="98">mediodía: la más corta</text><text x="104" y="131" fill="#ffc83d">línea este–oeste</text></g></svg>
<figcaption>Las puntas de dos sombras de igual longitud, una de mañana y otra de tarde, determinan la línea este–oeste.</figcaption></figure>
<h5>La meridiana</h5>
<p>A lo largo del día la sombra del gnomon gira y cambia de largo: es larga a la mañana, se acorta hasta el <b>mediodía solar</b> y vuelve a alargarse a la tarde. La sombra <b>más corta</b> del día cae sobre la línea <b>norte–sur</b> (la meridiana), porque en ese momento el Sol cruza el meridiano. En Uruguay esa sombra apunta al sur.</p>
<h5>El método de las sombras iguales</h5>
<p>Como es difícil saber cuál es exactamente la sombra más corta, se marca la punta de la sombra por la mañana, se traza un círculo con centro en el pie del gnomon que pase por ella, y a la tarde se marca el momento en que la sombra vuelve a tocar el círculo. Las dos sombras tienen el mismo largo y son simétricas respecto al meridiano: la línea que une sus puntas va de <b>este a oeste</b>, y su perpendicular, de norte a sur.</p>
<p class="clave">💡 La sombra más corta del gnomon (al mediodía solar) marca la línea norte–sur. Las puntas de dos sombras iguales marcan la línea este–oeste.</p>`);

des("orientacion", "reloj", `
<p>Un <b>reloj de sol</b> es un gnomon con una escala de horas. Marca la <b>hora solar</b> del lugar: las 12 cuando el Sol cruza el meridiano.</p>
<p>Para que marque bien todo el año, su varilla (el estilo) tiene que ser <b>paralela al eje de la Tierra</b>: apuntar al polo celeste visible (en Uruguay, al sur) con una inclinación igual a la latitud. Así la sombra gira 15° por hora alrededor de ella, cualquiera sea la época.</p>
<p class="uy">🇺🇾 La hora oficial de Uruguay corresponde al meridiano 45° O, pero Montevideo está a unos 56° O, por lo que un reloj de sol en Montevideo va unos <b>45 minutos atrasado</b> respecto al reloj oficial (y unos minutos más o menos según la época, por la ecuación del tiempo).</p>
<h5>Orientarse de noche con las estrellas</h5>
<table class="teo-tabla"><tr><th>Referencia</th><th>Qué indica</th></tr>
<tr><td>Tres Marías (cinturón de Orión)</td><td>Están sobre el ecuador celeste: salen por el <b>este exacto</b> y se ponen por el oeste exacto</td></tr>
<tr><td>Cruz del Sur</td><td>Su eje mayor apunta al polo sur celeste, aunque la Cruz se vea «acostada» o «de cabeza»: gira alrededor del polo durante la noche. Desde Montevideo es circumpolar</td></tr>
<tr><td>Estrella Polar (solo hemisferio norte)</td><td>Marca el norte; desde Uruguay no se ve</td></tr></table>
<p class="clave">💡 El reloj de sol marca la hora solar (en Montevideo, unos 45 min menos que la oficial). De noche: las Tres Marías salen por el este; la Cruz apunta al polo sur.</p>`);

des("orientacion", "cruz", `
<p>En el hemisferio sur no hay una estrella brillante que marque el polo celeste, como la Polar en el norte. Se lo encuentra con la <b>Cruz del Sur</b>.</p>
<figure class="teo-fig"><svg viewBox="0 0 300 200" role="img" aria-label="Encontrar el sur con la Cruz del Sur">
<g fill="#fff"><circle cx="70" cy="30" r="4"/><circle cx="70" cy="80" r="5"/><circle cx="50" cy="52" r="3.5"/><circle cx="90" cy="56" r="3"/></g>
<g fill="#ffe08a"><circle cx="16" cy="100" r="4.5"/><circle cx="35" cy="125" r="4"/></g>
<line x1="70" y1="30" x2="70" y2="80" stroke="#8ec5ff" stroke-width="2"/><line x1="70" y1="80" x2="70" y2="168" stroke="#8ec5ff" stroke-dasharray="5 4"/>
<circle cx="70" cy="168" r="4" fill="#ffc83d"/><line x1="10" y1="190" x2="290" y2="190" stroke="#6fd08c" stroke-width="2"/>
<g font-size="9" fill="#dfe3ff"><text x="78" y="28">Gacrux (cabeza)</text><text x="78" y="86">Acrux (pie)</text>
<text x="0" y="114">α Cen</text><text x="38" y="134">β Cen</text><text x="80" y="128">eje mayor × 4,5</text>
<text x="80" y="170" fill="#ffc83d">polo sur celeste</text><text x="80" y="186" fill="#6fd08c">debajo: el punto cardinal SUR</text></g></svg>
<figcaption>Esquema (el polo está más abajo de lo dibujado). Los punteros Alfa y Beta Centauri ayudan a reconocer la Cruz verdadera.</figcaption></figure>
<h5>El método, paso a paso</h5>
<p>1) Reconocer la Cruz: cuatro estrellas brillantes y una más débil, con los dos <b>punteros</b> (Alfa y Beta Centauri) al lado; no confundirla con la «Falsa Cruz», más grande y sin punteros. 2) Tomar el <b>eje mayor</b>, de <b>Gacrux</b> (la cabeza) a <b>Acrux</b> (el pie), y prolongarlo hacia el pie unas <b>4,5 veces</b> su longitud: ahí está el <b>polo sur celeste</b>. 3) Bajar en <b>vertical</b> desde ese punto hasta el horizonte: ese es el <b>punto cardinal sur</b>.</p>
<p>Un método de control: el polo sur celeste está aproximadamente en el <b>punto medio entre Acrux y Achernar</b> (la estrella brillante de Eridano). Otro: trazar la mediatriz de los punteros y ver dónde corta la prolongación de la Cruz.</p>
<p>La Cruz gira alrededor del polo durante la noche y a lo largo del año: puede verse parada, acostada o de cabeza, pero su eje mayor siempre apunta al polo. Desde Montevideo nunca se pone.</p>
<p class="clave">💡 Prolongar el eje Gacrux→Acrux unas 4,5 veces: polo sur celeste. Bajar en vertical al horizonte: punto sur. Control: punto medio entre Acrux y Achernar.</p>`);

des("orientacion", "brujula", `
<p>La <b>brújula</b> es una aguja imantada que se alinea con el campo magnético de la Tierra. Señala el <b>norte magnético</b>, que <b>no coincide</b> exactamente con el norte geográfico (la dirección del polo norte del eje de rotación).</p>
<p>El ángulo entre el norte magnético y el geográfico en un lugar se llama <b>declinación magnética</b>. No es igual en todo el planeta: depende del lugar, y además cambia lentamente con los años, porque el campo magnético terrestre se mueve. Para orientarse con precisión con una brújula hay que corregir su lectura con la declinación magnética del lugar, que figura en los mapas y cartas náuticas.</p>
<table class="teo-tabla"><tr><th>Método</th><th>Qué norte o sur da</th><th>Cuándo sirve</th></tr>
<tr><td>Brújula</td><td>Magnético (hay que corregir)</td><td>Siempre, salvo cerca de imanes o metales</td></tr>
<tr><td>Gnomon, sombra al mediodía solar</td><td>Geográfico</td><td>De día, con sol</td></tr>
<tr><td>Cruz del Sur</td><td>Geográfico</td><td>De noche, hemisferio sur</td></tr></table>
<p class="clave">💡 La brújula marca el norte magnético; la diferencia con el geográfico es la declinación magnética, que depende del lugar y cambia con los años.</p>`);

des("orientacion", "cartas", `
<p>Una <b>carta celeste</b> es un mapa del cielo: muestra las constelaciones, las estrellas según su magnitud (puntos más grandes = más brillantes), la eclíptica y objetos de cielo profundo.</p>
<h5>Cómo usarla</h5>
<p>Como el cielo se mira <b>desde abajo</b>, en una carta celeste el <b>este y el oeste aparecen invertidos</b> respecto de un mapa terrestre: con el norte arriba, el este queda a la izquierda. Si se sostiene la carta sobre la cabeza, con el norte de la carta hacia el norte real, los puntos cardinales coinciden con el cielo. Para mirar hacia un punto cardinal, se gira la carta de modo que ese punto quede abajo, cerca del horizonte real.</p>
<p>Un <b>planisferio</b> (carta giratoria) tiene un disco con el cielo y una ventana con el horizonte. Haciendo coincidir la fecha con la hora, muestra qué estrellas están sobre el horizonte en ese momento. Se fabrica para una <b>latitud determinada</b>: uno hecho para Montevideo no sirve en Madrid.</p>
<h5>Planetarios virtuales</h5>
<p>Programas y aplicaciones como <b>Stellarium</b> simulan el cielo de cualquier lugar, fecha y hora (también del pasado o del futuro), muestran nombres y datos de los objetos y permiten planificar observaciones, incluso si está nublado o hay contaminación lumínica. Muchas aplicaciones del celular usan el GPS y los sensores para mostrar lo que hay en la dirección en que se apunta.</p>
<p class="clave">💡 En la carta celeste el este y el oeste están invertidos (se mira desde abajo). El planisferio sirve para una latitud. Stellarium simula cualquier lugar y fecha.</p>`);

// ═════════════════════ UNIDADES DE DISTANCIA: UA Y AÑO LUZ ═════════════════════

des("distancias", "ua", `
<p>Las distancias astronómicas son tan grandes que el kilómetro resulta incómodo. Para el Sistema Solar se usa la <b>unidad astronómica</b> (UA): la <b>distancia media entre la Tierra y el Sol</b>, unos <b>150 millones de km</b> (149,6 millones, para ser precisos).</p>
<table class="teo-tabla"><tr><th>Planeta</th><th>Distancia media al Sol</th></tr>
<tr><td>Mercurio</td><td>0,39 UA</td></tr><tr><td>Venus</td><td>0,72 UA</td></tr><tr><td>Tierra</td><td>1 UA</td></tr><tr><td>Marte</td><td>1,52 UA</td></tr>
<tr><td>Júpiter</td><td>5,2 UA</td></tr><tr><td>Saturno</td><td>9,5 UA</td></tr><tr><td>Urano</td><td>19,2 UA</td></tr><tr><td>Neptuno</td><td>30 UA</td></tr></table>
<p>La UA da una idea inmediata de la escala: Júpiter está unas 5 veces más lejos del Sol que la Tierra, y Neptuno 30 veces. Se dice «distancia media» porque las órbitas son elipses: la distancia Tierra–Sol varía entre unos 147 millones de km (en enero) y 152 millones (en julio).</p>
<p class="clave">💡 1 UA = distancia media Tierra–Sol ≈ 150 millones de km. Se usa dentro del Sistema Solar.</p>`);

des("distancias", "al", `
<p>Para distancias entre estrellas, incluso la UA queda chica. Se usa el <b>año luz</b> (AL): la <b>distancia</b> que recorre la luz en un año. Aunque el nombre tenga «año», es una unidad de <b>distancia</b>, no de tiempo.</p>
<p>La luz viaja a unos <b>300 000 km/s</b>, la velocidad máxima posible en el Universo. En un año (unos 31,6 millones de segundos) recorre unos <b>9,5 billones de km</b> (9,46 × 10¹² km), lo que equivale a unas <b>63 000 UA</b>.</p>
<table class="teo-tabla"><tr><th>Objeto</th><th>Distancia</th></tr>
<tr><td>Próxima Centauri (estrella más cercana después del Sol)</td><td>4,2 años luz</td></tr>
<tr><td>Sirio</td><td>8,6 años luz</td></tr>
<tr><td>Centro de la Vía Láctea</td><td>unos 26 000 años luz</td></tr>
<tr><td>Diámetro del disco de la Vía Láctea</td><td>unos 100 000 años luz</td></tr>
<tr><td>Nubes de Magallanes</td><td>160 000 y 200 000 años luz</td></tr>
<tr><td>Galaxia de Andrómeda</td><td>2,5 millones de años luz</td></tr></table>
<p>Los astrónomos usan también el <b>pársec</b> (unos 3,26 años luz), pero no forma parte del temario de la 1ª prueba.</p>
<p class="clave">💡 Año luz = distancia que recorre la luz en un año ≈ 9,5 billones de km ≈ 63 000 UA. Es una unidad de distancia, para estrellas y galaxias.</p>`);

des("distancias", "tiempo", `
<p>Como la luz tarda en viajar, siempre vemos los astros <b>como eran cuando salió su luz</b>, no como son ahora. Cuanto más lejos miramos, más atrás en el tiempo vemos.</p>
<table class="teo-tabla"><tr><th>Desde</th><th>La luz tarda</th><th>Lo vemos como era hace…</th></tr>
<tr><td>La Luna</td><td>1,3 segundos</td><td>1,3 s</td></tr>
<tr><td>El Sol</td><td>unos 8 minutos (500 s)</td><td>8 minutos</td></tr>
<tr><td>Júpiter</td><td>entre 35 y 52 minutos</td><td>casi una hora</td></tr>
<tr><td>Neptuno</td><td>unas 4 horas</td><td>4 horas</td></tr>
<tr><td>Próxima Centauri</td><td>4,2 años</td><td>4,2 años</td></tr>
<tr><td>Andrómeda</td><td>2,5 millones de años</td><td>2,5 millones de años</td></tr></table>
<p>Por definición, la luz tarda un año en recorrer un año luz: si una estrella está a 100 años luz, la luz que vemos hoy salió hace 100 años. Si esa estrella dejara de brillar hoy, la seguiríamos viendo durante 100 años más. Y si el Sol se apagara, nos daríamos cuenta recién unos 8 minutos después.</p>
<p class="clave">💡 Mirar lejos es mirar al pasado: un objeto a N años luz se ve como era hace N años.</p>`);

des("distancias", "escala", `
<p>Elegir la unidad adecuada es entender la escala del Universo: cada unidad deja números manejables en su ámbito.</p>
<table class="teo-tabla"><tr><th>Ámbito</th><th>Unidad conveniente</th><th>Ejemplo</th></tr>
<tr><td>Tierra y Luna</td><td>Kilómetro</td><td>Diámetro terrestre: 12 700 km. Distancia a la Luna: 384 000 km</td></tr>
<tr><td>Sistema Solar</td><td>Unidad astronómica</td><td>Neptuno: 30 UA</td></tr>
<tr><td>Estrellas y galaxias</td><td>Año luz</td><td>Andrómeda: 2,5 millones de AL</td></tr></table>
<p>Algunas comparaciones ayudan. Si el Sol fuera una pelota de 1 m en Montevideo, la Tierra sería un garbanzo a 100 m, Neptuno estaría a 3 km y la estrella más cercana, a unos 27 000 km: ¡del otro lado del planeta! El Sistema Solar se extiende mucho más allá de Neptuno: la <b>nube de Oort</b>, de donde vienen muchos cometas, llega hasta alrededor de un año luz del Sol.</p>
<p>Un año luz es mucho más grande que una UA (unas 63 000 veces). Nada viaja más rápido que la luz: incluso las sondas más rápidas tardarían decenas de miles de años en llegar a la estrella más cercana.</p>
<p class="clave">💡 km para la Tierra y la Luna, UA para el Sistema Solar, años luz para estrellas y galaxias.</p>`);

// ═════════════════════ ESTACIONES Y MOVIMIENTO APARENTE ANUAL DEL SOL ═════════════════════

des("estaciones", "causa", `
<p>La Tierra gira alrededor del Sol con su eje <b>inclinado unos 23,4°</b> respecto a la perpendicular al plano de su órbita, y ese eje apunta siempre en la misma dirección del espacio (hacia las cercanías de la estrella Polar). Por eso, a lo largo del año, a veces el hemisferio sur está inclinado hacia el Sol y a veces en dirección contraria.</p>
<figure class="teo-fig"><svg viewBox="0 0 320 150" role="img" aria-label="Inclinación del eje y estaciones">
<ellipse cx="160" cy="75" rx="105" ry="45" fill="none" stroke="#4a5296" stroke-dasharray="4 4"/><circle cx="160" cy="75" r="16" fill="#ffc83d"/>
<g transform="translate(55,75)"><circle r="14" fill="#3fa7d6"/><line x1="7" y1="-20" x2="-7" y2="20" stroke="#fff" stroke-width="2"/><text x="9" y="-21" font-size="8" fill="#fff">N</text></g>
<g transform="translate(265,75)"><circle r="14" fill="#3fa7d6"/><line x1="7" y1="-20" x2="-7" y2="20" stroke="#fff" stroke-width="2"/><text x="9" y="-21" font-size="8" fill="#fff">N</text></g>
<g font-size="9" fill="#dfe3ff" text-anchor="middle"><text x="55" y="108">junio</text><text x="55" y="120">invierno en el sur</text><text x="265" y="108">diciembre</text><text x="265" y="120">verano en el sur</text><text x="160" y="140">el eje apunta siempre al mismo lado</text></g></svg>
<figcaption>Esquema: en diciembre el hemisferio sur está inclinado hacia el Sol; en junio, en dirección contraria.</figcaption></figure>
<p>Cuando un hemisferio está inclinado <b>hacia</b> el Sol: (1) los rayos le llegan más perpendiculares, de modo que la misma energía se reparte en menos superficie y calienta más; y (2) el Sol recorre un arco más largo sobre el horizonte, así que los días duran más que las noches. Las dos cosas juntas hacen el <b>verano</b>. Medio año después, en ese hemisferio los rayos llegan oblicuos y los días son cortos: es el <b>invierno</b>. Por eso las estaciones son <b>opuestas</b> en cada hemisferio.</p>
<h5>No es la distancia al Sol</h5>
<p>Un error muy común es pensar que en verano estamos más cerca del Sol. La órbita es casi circular y la distancia varía solo un 3 %. Además, la Tierra está <b>más cerca</b> del Sol (perihelio) a principios de <b>enero</b>, en pleno verano austral pero en pleno invierno boreal. Si el eje no estuviera inclinado, el Sol estaría siempre sobre el ecuador celeste y prácticamente no habría estaciones.</p>
<p class="clave">💡 Las estaciones se deben a la inclinación del eje (23,4°): cambia la inclinación de los rayos y la duración del día. No se deben a la distancia al Sol.</p>`);

des("estaciones", "orbita", `
<p>Según la <b>primera ley de Kepler</b>, la órbita de la Tierra es una <b>elipse</b> con el Sol en uno de sus focos. Pero es una elipse casi circular: entre el <b>perihelio</b> (el punto más cercano, alrededor del 3 de enero, unos 147 millones de km) y el <b>afelio</b> (el más lejano, alrededor del 4 de julio, unos 152 millones de km) la diferencia es apenas del 3 %.</p>
<p>Según la <b>segunda ley de Kepler</b>, la Tierra se mueve <b>más rápido cerca del perihelio</b> y más despacio cerca del afelio. Como resultado, las estaciones no duran lo mismo:</p>
<table class="teo-tabla"><tr><th>Estación (hemisferio sur)</th><th>Desde</th><th>Duración aproximada</th></tr>
<tr><td>Verano</td><td>Solsticio de diciembre</td><td><b>89 días</b> (la más corta: la Tierra va rápido)</td></tr>
<tr><td>Otoño</td><td>Equinoccio de marzo</td><td>93 días</td></tr>
<tr><td>Invierno</td><td>Solsticio de junio</td><td><b>94 días</b> (la más larga: la Tierra va lento)</td></tr>
<tr><td>Primavera</td><td>Equinoccio de setiembre</td><td>90 días</td></tr></table>
<p>La pequeña variación de la distancia no alcanza para causar las estaciones, pero sí explica esta diferencia de duraciones.</p>
<p class="clave">💡 Órbita casi circular. La Tierra va más rápido en enero (perihelio): el verano austral es la estación más corta y el invierno austral la más larga.</p>`);

des("estaciones", "fechas", `
<p>Las estaciones astronómicas empiezan en cuatro momentos de la órbita: dos <b>solsticios</b> y dos <b>equinoccios</b>. Las fechas varían un día según el año.</p>
<table class="teo-tabla"><tr><th>Momento</th><th>Fecha aproximada</th><th>En el hemisferio sur</th><th>El Sol</th></tr>
<tr><td>Equinoccio de marzo</td><td>20 de marzo</td><td>Empieza el <b>otoño</b></td><td>Sobre el ecuador celeste: día y noche de unas 12 h en todo el planeta</td></tr>
<tr><td>Solsticio de junio («de Cáncer»)</td><td>21 de junio</td><td>Empieza el <b>invierno</b>; día más corto del año</td><td>En el cenit del trópico de Cáncer; al norte del ecuador celeste</td></tr>
<tr><td>Equinoccio de setiembre</td><td>22–23 de setiembre</td><td>Empieza la <b>primavera</b></td><td>Sobre el ecuador celeste</td></tr>
<tr><td>Solsticio de diciembre («de Capricornio»)</td><td>21 de diciembre</td><td>Empieza el <b>verano</b>; día más largo del año</td><td>En el cenit del trópico de Capricornio; al sur del ecuador celeste</td></tr></table>
<h5>Los extremos del planeta</h5>
<p>Dentro de los <b>círculos polares</b> (a 66,6° de latitud) hay días de verano en que el Sol no se pone (Sol de medianoche) y días de invierno en que no sale. En el solsticio de junio, en el polo sur es de noche las 24 horas, y en el polo norte, de día.</p>
<p class="clave">💡 En el sur: otoño desde el 20/3, invierno desde el 21/6, primavera desde el 22/9, verano desde el 21/12. En los equinoccios, día y noche de 12 h en todo el planeta.</p>`);

des("estaciones", "ecliptica", `
<p>Si pudiéramos ver las estrellas de día, notaríamos que el Sol no está quieto entre ellas: avanza hacia el este cerca de <b>1° por día</b> (360° en un año). Es el reflejo, en el cielo, del movimiento de la Tierra alrededor del Sol. El camino que recorre se llama <b>eclíptica</b>, porque en ella ocurren los eclipses.</p>
<p>La eclíptica está <b>inclinada unos 23,4°</b> respecto del ecuador celeste: es la misma inclinación del eje terrestre, llamada oblicuidad de la eclíptica. Por eso el Sol pasa medio año al norte del ecuador celeste y medio año al sur, y su <b>declinación</b> varía entre +23,4° y −23,4°.</p>
<table class="teo-tabla"><tr><th>Punto de la eclíptica</th><th>Fecha</th><th>Declinación del Sol</th></tr>
<tr><td>Punto Aries (equinoccio)</td><td>20 de marzo</td><td>0°</td></tr>
<tr><td>Solsticio de Cáncer</td><td>21 de junio</td><td>+23,4° (máximo al norte)</td></tr>
<tr><td>Punto Libra (equinoccio)</td><td>22–23 de setiembre</td><td>0°</td></tr>
<tr><td>Solsticio de Capricornio</td><td>21 de diciembre</td><td>−23,4° (máximo al sur)</td></tr></table>
<p>La eclíptica corta al ecuador celeste en dos puntos opuestos: el <b>punto Aries</b> y el <b>punto Libra</b>, que corresponden a los equinoccios. La recta que los une es la intersección de los planos del ecuador celeste y de la eclíptica. A lo largo de la eclíptica están las constelaciones del zodíaco.</p>
<p class="clave">💡 La eclíptica es el camino anual del Sol entre las estrellas (1° por día), inclinado 23,4° respecto al ecuador celeste. Lo corta en los puntos Aries y Libra (equinoccios).</p>`);

des("estaciones", "altura", `
<p>La altura del Sol al mediodía solar depende de la latitud del lugar y de la época del año (la declinación del Sol). En un equinoccio, el Sol está sobre el ecuador celeste y su altura al mediodía es <b>90° − latitud</b>. En los solsticios hay que sumarle o restarle 23,4°.</p>
<table class="teo-tabla"><tr><th>Montevideo (35° S)</th><th>Altura del Sol al mediodía</th><th>Sombra del mediodía</th></tr>
<tr><td>Solsticio de diciembre</td><td>unos <b>78°</b> (55° + 23,4°)</td><td>La más corta del año</td></tr>
<tr><td>Equinoccios</td><td>unos <b>55°</b> (90° − 35°)</td><td>Intermedia</td></tr>
<tr><td>Solsticio de junio</td><td>unos <b>31°</b> (55° − 23,4°)</td><td>La más larga del año</td></tr></table>
<p>Al revés, conociendo la altura del Sol al mediodía en un equinoccio se puede calcular la latitud: latitud = 90° − altura. Así se ubicaban los navegantes.</p>
<h5>Trópicos y cenit</h5>
<p>El Sol solo puede pasar por el <b>cenit</b> en lugares entre los trópicos. El <b>trópico de Capricornio</b> (23,4° S) es la latitud más austral donde ocurre, el 21 de diciembre; el de <b>Cáncer</b> (23,4° N), la más boreal, el 21 de junio.</p>
<p class="uy">🇺🇾 Todo Uruguay está al sur del trópico de Capricornio: aquí el Sol <b>nunca</b> pasa por el cenit; su mayor altura es de unos 78° en diciembre (en Artigas, unos 83°).</p>
<p class="clave">💡 En Montevideo el Sol culmina a unos 78° en diciembre, 55° en los equinoccios y 31° en junio. Nunca llega al cenit: eso solo ocurre entre los trópicos.</p>`);

des("estaciones", "dia", `
<p>A lo largo del año cambian tres cosas que se pueden observar sin instrumentos: el punto por donde sale el Sol, la duración del día y el largo de las sombras.</p>
<table class="teo-tabla"><tr><th>Montevideo</th><th>Sale por</th><th>Duración del día</th><th>Sombra al mediodía</th></tr>
<tr><td>21 de diciembre</td><td>Sudeste</td><td>unas 14 h 25 min (la más larga)</td><td>Muy corta</td></tr>
<tr><td>Equinoccios</td><td>Este exacto</td><td>unas 12 h</td><td>Intermedia</td></tr>
<tr><td>21 de junio</td><td>Noreste</td><td>unas 9 h 55 min (la más corta)</td><td>Muy larga</td></tr></table>
<p>En verano los días son más largos porque el Sol recorre en el cielo un <b>arco más largo</b> sobre el horizonte: sale más al sur, sube más alto y se pone más al sur. En invierno el arco es corto y bajo.</p>
<p>Si se fotografía el amanecer desde el mismo lugar una vez por mes, el punto de salida va y viene por el horizonte, entre el noreste (en junio) y el sudeste (en diciembre). En los <b>solsticios</b> («Sol quieto», en latín) ese punto deja de desplazarse durante unos días y empieza a volver. En los equinoccios pasa más rápido por el este.</p>
<p>En el <b>ecuador</b> el día dura unas 12 horas todo el año; cuanto más cerca de los polos, más extremas son las diferencias, hasta el día o la noche de 24 horas dentro de los círculos polares.</p>
<p class="clave">💡 En verano el Sol sale más al sur, sube más y recorre un arco más largo: días largos y sombras cortas. Los solsticios son los extremos del vaivén del punto de salida.</p>`);

// ═════════════════════ FASES DE LA LUNA ═════════════════════

des("luna", "causa", `
<p>La Luna no tiene luz propia: brilla porque <b>refleja la luz del Sol</b>. En todo momento tiene una mitad iluminada (la que mira al Sol) y una mitad oscura. Mientras gira alrededor de la Tierra, cambia cuánto de esa mitad iluminada vemos desde aquí: eso son las <b>fases</b>.</p>
<figure class="teo-fig"><svg viewBox="0 0 320 210" role="img" aria-label="Fases de la Luna">
<text x="8" y="108" font-size="10" fill="#ffc83d">luz del Sol →</text>
<circle cx="190" cy="105" r="16" fill="#3fa7d6"/><text x="190" y="135" font-size="8" fill="#dfe3ff" text-anchor="middle">Tierra</text>
<circle cx="190" cy="105" r="78" fill="none" stroke="#4a5296" stroke-dasharray="3 4"/>
<g><circle cx="112" cy="105" r="11" fill="#2a2f5a"/><path d="M112 94 A11 11 0 0 0 112 116 Z" fill="#fff6c4"/>
<circle cx="268" cy="105" r="11" fill="#2a2f5a"/><path d="M268 94 A11 11 0 0 0 268 116 Z" fill="#fff6c4"/>
<circle cx="190" cy="27" r="11" fill="#2a2f5a"/><path d="M190 16 A11 11 0 0 0 190 38 Z" fill="#fff6c4"/>
<circle cx="190" cy="183" r="11" fill="#2a2f5a"/><path d="M190 172 A11 11 0 0 0 190 194 Z" fill="#fff6c4"/></g>
<g font-size="8.5" fill="#dfe3ff" text-anchor="middle"><text x="112" y="86">Luna nueva</text><text x="268" y="86">Luna llena</text>
<text x="238" y="20">cuarto menguante</text><text x="238" y="200">cuarto creciente</text></g></svg>
<figcaption>Vista desde arriba del polo norte (la Luna gira en sentido antihorario): la mitad iluminada mira siempre al Sol. Lo que cambia es cuánto de ella se ve desde la Tierra.</figcaption></figure>
<table class="teo-tabla"><tr><th>Fase</th><th>Posición (ángulo Sol–Tierra–Luna)</th><th>Qué vemos</th></tr>
<tr><td>Luna nueva</td><td>0°: la Luna en la dirección del Sol</td><td>La cara oscura: no se ve</td></tr>
<tr><td>Cuarto creciente</td><td>90° al este del Sol</td><td>Mitad del disco iluminado</td></tr>
<tr><td>Luna llena</td><td>180°: opuesta al Sol</td><td>Todo el disco iluminado</td></tr>
<tr><td>Cuarto menguante</td><td>90° al oeste del Sol</td><td>Mitad del disco iluminado (la otra mitad)</td></tr></table>
<p>Un error frecuente es creer que las fases son la sombra de la Tierra sobre la Luna. La sombra de la Tierra solo cae sobre la Luna en los <b>eclipses de Luna</b>, que son raros; las fases ocurren todos los meses.</p>
<p class="clave">💡 La Luna siempre tiene una mitad iluminada por el Sol; las fases muestran cuánto de esa mitad vemos según su posición. No son la sombra de la Tierra.</p>`);

des("luna", "ciclo", `
<p>Las fases se suceden siempre en el mismo orden, en un ciclo que dura <b>29,5 días</b>: el <b>mes sinódico</b> o lunación.</p>
<table class="teo-tabla"><tr><th>Día aproximado</th><th>Fase</th></tr>
<tr><td>0</td><td>Luna nueva</td></tr><tr><td>1 a 6</td><td>Creciente (lo iluminado aumenta)</td></tr>
<tr><td>7</td><td>Cuarto creciente</td></tr><tr><td>8 a 14</td><td>Gibosa creciente</td></tr>
<tr><td>15</td><td>Luna llena</td></tr><tr><td>16 a 21</td><td>Gibosa menguante</td></tr>
<tr><td>22</td><td>Cuarto menguante</td></tr><tr><td>23 a 29</td><td>Menguante (lo iluminado disminuye)</td></tr></table>
<p>Entre una fase principal y la siguiente pasa más o menos una <b>semana</b>; de Luna nueva a Luna llena, unos 15 días. Los «cuartos» se llaman así porque la Luna recorrió <b>un cuarto</b> (o tres cuartos) de su órbita desde la Luna nueva, aunque se vea iluminada la mitad del disco.</p>
<h5>Mes sinódico y mes sidéreo</h5>
<p>La Luna da una vuelta completa respecto a las estrellas en <b>27,3 días</b> (mes sidéreo). Pero para volver a la misma fase tiene que volver a la misma posición respecto al <b>Sol</b>, y mientras tanto la Tierra avanzó en su órbita: la Luna necesita unos dos días más. Por eso el ciclo de fases dura 29,5 días.</p>
<p class="clave">💡 Ciclo de fases: 29,5 días (nueva → cuarto creciente → llena → cuarto menguante, una semana entre cada una). Vuelta respecto a las estrellas: 27,3 días.</p>`);

des("luna", "horarios", `
<p>Como la fase depende del ángulo entre la Luna y el Sol, cada fase se ve a horas determinadas. Basta pensar dónde está el Sol.</p>
<table class="teo-tabla"><tr><th>Fase</th><th>Sale</th><th>Culmina (más alta)</th><th>Se pone</th><th>Se ve</th></tr>
<tr><td>Nueva</td><td>Al amanecer</td><td>Al mediodía</td><td>Al atardecer</td><td>No se ve (está junto al Sol)</td></tr>
<tr><td>Cuarto creciente</td><td>Cerca del mediodía</td><td>Al atardecer</td><td>Cerca de medianoche</td><td>De tarde y primera mitad de la noche</td></tr>
<tr><td>Llena</td><td>Al atardecer</td><td>A <b>medianoche</b></td><td>Al amanecer</td><td>Toda la noche</td></tr>
<tr><td>Cuarto menguante</td><td>Cerca de medianoche</td><td>Al amanecer</td><td>Cerca del mediodía</td><td>Segunda mitad de la noche y de mañana</td></tr></table>
<p>Por eso la Luna se ve de día en muchas fases: el cuarto creciente por la tarde y el cuarto menguante por la mañana. Una creciente fina se ve al atardecer, baja <b>hacia el oeste</b>, cerca de donde se puso el Sol, y se pone poco después. Si la Luna llena acaba de salir, el Sol acaba de ponerse.</p>
<p>Cada día la Luna sale unos <b>50 minutos más tarde</b> que el día anterior (ver «La Luna entre las estrellas»).</p>
<p class="clave">💡 La Luna llena sale al ponerse el Sol y culmina a medianoche. El cuarto creciente se ve de tarde y el menguante de madrugada y mañana.</p>`);

des("luna", "movimiento", `
<p>Si se observa la Luna varias noches seguidas a la misma hora, se ve que se desplaza hacia el <b>este</b> entre las estrellas, unos <b>13° por día</b> (unas 26 veces su propio diámetro aparente). Es el reflejo de su movimiento alrededor de la Tierra. Por ese desplazamiento, la Tierra tiene que girar un poco más cada día para «alcanzarla», y la Luna sale cada día unos <b>50 minutos más tarde</b>.</p>
<h5>Algunas observaciones</h5>
<table class="teo-tabla"><tr><th>Fenómeno</th><th>Explicación</th></tr>
<tr><td>El lado iluminado siempre apunta hacia el Sol</td><td>Es la mitad que recibe su luz</td></tr>
<tr><td>Todos ven la misma fase el mismo día</td><td>La fase depende de la posición Sol–Tierra–Luna, igual para todos; solo cambia cómo se ve orientada según el hemisferio</td></tr>
<tr><td><b>Luz cenicienta</b>: en la creciente fina se ve tenue el resto del disco</td><td>Luz del Sol reflejada por la Tierra que ilumina la parte oscura de la Luna</td></tr>
<tr><td>Vista desde la Luna, la Tierra tiene fases</td><td>Opuestas a las lunares: con Luna llena aquí, allá hay «Tierra nueva»</td></tr>
<tr><td>A veces la Luna se ve más grande</td><td>Su órbita es una elipse: más cerca en el <b>perigeo</b> (unos 363 000 km), más lejos en el <b>apogeo</b> (unos 405 000 km)</td></tr></table>
<p class="clave">💡 La Luna avanza 13° por día hacia el este entre las estrellas: sale 50 minutos más tarde cada día. Su lado iluminado siempre apunta al Sol.</p>`);

des("luna", "forma", `
<p>Todos ven la misma fase el mismo día, pero <b>orientada distinto</b> según el hemisferio, porque un observador del sur ve el cielo «de cabeza» respecto a uno del norte.</p>
<table class="teo-tabla"><tr><th>Fase</th><th>Hemisferio sur (Uruguay)</th><th>Hemisferio norte</th></tr>
<tr><td>Creciente</td><td>Iluminada a la izquierda: forma de <b>C</b></td><td>Iluminada a la derecha: forma de D</td></tr>
<tr><td>Menguante</td><td>Iluminada a la derecha: forma de <b>D</b></td><td>Iluminada a la izquierda: forma de C</td></tr></table>
<p>En el hemisferio norte se dice que la Luna es «mentirosa»: cuando tiene forma de C decrece, y cuando tiene forma de D crece. En el hemisferio sur, en cambio, la letra coincide: <b>C de creciente</b>.</p>
<p>Una regla que vale en cualquier lugar: el lado iluminado <b>apunta hacia el Sol</b>. Al atardecer, la Luna creciente tiene iluminado el lado del oeste, donde se puso el Sol; al amanecer, la menguante tiene iluminado el lado del este. Cerca del horizonte, la creciente fina puede verse «acostada», como una sonrisa.</p>
<p class="clave">💡 Desde el hemisferio sur: creciente = C, menguante = D. En todas partes, el lado iluminado apunta al Sol.</p>`);

des("luna", "cara", `
<p>Desde la Tierra vemos siempre la <b>misma cara</b> de la Luna, con las mismas manchas oscuras (los «mares», llanuras de lava solidificada). Esto no significa que la Luna no gire: gira sobre sí misma exactamente en el mismo tiempo que tarda en dar una vuelta a la Tierra, unos <b>27 días</b>. Es la <b>rotación sincrónica</b>.</p>
<p>Si la Luna no rotara, mientras gira alrededor de la Tierra nos iría mostrando caras distintas a lo largo del mes. Esta sincronización la produjeron, hace mucho, las <b>fuerzas de marea</b> de la Tierra, que fueron frenando la rotación de la Luna. La mayoría de los satélites grandes del Sistema Solar también tienen rotación sincrónica.</p>
<p>La «cara oculta» no es un «lado oscuro»: recibe la luz del Sol igual que la visible, solo que nunca mira hacia la Tierra. En Luna nueva, de hecho, la cara oculta está completamente iluminada. Se fotografió por primera vez en 1959 con una sonda.</p>
<p class="clave">💡 La Luna rota en el mismo tiempo que tarda en girar alrededor de la Tierra: por eso muestra siempre la misma cara. La cara oculta también recibe luz del Sol.</p>`);

// ═════════════════════ ECLIPSES ═════════════════════

des("eclipses", "tipos", `
<p>Un <b>eclipse</b> ocurre cuando un astro se interpone entre otro y la luz del Sol, y proyecta su sombra. Entre el Sol, la Tierra y la Luna hay dos tipos:</p>
<figure class="teo-fig"><svg viewBox="0 0 320 170" role="img" aria-label="Geometría de los eclipses">
<circle cx="20" cy="45" r="16" fill="#ffc83d"/><circle cx="150" cy="45" r="5" fill="#ccc"/><circle cx="260" cy="45" r="14" fill="#3fa7d6"/>
<path d="M20 29 L150 40 L262 44 M20 61 L150 50 L262 46" stroke="#fff6c4" stroke-width=".7" fill="none"/><path d="M150 40 L250 46 L150 50 Z" fill="#000" opacity=".7"/>
<text x="160" y="80" font-size="9" fill="#dfe3ff" text-anchor="middle">Eclipse de Sol: Sol – Luna – Tierra (Luna nueva)</text>
<circle cx="20" cy="125" r="16" fill="#ffc83d"/><circle cx="150" cy="125" r="14" fill="#3fa7d6"/><circle cx="270" cy="125" r="5" fill="#a33"/>
<path d="M150 111 L280 120 L280 130 L150 139 Z" fill="#000" opacity=".6"/>
<text x="160" y="160" font-size="9" fill="#dfe3ff" text-anchor="middle">Eclipse de Luna: Sol – Tierra – Luna (Luna llena)</text></svg>
<figcaption>Esquema, no a escala.</figcaption></figure>
<table class="teo-tabla"><tr><th></th><th>Eclipse de Sol</th><th>Eclipse de Luna</th></tr>
<tr><td>Orden</td><td>Sol – Luna – Tierra</td><td>Sol – Tierra – Luna</td></tr>
<tr><td>Qué sombra y dónde</td><td>La sombra de la <b>Luna</b> cae sobre la Tierra</td><td>La sombra de la <b>Tierra</b> cae sobre la Luna</td></tr>
<tr><td>Fase lunar</td><td>Solo en <b>Luna nueva</b></td><td>Solo en <b>Luna llena</b></td></tr>
<tr><td>Desde dónde se ve</td><td>Solo desde una zona de la Tierra (la totalidad, en una franja angosta)</td><td>Desde toda la mitad de la Tierra donde es de noche</td></tr>
<tr><td>Duración de la fase total</td><td>Pocos minutos (máximo unos 7,5)</td><td>Hasta más de una hora y media</td></tr>
<tr><td>Cómo mirarlo</td><td>Solo con filtros certificados o proyección</td><td>A simple vista, sin peligro</td></tr></table>
<p>Toda sombra tiene dos partes: la <b>umbra</b>, donde la luz del Sol está totalmente tapada, y la <b>penumbra</b>, donde está tapada en parte. Según en qué parte de la sombra esté el observador (en un eclipse de Sol) o la Luna (en un eclipse de Luna), el eclipse es total, parcial o penumbral.</p>
<p class="clave">💡 Eclipse de Sol: la Luna tapa al Sol (Luna nueva). Eclipse de Luna: la sombra de la Tierra cae sobre la Luna (Luna llena).</p>`);

des("eclipses", "ocultaciones", `
<p>En general, un eclipse es la interposición de un astro (a) entre otro (b) y un observador o una fuente de luz (c). La astronomía usa tres palabras según el tamaño de los cuerpos:</p>
<table class="teo-tabla"><tr><th>Término</th><th>Qué pasa</th><th>Ejemplos</th></tr>
<tr><td><b>Eclipse</b></td><td>Un cuerpo entra en la sombra de otro, o lo tapa con un tamaño aparente parecido</td><td>Eclipses de Sol y de Luna; las lunas de Júpiter entrando en su sombra</td></tr>
<tr><td><b>Ocultación</b></td><td>Un cuerpo de tamaño aparente grande tapa por completo a uno mucho más chico</td><td>La Luna tapando una estrella o un planeta (en sentido estricto, un eclipse de Sol es una ocultación del Sol por la Luna)</td></tr>
<tr><td><b>Tránsito</b></td><td>Un cuerpo chico pasa por delante de uno grande sin taparlo</td><td>Mercurio o Venus cruzando el disco del Sol, como un pequeño punto negro; un exoplaneta pasando delante de su estrella</td></tr></table>
<p>Los tránsitos de exoplanetas son hoy el método que más planetas descubrió: cuando el planeta pasa delante, el brillo de la estrella baja un poquito, una y otra vez, con un período regular.</p>
<p class="clave">💡 Ocultación: lo grande tapa a lo chico. Tránsito: lo chico pasa por delante de lo grande. Eclipse de Sol: Sol–Luna–Tierra; de Luna: Sol–Tierra–Luna.</p>`);

des("eclipses", "nodos", `
<p>Si los eclipses de Sol ocurren en Luna nueva y los de Luna en Luna llena, ¿por qué no hay dos eclipses por mes? Porque la órbita de la Luna está <b>inclinada unos 5°</b> respecto a la eclíptica. La mayoría de los meses, la Luna nueva pasa un poco por encima o por debajo del Sol, y la Luna llena por encima o por debajo de la sombra de la Tierra.</p>
<p>La órbita lunar cruza la eclíptica en dos puntos, los <b>nodos</b>. Solo hay eclipse cuando la Luna nueva o llena ocurre <b>cerca de un nodo</b>, es decir, cuando Sol, Tierra y Luna quedan alineados casi en línea recta. Eso pasa en dos «temporadas de eclipses» por año, separadas por unos <b>6 meses</b>; en cada temporada hay al menos un eclipse de Sol y casi siempre uno de Luna.</p>
<table class="teo-tabla"><tr><th>Dato</th><th>Valor</th></tr>
<tr><td>Inclinación de la órbita lunar</td><td>unos 5°</td></tr>
<tr><td>Temporadas de eclipses</td><td>2 por año, cada unos 6 meses</td></tr>
<tr><td>Eclipses de Sol por año</td><td>al menos 2 (aunque sean parciales), como mucho 5</td></tr>
<tr><td>Ciclo de Saros</td><td>18 años y 11 días: se repiten eclipses de características parecidas</td></tr></table>
<p>El <b>ciclo de Saros</b> ya lo conocían los babilonios y permitía predecir eclipses. No hay que confundirlo con el ciclo de Metón (19 años), que repite las fases de la Luna en las mismas fechas del calendario.</p>
<p class="clave">💡 La órbita lunar está inclinada 5°: solo hay eclipses cuando la Luna nueva o llena cae cerca de un nodo, en temporadas cada 6 meses. El Saros (18 años 11 días) los repite.</p>`);

des("eclipses", "solar", `
<p>Hay una coincidencia notable: el Sol es unas <b>400 veces más grande</b> que la Luna, pero está unas <b>400 veces más lejos</b>. Por eso los dos se ven casi del mismo tamaño en el cielo (medio grado), y la Luna puede tapar justo al Sol.</p>
<table class="teo-tabla"><tr><th>Tipo</th><th>Cuándo</th><th>Qué se ve</th></tr>
<tr><td><b>Total</b></td><td>El observador está en la umbra de la Luna</td><td>El Sol queda completamente tapado: aparece la <b>corona</b>, oscurece, se ven planetas y estrellas brillantes</td></tr>
<tr><td><b>Anular</b></td><td>La Luna está cerca del <b>apogeo</b> y se ve más chica que el Sol</td><td>Un anillo de Sol alrededor de la Luna; no oscurece del todo</td></tr>
<tr><td><b>Parcial</b></td><td>El observador está en la penumbra</td><td>La Luna «muerde» una parte del Sol</td></tr></table>
<p>La sombra total de la Luna (la umbra) es pequeña al llegar a la Tierra: forma una <b>franja angosta</b> de unos cientos de kilómetros, y solo desde ella el eclipse es total. La totalidad dura como mucho unos <b>7,5 minutos</b> en un lugar; las fases parciales, antes y después, duran más de una hora. Desde una zona mucho más amplia, a los costados de la franja, el eclipse se ve parcial.</p>
<p>Durante la totalidad se ve la <b>corona solar</b>, la atmósfera exterior del Sol, que normalmente queda oculta por el brillo de la fotosfera.</p>
<p class="clave">💡 Sol 400 veces más grande y 400 veces más lejos: misma medida aparente. Total (umbra, franja angosta, hasta 7,5 min), anular (Luna en el apogeo), parcial (penumbra).</p>`);

des("eclipses", "lunar", `
<p>En un eclipse de Luna, la Luna llena pasa por la sombra de la Tierra, que es mucho más grande que ella. Por eso los eclipses de Luna duran más y se ven desde toda la mitad de la Tierra donde es de noche.</p>
<table class="teo-tabla"><tr><th>Tipo</th><th>Por dónde pasa la Luna</th><th>Qué se ve</th></tr>
<tr><td><b>Penumbral</b></td><td>Solo por la penumbra</td><td>Un oscurecimiento leve, que a veces pasa desapercibido</td></tr>
<tr><td><b>Parcial</b></td><td>En parte por la umbra</td><td>Una «mordida» oscura y curva en el disco</td></tr>
<tr><td><b>Total</b></td><td>Entera por la umbra</td><td>La Luna se ve <b>rojiza</b>; la totalidad puede durar más de una hora</td></tr></table>
<h5>Por qué se ve roja</h5>
<p>Aunque esté dentro de la sombra, a la Luna le llega algo de luz: la atmósfera de la Tierra <b>refracta</b> (desvía) la luz del Sol hacia la sombra y, al atravesarla, filtra la luz azul y deja pasar sobre todo la <b>roja</b>, igual que en los atardeceres. Es como si a la Luna le llegara la luz de todos los amaneceres y atardeceres de la Tierra a la vez.</p>
<p>El eclipse de Luna ocurre <b>en el mismo instante para todos</b> los que tienen la Luna sobre el horizonte (aunque a distinta hora local), y se mira a simple vista sin ningún peligro.</p>
<p class="clave">💡 La sombra de la Tierra es grande: el eclipse de Luna se ve desde media Tierra y la totalidad dura más de una hora. La Luna se ve roja por la luz refractada por nuestra atmósfera.</p>`);

des("eclipses", "visibilidad", `
<p>Los <b>mapas de eclipses</b> muestran desde dónde se ve cada eclipse. En un eclipse de Sol, la sombra de la Luna recorre la superficie de la Tierra de <b>oeste a este</b> en unas pocas horas, porque la Luna avanza en su órbita más rápido de lo que gira la superficie terrestre. En el mapa se dibuja:</p>
<table class="teo-tabla"><tr><th>Zona del mapa</th><th>Qué se ve desde ahí</th></tr>
<tr><td>Franja angosta (camino de la umbra)</td><td>Eclipse total (o anular)</td></tr>
<tr><td>Zona amplia a los costados</td><td>Eclipse parcial, más profundo cuanto más cerca de la franja</td></tr>
<tr><td>Fuera de la penumbra</td><td>Nada</td></tr></table>
<p>Hay eclipses totales de Sol cada uno o dos años en algún lugar del planeta, pero en franjas distintas: en un <b>lugar fijo</b>, un eclipse total se repite en promedio cada unos <b>375 años</b>. Por eso mucha gente viaja para verlos.</p>
<p>Durante la totalidad baja la temperatura, el cielo oscurece como en un crepúsculo, aparecen los planetas y las estrellas brillantes y los animales se comportan como al anochecer.</p>
<p>En un eclipse de <b>Luna</b>, en cambio, el mapa muestra la mitad de la Tierra que tiene la Luna sobre el horizonte: todos ven el eclipse <b>al mismo tiempo</b>, aunque en su hora local.</p>
<p class="uy">🇺🇾 Con Stellarium o los mapas de la NASA se puede saber qué eclipses se verán desde Uruguay y a qué hora.</p>
<p class="clave">💡 Eclipse de Sol: franja de totalidad angosta que recorre la Tierra de oeste a este, rodeada de una zona de parcialidad. Eclipse de Luna: lo ve a la vez toda la mitad nocturna.</p>`);

des("eclipses", "seguridad", `
<p>Mirar el Sol directamente es peligroso <b>siempre</b>, también durante un eclipse parcial o anular: la parte del Sol que queda descubierta sigue siendo intensísima. La luz y el infrarrojo concentrados por el ojo pueden causar una <b>lesión permanente en la retina</b>, que además no duele al producirse, así que uno no se da cuenta del daño.</p>
<table class="teo-tabla"><tr><th>Método</th><th>¿Es seguro?</th></tr>
<tr><td>Anteojos o filtros certificados para observación solar (norma ISO 12312-2)</td><td>✅ Sí, si están sanos</td></tr>
<tr><td>Proyección: formar la imagen del Sol sobre una pantalla con un agujerito, un binocular o un telescopio, y mirar la pantalla</td><td>✅ Sí: nunca se mira el Sol</td></tr>
<tr><td>Vidrio de soldador de grado 14</td><td>✅ Sí</td></tr>
<tr><td>Lentes de sol, aunque sean oscuros o se usen varios juntos</td><td>❌ No</td></tr>
<tr><td>Radiografías, vidrios ahumados, CD, negativos de fotos</td><td>❌ No</td></tr>
<tr><td>Telescopio o binoculares sin filtro solar delante del objetivo</td><td>❌ Nunca: concentran la luz y dañan el ojo en un instante</td></tr></table>
<p>El eclipse de <b>Luna</b>, en cambio, se mira a simple vista sin ningún peligro: la Luna eclipsada es todavía más oscura que la Luna llena.</p>
<p class="clave">⚠️ El Sol solo se mira con filtros certificados o por proyección. Los lentes de sol y las radiografías no protegen.</p>`);

des("eclipses", "cultural", `
<p>Los eclipses de Sol, por su carácter repentino y espectacular, impresionaron a todas las culturas. Muchas los explicaban con un animal o un monstruo que devoraba al Sol (un dragón en China, un jaguar en América) y los vivían como presagios: se hacía ruido para espantar a la bestia.</p>
<table class="teo-tabla"><tr><th>Momento</th><th>Qué aportó</th></tr>
<tr><td>Babilonia</td><td>Registros de siglos que permitieron descubrir el ciclo de Saros y predecir eclipses</td></tr>
<tr><td>585 a. C.</td><td>Según la tradición griega, <b>Tales de Mileto</b> predijo un eclipse de Sol; ocurrió durante una batalla entre medos y lidios, que asustados firmaron la paz</td></tr>
<tr><td>Siglo IV a. C.</td><td><b>Aristóteles</b> notó que la sombra de la Tierra sobre la Luna en los eclipses es siempre <b>curva</b>: prueba de que la Tierra es esférica</td></tr>
<tr><td>Siglo III a. C.</td><td>Aristarco usó los eclipses de Luna para estimar el tamaño de la Luna respecto de la Tierra</td></tr>
<tr><td>1919</td><td>En un eclipse total se midió que la luz de las estrellas cercanas al Sol se desvía: se confirmó la <b>relatividad general</b> de Einstein</td></tr></table>
<p>Hoy los eclipses se predicen al minuto con siglos de anticipación, y siguen siendo una oportunidad para estudiar la corona solar.</p>
<p class="clave">💡 De presagio a predicción: los babilonios hallaron el Saros, Aristóteles dedujo la Tierra esférica por la sombra curva y en 1919 un eclipse confirmó la relatividad.</p>`);

// ═════════════════════ CALENDARIO ═════════════════════

des("calendario", "unidades", `
<p>Medir el tiempo fue una de las primeras tareas de la astronomía. Los calendarios se basan en tres ciclos del cielo, que lamentablemente no encajan entre sí en números enteros.</p>
<table class="teo-tabla"><tr><th>Unidad</th><th>Ciclo astronómico</th><th>Duración</th></tr>
<tr><td><b>Día solar</b></td><td>Tiempo entre dos pasos del Sol por el meridiano (rotación de la Tierra respecto al Sol)</td><td>24 h en promedio</td></tr>
<tr><td><b>Mes</b></td><td>Ciclo de las fases de la Luna (mes sinódico)</td><td>29,5 días</td></tr>
<tr><td><b>Año trópico</b></td><td>Ciclo de las estaciones (de un equinoccio de marzo al siguiente)</td><td><b>365,2422 días</b> = 365 días, 5 h, 48 min, 46 s</td></tr>
<tr><td>Semana</td><td>No es un ciclo astronómico: honra a los 7 astros «errantes» visibles</td><td>7 días</td></tr></table>
<p>El problema central del calendario es que el año trópico no tiene un número entero de días: le sobran casi <b>6 horas</b> sobre 365. Si se usara siempre un año de 365 días, las estaciones se adelantarían un día cada 4 años y, en unos siglos, el verano caería en junio. Los meses de nuestro calendario (28 a 31 días) nacieron del ciclo lunar, pero hoy ya no siguen a la Luna.</p>
<h5>Los días de la semana</h5>
<p>Vienen de los siete astros que se mueven entre las estrellas a simple vista: Sol (domingo, en inglés <i>Sunday</i>), Luna (lunes), Marte (martes), Mercurio (miércoles), Júpiter (jueves), Venus (viernes) y Saturno (sábado, en inglés <i>Saturday</i>).</p>
<p class="clave">💡 Día (rotación), mes (fases lunares, 29,5 d) y año trópico (estaciones, 365,2422 d). Al año le sobran casi 6 h: por eso existen los bisiestos.</p>`);

des("calendario", "juliano", `
<p>En el año 46 a. C., <b>Julio César</b> reformó el desordenado calendario romano con ayuda del astrónomo Sosígenes de Alejandría. El <b>calendario juliano</b> tenía 365 días y agregaba un día extra <b>cada 4 años, sin excepciones</b> (el año bisiesto). El año medio quedaba en <b>365,25 días</b>.</p>
<p>Era una muy buena aproximación, pero no perfecta: el año juliano es unos <b>11 minutos más largo</b> que el año trópico. Esa pequeña diferencia se acumula: un día cada unos <b>128 años</b>. En el siglo XVI el calendario ya llevaba unos 10 días de atraso respecto a las estaciones: el equinoccio de marzo caía alrededor del 11 de marzo, y eso complicaba el cálculo de la fecha de la Pascua.</p>
<table class="teo-tabla"><tr><th></th><th>Juliano</th><th>Año trópico real</th></tr>
<tr><td>Año medio</td><td>365,25 días</td><td>365,2422 días</td></tr>
<tr><td>Diferencia</td><td colspan="2">unos 11 minutos por año → 1 día cada 128 años</td></tr></table>
<p class="clave">💡 Julio César (46 a. C.): bisiesto cada 4 años sin excepción, año de 365,25 días. Algo más largo que el real: se atrasaba un día cada 128 años.</p>`);

des("calendario", "gregoriano", `
<p>En <b>1582</b> el papa <b>Gregorio XIII</b> aprobó una reforma con dos medidas:</p>
<p>1) <b>Corregir el atraso acumulado</b>: se suprimieron 10 días. Al jueves 4 de octubre de 1582 le siguió el <b>viernes 15 de octubre</b>. La semana siguió su curso normal.</p>
<p>2) <b>Evitar que el atraso volviera a acumularse</b>: se quitaron 3 bisiestos cada 400 años. La regla actual es:</p>
<table class="teo-tabla"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>Es bisiesto si es divisible por 4…</td><td>2024, 2028 sí; 2026 no</td></tr>
<tr><td>…salvo los años seculares (terminados en 00)…</td><td>1900, 2100, 2200, 2300 no</td></tr>
<tr><td>…que solo son bisiestos si son divisibles por 400</td><td>1600, 2000, 2400 sí</td></tr></table>
<p>Con esto el año medio queda en <b>365,2425 días</b>, apenas 26 segundos más largo que el trópico: un día de diferencia cada más de 3000 años. Es el calendario que usamos hoy. Algunos países tardaron mucho en adoptarlo (Inglaterra en 1752, Rusia en 1918).</p>
<p class="clave">💡 1582: se saltaron 10 días (del jueves 4 al viernes 15 de octubre). Bisiesto: divisible por 4, salvo los años terminados en 00 que no sean divisibles por 400.</p>`);

des("calendario", "precesion", `
<p>El eje de la Tierra no apunta siempre exactamente a la misma dirección: gira lentamente, como el eje de un trompo que bambolea, describiendo un cono. Completa una vuelta en unos <b>26 000 años</b>. Es la <b>precesión</b>, causada por la atracción del Sol y de la Luna sobre el abultamiento ecuatorial de la Tierra.</p>
<table class="teo-tabla"><tr><th>Consecuencia</th><th>Explicación</th></tr>
<tr><td>Cambia la «estrella polar»</td><td>Hoy el polo norte celeste está junto a Polaris; dentro de unos 12 000 años estará cerca de Vega</td></tr>
<tr><td>Los equinoccios se desplazan entre las estrellas</td><td>El punto Aries retrocede unos 1,4° por siglo: hace 2000 años estaba en Aries, hoy está en Piscis</td></tr>
<tr><td>Los signos astrológicos ya no coinciden con las constelaciones</td><td>Las fechas de los signos se fijaron hace unos 2000 años</td></tr>
<tr><td>Año trópico ≠ año sidéreo</td><td>El año de las estaciones (trópico, 365,2422 d) es unos 20 minutos más corto que la vuelta completa respecto a las estrellas (sidéreo, 365,2564 d)</td></tr></table>
<p>El calendario sigue al <b>año trópico</b> y no al sidéreo, porque lo que importa en la vida diaria es que las estaciones caigan siempre en las mismas fechas.</p>
<p class="clave">💡 Precesión: el eje gira como un trompo en 26 000 años. Cambia la estrella polar, se corren los equinoccios y el año trópico es 20 min más corto que el sidéreo.</p>`);

des("calendario", "lunares", `
<p>No todas las culturas eligieron el Sol para su calendario. Hay tres grandes tipos:</p>
<table class="teo-tabla"><tr><th>Tipo</th><th>Cómo funciona</th><th>Ejemplo</th><th>Consecuencia</th></tr>
<tr><td><b>Solar</b></td><td>Sigue el año trópico; los meses son convencionales</td><td>Gregoriano</td><td>Las estaciones caen siempre en las mismas fechas</td></tr>
<tr><td><b>Lunar</b></td><td>12 meses lunares de 29 o 30 días: unos <b>354 días</b></td><td>Islámico</td><td>Es 11 días más corto que el año solar: sus fiestas (como el Ramadán) recorren todas las estaciones en unos 33 años</td></tr>
<tr><td><b>Lunisolar</b></td><td>Meses lunares, y cada algunos años se <b>agrega un mes</b> para no separarse del año solar</td><td>Hebreo, chino</td><td>Las fiestas caen siempre en la misma estación, pero en fechas que varían</td></tr></table>
<h5>La Pascua y la Semana de Turismo</h5>
<p>Nuestro calendario conserva una regla lunisolar: la <b>Pascua</b> cae el <b>primer domingo después de la primera Luna llena posterior al equinoccio de marzo</b>. Por eso cambia de fecha cada año (entre el 22 de marzo y el 25 de abril), y con ella la Semana de Turismo en Uruguay.</p>
<p class="clave">💡 Lunar (islámico, 354 d, sus fiestas cambian de estación), lunisolar (hebreo, chino: agrega un mes cada tanto), solar (gregoriano). La Pascua usa una regla lunisolar.</p>`);

des("calendario", "hora", `
<p>La <b>hora solar</b> de un lugar marca las 12 cuando el Sol cruza su meridiano. Como la Tierra gira <b>15° por hora</b> de oeste a este, el mediodía solar llega antes a los lugares que están más al este: cada 15° de longitud hacia el este, la hora solar se adelanta 1 hora (cada 1°, 4 minutos).</p>
<p>Si cada ciudad usara su hora solar, los relojes de dos pueblos vecinos marcarían horas distintas. Por eso se adoptaron los <b>husos horarios</b>: franjas de unos <b>15° de longitud</b> en las que todos usan la hora solar de un meridiano central, contando desde Greenwich (UTC, meridiano 0°).</p>
<table class="teo-tabla"><tr><th>Uruguay</th><th>Valor</th></tr>
<tr><td>Hora oficial</td><td>UTC−3: hora solar del meridiano <b>45° O</b></td></tr>
<tr><td>Longitud de Montevideo</td><td>unos 56° O: 11° más al oeste que el meridiano 45° O</td></tr>
<tr><td>Diferencia</td><td>11° × 4 min ≈ <b>45 minutos</b></td></tr>
<tr><td>Mediodía solar en Montevideo</td><td>cerca de las <b>12:45</b> de la hora oficial (±16 min según la época)</td></tr></table>
<p>Ese «±16 minutos» se debe a la <b>ecuación del tiempo</b> (ver «Historia del calendario»): el mediodía solar no cae todos los días a la misma hora del reloj.</p>
<p class="clave">💡 15° de longitud = 1 hora. Uruguay usa la hora del meridiano 45° O; Montevideo está a 56° O, así que el mediodía solar es cerca de las 12:45.</p>`);

des("calendario", "historia", `
<p>Muchos rasgos de nuestro calendario son herencias históricas:</p>
<table class="teo-tabla"><tr><th>Rasgo</th><th>Origen</th></tr>
<tr><td>Año de 365 días</td><td>Egipto. La <b>salida helíaca de Sirio</b> (su primera aparición antes del amanecer) anunciaba la crecida anual del Nilo</td></tr>
<tr><td>Setiembre, octubre, noviembre, diciembre = 7.º, 8.º, 9.º y 10.º</td><td>El año romano empezaba en marzo</td></tr>
<tr><td>Julio y agosto</td><td>Homenajes a Julio César y al emperador Augusto</td></tr>
<tr><td>Febrero corto y con el día bisiesto</td><td>Era el último mes del antiguo año romano</td></tr>
<tr><td>Días de la semana</td><td>Los siete astros errantes</td></tr></table>
<h5>La ecuación del tiempo</h5>
<p>El mediodía solar no cae todos los días a la misma hora del reloj: se adelanta o atrasa hasta unos <b>16 minutos</b> según la época del año. Se debe a dos causas: la órbita elíptica (la Tierra va más rápido en enero) y la inclinación del eje. Los relojes usan un «Sol medio» que avanza siempre igual; la diferencia con el Sol verdadero es la ecuación del tiempo.</p>
<h5>La línea de cambio de fecha</h5>
<p>Si se da la vuelta al mundo hacia el este, se adelanta el reloj una hora por huso, y al volver se habría ganado un día. Para evitarlo existe la <b>línea internacional de cambio de fecha</b>, cerca del meridiano 180°, en el Pacífico: al cruzarla viajando hacia el <b>este</b> se <b>resta</b> un día (se repite la fecha) y viajando hacia el <b>oeste</b> se <b>suma</b> uno.</p>
<p class="clave">💡 Herencias: año egipcio (Sirio y el Nilo), meses romanos, julio y agosto por César y Augusto. Ecuación del tiempo: hasta ±16 min. Línea de cambio de fecha: meridiano 180°.</p>`);

// ═════════════════════ SISTEMA SOLAR ═════════════════════

des("sistema", "historia", `
<p>Durante casi dos mil años se creyó que la Tierra estaba quieta en el centro del Universo. Cambiar esa idea fue una de las grandes revoluciones de la ciencia.</p>
<table class="teo-tabla"><tr><th>Quién</th><th>Cuándo</th><th>Qué propuso o descubrió</th></tr>
<tr><td>Aristarco de Samos</td><td>Siglo III a. C.</td><td>Primera propuesta de que la Tierra gira alrededor del Sol; no fue aceptada</td></tr>
<tr><td>Ptolomeo</td><td>Siglo II</td><td>Modelo <b>geocéntrico</b>: la Tierra inmóvil en el centro; los planetas giran en círculos pequeños (epiciclos) que a su vez giran alrededor de la Tierra</td></tr>
<tr><td>Copérnico</td><td>1543</td><td>Modelo <b>heliocéntrico</b>: el Sol en el centro; la Tierra es un planeta que gira alrededor del Sol y rota sobre sí misma</td></tr>
<tr><td>Tycho Brahe</td><td>fines del siglo XVI</td><td>Las observaciones a simple vista más precisas de su época</td></tr>
<tr><td>Galileo</td><td>1609–1610</td><td>Con el telescopio vio las <b>fases de Venus</b> (completas, solo posibles si Venus gira alrededor del Sol), las <b>lunas de Júpiter</b> (no todo gira alrededor de la Tierra), montañas en la Luna y manchas en el Sol</td></tr>
<tr><td>Kepler</td><td>1609–1619</td><td>Con los datos de Tycho: las órbitas son <b>elipses</b> (sus tres leyes)</td></tr>
<tr><td>Newton</td><td>1687</td><td>La <b>gravitación universal</b> explica las leyes de Kepler: la misma fuerza hace caer una manzana y mantiene a la Luna en órbita</td></tr></table>
<h5>El movimiento retrógrado</h5>
<p>Los planetas avanzan entre las estrellas hacia el este, pero a veces parecen frenarse, ir hacia atrás (hacia el oeste) y luego retomar: es el <b>movimiento retrógrado</b>. Ptolomeo lo explicaba con los epiciclos. Con el modelo heliocéntrico la explicación es simple: la Tierra, que va más rápido en su órbita, <b>adelanta</b> a los planetas exteriores (como Marte), y mientras lo hace, el planeta parece retroceder, igual que un auto que pasamos en la ruta parece ir hacia atrás.</p>
<p class="clave">💡 Del geocentrismo (Ptolomeo) al heliocentrismo (Copérnico). Galileo lo apoyó con el telescopio (fases de Venus, lunas de Júpiter); Kepler halló las elipses y Newton la gravitación.</p>`);

des("sistema", "estructura", `
<p>El Sistema Solar es el Sol y todo lo que gira a su alrededor. El Sol concentra el <b>99,8 %</b> de su masa; el resto (planetas, lunas, asteroides, cometas) suma apenas un 0,2 %, casi todo en Júpiter.</p>
<table class="teo-tabla"><tr><th>Región, desde el Sol hacia afuera</th><th>Qué hay</th></tr>
<tr><td>Planetas rocosos (interiores)</td><td>Mercurio, Venus, Tierra, Marte: chicos, densos, con superficie sólida</td></tr>
<tr><td>Cinturón principal de asteroides</td><td>Entre Marte y Júpiter: millones de rocas; el mayor objeto es el planeta enano Ceres</td></tr>
<tr><td>Planetas gigantes</td><td>Júpiter y Saturno (<b>gigantes gaseosos</b>, de hidrógeno y helio); Urano y Neptuno (<b>gigantes helados</b>, con mucha agua, amoníaco y metano)</td></tr>
<tr><td>Cinturón de Kuiper</td><td>Más allá de Neptuno (30–50 UA): cuerpos helados, como Plutón y Eris; origen de los cometas de período corto</td></tr>
<tr><td>Nube de Oort</td><td>Una enorme esfera de núcleos de cometas, hasta alrededor de un año luz; origen de los cometas de período largo</td></tr></table>
<p>Todos los planetas giran alrededor del Sol en el mismo sentido y casi en el mismo plano (por eso se ven cerca de la eclíptica): es una huella de su origen en un disco giratorio.</p>
<p class="clave">💡 Rocosos, cinturón de asteroides, gigantes (gaseosos y helados), cinturón de Kuiper y nube de Oort. El Sol tiene el 99,8 % de la masa.</p>`);

des("sistema", "sol", `
<p>El Sol es una <b>estrella</b> como tantas otras, de tamaño mediano y color amarillo (tipo espectral G2), la más cercana y la única que podemos estudiar en detalle. Tiene unos <b>4600 millones de años</b>: está a la mitad de su vida.</p>
<table class="teo-tabla"><tr><th>Dato</th><th>Valor aproximado</th></tr>
<tr><td>Diámetro</td><td>1,4 millones de km: <b>109 veces</b> el de la Tierra</td></tr>
<tr><td>Masa</td><td>333 000 veces la de la Tierra (99,8 % del Sistema Solar)</td></tr>
<tr><td>Composición</td><td><b>74 % hidrógeno, 25 % helio</b>, 1 % elementos más pesados</td></tr>
<tr><td>Temperatura de la superficie</td><td>unos 5800 K</td></tr>
<tr><td>Temperatura del núcleo</td><td>unos 15 millones de K</td></tr>
<tr><td>Rotación</td><td>unos 25 días en el ecuador, más lenta en los polos</td></tr>
<tr><td>Magnitud aparente</td><td>−26,7</td></tr></table>
<h5>Las capas del Sol</h5>
<table class="teo-tabla"><tr><th>Capa (de adentro hacia afuera)</th><th>Qué pasa</th></tr>
<tr><td><b>Núcleo</b></td><td>Se produce la energía por <b>fusión nuclear</b>: el hidrógeno se convierte en helio</td></tr>
<tr><td>Zona radiativa</td><td>La energía avanza como radiación, muy lentamente</td></tr>
<tr><td>Zona convectiva</td><td>El gas caliente sube y el frío baja, como el agua al hervir</td></tr>
<tr><td><b>Fotosfera</b></td><td>La «superficie» visible, de donde sale la luz; allí aparecen las manchas</td></tr>
<tr><td>Cromosfera</td><td>Capa rojiza, fina, visible un instante en los eclipses totales</td></tr>
<tr><td><b>Corona</b></td><td>Atmósfera exterior, tenue y muy caliente (más de un millón de grados); se ve en los eclipses totales</td></tr></table>
<p>El Sol no es sólido: es una esfera de gas (plasma) y no rota como un cuerpo rígido. Su ecuador gira más rápido que sus polos.</p>
<p class="clave">💡 Estrella mediana, 109 veces el diámetro terrestre, de hidrógeno y helio. Energía por fusión en el núcleo; vemos la fotosfera; la corona aparece en los eclipses totales.</p>`);

des("sistema", "actividad", `
<p>El Sol no es siempre igual: tiene una <b>actividad</b> que cambia, controlada por su campo magnético.</p>
<table class="teo-tabla"><tr><th>Fenómeno</th><th>Qué es</th></tr>
<tr><td><b>Manchas solares</b></td><td>Zonas de la fotosfera donde el campo magnético es intenso y frena la convección: están más <b>frías</b> (unos 4000 K) que su entorno y por eso se ven oscuras</td></tr>
<tr><td><b>Ciclo solar</b></td><td>La cantidad de manchas sube y baja en un ciclo de unos <b>11 años</b>; en el máximo hay más fulguraciones</td></tr>
<tr><td>Fulguraciones</td><td>Explosiones de energía en zonas activas</td></tr>
<tr><td>Eyecciones de masa coronal</td><td>Enormes nubes de partículas lanzadas al espacio</td></tr>
<tr><td><b>Viento solar</b></td><td>Flujo continuo de partículas cargadas que sale del Sol en todas direcciones y llega más allá de Neptuno</td></tr></table>
<h5>Efectos en la Tierra</h5>
<p>El <b>campo magnético terrestre</b> desvía la mayor parte de las partículas del Sol y nos protege. Las que logran entrar cerca de los polos chocan con la atmósfera y producen las <b>auroras</b> (australes en el sur, boreales en el norte). Las tormentas solares fuertes pueden dañar satélites, afectar el GPS y las comunicaciones por radio e incluso provocar apagones.</p>
<p>Siguiendo el desplazamiento de las manchas sobre el disco, <b>Galileo</b> comprobó que el Sol rota.</p>
<p class="clave">⚠️ Las manchas solares solo se observan por proyección o con filtros solares certificados.</p>
<p class="clave">💡 Manchas: zonas más frías, con un ciclo de 11 años. Viento solar y tormentas producen auroras; el campo magnético terrestre nos protege.</p>`);

des("sistema", "planeta", `
<p>Hasta 2006 no había una definición oficial de planeta. El descubrimiento de <b>Eris</b>, más allá de Neptuno y de tamaño parecido a Plutón, obligó a decidir: ¿era el décimo planeta? La Unión Astronómica Internacional estableció tres categorías:</p>
<table class="teo-tabla"><tr><th>Condición</th><th>Planeta</th><th>Planeta enano</th><th>Cuerpo menor</th></tr>
<tr><td>Gira alrededor del Sol</td><td>✅</td><td>✅</td><td>✅</td></tr>
<tr><td>Tiene masa suficiente para ser casi esférico</td><td>✅</td><td>✅</td><td>❌</td></tr>
<tr><td>Ha «limpiado» su órbita (domina su zona)</td><td>✅</td><td>❌</td><td>❌</td></tr>
<tr><td>Ejemplos</td><td>Los 8 planetas</td><td>Plutón, Ceres, Eris, Haumea, Makemake</td><td>Asteroides, cometas, transneptunianos chicos</td></tr></table>
<p><b>Plutón</b> pasó a ser planeta enano porque comparte su zona con muchos otros cuerpos del cinturón de Kuiper. Los <b>satélites</b>, como la Luna, son otra categoría: giran alrededor de un planeta, no directamente del Sol, aunque algunos sean más grandes que Mercurio.</p>
<p class="clave">💡 Planeta: orbita al Sol, es casi esférico y limpió su órbita. Planeta enano: cumple las dos primeras. Por eso Plutón es planeta enano desde 2006.</p>`);

des("sistema", "kepler", `
<p>A principios del siglo XVII, <b>Johannes Kepler</b> analizó las observaciones de Tycho Brahe y descubrió tres leyes que describen el movimiento de los planetas. Valen para cualquier cuerpo que orbita a otro.</p>
<table class="teo-tabla"><tr><th>Ley</th><th>Qué dice</th><th>Consecuencia</th></tr>
<tr><td>1.ª, de las órbitas</td><td>Los planetas giran en <b>elipses</b>, con el Sol en uno de sus <b>focos</b></td><td>Hay un punto más cercano al Sol (<b>perihelio</b>) y uno más lejano (<b>afelio</b>)</td></tr>
<tr><td>2.ª, de las áreas</td><td>La línea Sol–planeta barre <b>áreas iguales en tiempos iguales</b></td><td>El planeta va <b>más rápido cerca del perihelio</b> y más despacio en el afelio</td></tr>
<tr><td>3.ª, de los períodos</td><td>El cuadrado del período es proporcional al cubo del tamaño de la órbita (T² ∝ a³)</td><td>Cuanto más lejos del Sol, <b>más tarda</b> en dar la vuelta (y más despacio va)</td></tr></table>
<p>Ejemplos de la 3.ª ley: Mercurio da la vuelta en 88 días, la Tierra en un año, Júpiter en casi 12 años y Neptuno en unos 165 años. La 2.ª ley explica que el verano austral (enero, perihelio) sea la estación más corta. Décadas después, Newton mostró que las tres leyes son consecuencia de la gravitación.</p>
<p class="clave">💡 1.ª: elipses con el Sol en un foco. 2.ª: más rápido cerca del Sol. 3.ª: más lejos, más tarda en dar la vuelta.</p>`);

des("sistema", "comparada", `
<p>Comparar los planetas entre sí (<b>planetología comparada</b>) ayuda a entender por qué cada uno es como es.</p>
<table class="teo-tabla"><tr><th>Planeta</th><th>Diámetro (Tierra = 1)</th><th>Distancia al Sol</th><th>Año</th><th>Rotación</th><th>Lunas</th></tr>
<tr><td>Mercurio</td><td>0,38</td><td>0,39 UA</td><td>88 días</td><td>59 días</td><td>0</td></tr>
<tr><td>Venus</td><td>0,95</td><td>0,72 UA</td><td>225 días</td><td>243 días, retrógrada</td><td>0</td></tr>
<tr><td>Tierra</td><td>1</td><td>1 UA</td><td>365 días</td><td>24 h</td><td>1</td></tr>
<tr><td>Marte</td><td>0,53</td><td>1,5 UA</td><td>1,9 años</td><td>24,6 h</td><td>2 (Fobos y Deimos)</td></tr>
<tr><td>Júpiter</td><td>11,2</td><td>5,2 UA</td><td>12 años</td><td>9,9 h (la más rápida)</td><td>unas 95</td></tr>
<tr><td>Saturno</td><td>9,4</td><td>9,5 UA</td><td>29 años</td><td>10,7 h</td><td>más de 270 (el que más)</td></tr>
<tr><td>Urano</td><td>4,0</td><td>19 UA</td><td>84 años</td><td>17 h, retrógrada, eje casi acostado (98°)</td><td>28</td></tr>
<tr><td>Neptuno</td><td>3,9</td><td>30 UA</td><td>165 años</td><td>16 h</td><td>16</td></tr></table>
<h5>Rocosos y gigantes</h5>
<table class="teo-tabla"><tr><th></th><th>Rocosos (interiores)</th><th>Gigantes (exteriores)</th></tr>
<tr><td>Tamaño y masa</td><td>Chicos</td><td>Enormes</td></tr>
<tr><td>Densidad</td><td>Alta (la Tierra es el más denso, 5,5 g/cm³)</td><td>Baja (Saturno, 0,7 g/cm³, menos que el agua)</td></tr>
<tr><td>Interior</td><td>Núcleo metálico, manto y corteza rocosa</td><td>Sin superficie sólida: gas y líquidos que rodean un núcleo</td></tr>
<tr><td>Lunas y anillos</td><td>Pocas lunas, sin anillos</td><td>Muchas lunas; los cuatro tienen anillos</td></tr></table>
<p>«Interiores» son los planetas que orbitan más cerca del Sol que la Tierra (Mercurio y Venus); «exteriores», los que orbitan más lejos. Venus rota tan despacio, y al revés, que su día dura más que su año.</p>
<p class="clave">💡 Rocosos: chicos, densos, sólidos. Gigantes: grandes, poco densos, sin superficie, con anillos y muchas lunas. Júpiter rota más rápido; Venus, al revés y lento.</p>`);

des("sistema", "geologia", `
<p>Las superficies y atmósferas de los planetas rocosos muestran qué procesos actuaron en ellos.</p>
<table class="teo-tabla"><tr><th>Cuerpo</th><th>Superficie</th><th>Atmósfera</th></tr>
<tr><td>Mercurio</td><td>Llena de <b>cráteres</b>, como la Luna</td><td>Casi nula: pasa de unos 430 °C de día a −180 °C de noche</td></tr>
<tr><td>Venus</td><td>Volcanes y llanuras de lava, oculta por las nubes</td><td><b>Densísima</b>, de CO₂, con nubes de ácido sulfúrico: efecto invernadero extremo, unos 465 °C</td></tr>
<tr><td>Tierra</td><td><b>Tectónica de placas</b> activa, agua líquida, erosión, vida</td><td>Nitrógeno y oxígeno; regula la temperatura</td></tr>
<tr><td>Marte</td><td>El volcán <b>Olimpo</b> (unos 22 km de alto), el cañón Valles Marineris, <b>casquetes polares</b> de hielo de agua y de CO₂, polvo rojo de óxido de hierro</td><td><b>Muy tenue</b>, de CO₂: frío y sin agua líquida estable</td></tr>
<tr><td>Luna</td><td>Cráteres y «mares» de lava antigua</td><td>Prácticamente no tiene</td></tr></table>
<h5>Por qué hay tantos cráteres en algunos cuerpos</h5>
<p>Todos los cuerpos recibieron muchos impactos, sobre todo al principio del Sistema Solar. En la Tierra los cráteres se borran por la erosión del agua y el viento, la vida y la tectónica de placas, que recicla la corteza. En Mercurio y la Luna, sin atmósfera ni actividad geológica, se conservan durante miles de millones de años.</p>
<h5>Agua en Marte</h5>
<p>Las sondas y los rovers encontraron en Marte <b>cauces secos</b>, deltas y <b>minerales que solo se forman en agua</b>: en el pasado tuvo agua líquida. Hoy el agua está congelada en el subsuelo y en los casquetes.</p>
<h5>Los gigantes</h5>
<p>En Júpiter, la <b>Gran Mancha Roja</b> es un anticiclón más grande que la Tierra, observado desde hace más de 150 años. Neptuno tiene los vientos más rápidos del Sistema Solar, de más de 2000 km/h.</p>
<p class="clave">💡 Cráteres donde no hay erosión ni tectónica. Venus: invernadero extremo. Marte: Olimpo, casquetes, atmósfera tenue y huellas de agua pasada. Solo la Tierra tiene tectónica de placas.</p>`);

des("sistema", "datos", `
<p>Algunos récords y rasgos que identifican a cada planeta:</p>
<table class="teo-tabla"><tr><th>Récord o rasgo</th><th>Planeta</th><th>Por qué</th></tr>
<tr><td>El más grande</td><td>Júpiter</td><td>11 veces el diámetro terrestre</td></tr>
<tr><td>El más chico y el más cercano al Sol</td><td>Mercurio</td><td>—</td></tr>
<tr><td>El más caliente</td><td>Venus</td><td>Efecto invernadero de su atmósfera de CO₂ (más caliente que Mercurio, aunque esté más lejos del Sol)</td></tr>
<tr><td>El «planeta rojo»</td><td>Marte</td><td>Óxido de hierro en su superficie</td></tr>
<tr><td>Anillos más vistosos</td><td>Saturno</td><td>Pero los <b>cuatro gigantes</b> tienen anillos</td></tr>
<tr><td>Más lunas conocidas</td><td>Saturno</td><td>Más de 270, seguido por Júpiter</td></tr>
<tr><td>Eje casi acostado</td><td>Urano</td><td>Inclinado unos 98°: «rueda» sobre su órbita</td></tr>
<tr><td>El más lejano</td><td>Neptuno</td><td>30 UA</td></tr></table>
<h5>Las lunas galileanas de Júpiter</h5>
<p>Las cuatro lunas grandes que descubrió Galileo en 1610: <b>Ío</b>, el cuerpo con más actividad volcánica del Sistema Solar (las mareas de Júpiter calientan su interior); <b>Europa</b>, con un océano de agua bajo su corteza de hielo; <b>Ganímedes</b>, la luna más grande del Sistema Solar, mayor que Mercurio; y <b>Calisto</b>, llena de cráteres.</p>
<p class="clave">💡 Júpiter el más grande; Venus el más caliente; Saturno con más lunas; los cuatro gigantes tienen anillos; Urano rueda. Ío volcánica, Europa con océano, Ganímedes la mayor luna.</p>`);

des("sistema", "lunas", `
<p>En el Sistema Solar hay cientos de satélites naturales, la mayoría alrededor de los planetas gigantes. Algunos son mundos tan interesantes como los planetas.</p>
<table class="teo-tabla"><tr><th>Luna</th><th>Planeta</th><th>Qué la hace especial</th></tr>
<tr><td>Ganímedes</td><td>Júpiter</td><td>La más grande del Sistema Solar, mayor que Mercurio</td></tr>
<tr><td><b>Titán</b></td><td>Saturno</td><td>La única luna con una <b>atmósfera densa</b> (de nitrógeno), con lluvia y <b>lagos de metano</b></td></tr>
<tr><td><b>Europa</b></td><td>Júpiter</td><td><b>Océano de agua líquida</b> bajo el hielo</td></tr>
<tr><td><b>Encélado</b></td><td>Saturno</td><td>Océano bajo el hielo y <b>chorros de agua</b> que salen al espacio</td></tr>
<tr><td>Ío</td><td>Júpiter</td><td>Cientos de volcanes activos</td></tr>
<tr><td>Fobos y Deimos</td><td>Marte</td><td>Pequeñas e irregulares, quizás asteroides capturados</td></tr>
<tr><td>Caronte</td><td>Plutón</td><td>Tan grande respecto de Plutón que giran uno alrededor del otro</td></tr></table>
<p>Europa y Encélado son de los lugares donde más se busca vida fuera de la Tierra: tienen agua líquida, energía y compuestos químicos.</p>
<h5>Los planetas enanos</h5>
<p><b>Ceres</b> es el mayor objeto del cinturón de asteroides y el único planeta enano del Sistema Solar interior. <b>Plutón</b> y <b>Eris</b>, de tamaño parecido, están más allá de Neptuno. Todo lo que no es planeta, planeta enano ni satélite (asteroides, cometas y otros transneptunianos) es un <b>cuerpo menor</b>.</p>
<p class="clave">💡 Ganímedes: la mayor luna. Titán: atmósfera densa y lagos de metano. Europa y Encélado: océanos bajo el hielo. Ceres: planeta enano del cinturón de asteroides.</p>`);

des("sistema", "menores", `
<p>Además de planetas y lunas, el Sistema Solar tiene una enorme cantidad de cuerpos pequeños.</p>
<table class="teo-tabla"><tr><th>Cuerpo</th><th>Qué es</th></tr>
<tr><td><b>Asteroide</b></td><td>Cuerpo rocoso o metálico, de metros a cientos de km; la mayoría en el cinturón principal</td></tr>
<tr><td><b>Cometa</b></td><td>Núcleo de <b>hielo y polvo</b> de pocos km («bola de nieve sucia»), en órbita muy alargada</td></tr>
<tr><td><b>Meteoroide</b></td><td>Fragmento pequeño que viaja por el espacio</td></tr>
<tr><td><b>Meteoro</b> («estrella fugaz»)</td><td>El <b>rastro luminoso</b> que produce un meteoroide al entrar en la atmósfera y quemarse por el roce, a decenas de km de altura</td></tr>
<tr><td><b>Meteorito</b></td><td>Lo que sobrevive y llega al suelo</td></tr></table>
<h5>Cómo es un cometa activo</h5>
<p>Lejos del Sol, un cometa es solo un núcleo helado e inactivo. Al acercarse, el calor evapora el hielo, que arrastra polvo, y se forma la <b>coma</b> (una nube alrededor del núcleo) y dos <b>colas</b>: una de polvo, curva y amarillenta, y otra de gas, recta y azulada. Las colas apuntan siempre en <b>dirección opuesta al Sol</b>, porque las empujan la radiación y el viento solar; cuando el cometa se aleja del Sol, la cola va por delante.</p>
<p class="clave">💡 Meteoroide (en el espacio) → meteoro (rastro de luz en la atmósfera) → meteorito (en el suelo). Cometa: hielo y polvo; las colas apuntan siempre en contra del Sol.</p>`);

des("sistema", "cometas", `
<p>Según su período (lo que tardan en volver), los cometas tienen dos orígenes:</p>
<table class="teo-tabla"><tr><th></th><th>Período corto (menos de 200 años)</th><th>Período largo (miles a millones de años)</th></tr>
<tr><td>Origen</td><td><b>Cinturón de Kuiper</b>, más allá de Neptuno</td><td><b>Nube de Oort</b>, hasta un año luz del Sol</td></tr>
<tr><td>Órbitas</td><td>Cerca del plano de los planetas</td><td>En cualquier dirección</td></tr>
<tr><td>Ejemplo</td><td>Halley: vuelve cada unos <b>76 años</b> (el próximo paso es en 2061)</td><td>Hale-Bopp (1997): volverá en unos 2500 años</td></tr></table>
<h5>Lluvias de meteoros</h5>
<p>Cada vez que un cometa pasa cerca del Sol, deja un rastro de polvo a lo largo de su órbita. Cuando la Tierra cruza ese rastro, muchas partículas entran en la atmósfera y se ve una <b>lluvia de meteoros</b>. Como la Tierra cruza la órbita del cometa siempre en la misma época, las lluvias se repiten <b>en las mismas fechas cada año</b>.</p>
<p>Por un efecto de perspectiva (como los rieles de una vía que parecen salir de un punto), los meteoros de una lluvia parecen salir de un mismo lugar del cielo, el <b>radiante</b>. La lluvia toma el nombre de la constelación donde está el radiante: las <b>Perseidas</b> (en agosto, desde Perseo), las Gemínidas (en diciembre), las Eta Acuáridas (en mayo, de restos del Halley, buenas para el hemisferio sur).</p>
<p class="clave">💡 Cometas de período corto: cinturón de Kuiper; de período largo: nube de Oort. Lluvia de meteoros: la Tierra cruza el polvo de un cometa; se repite cada año y parece salir del radiante.</p>`);

des("sistema", "origen", `
<p>El Sistema Solar se formó hace unos <b>4600 millones de años</b> a partir de una <b>nube de gas y polvo</b> de la galaxia (la nebulosa solar), compuesta sobre todo de hidrógeno y helio, con algo de elementos más pesados fabricados por estrellas anteriores.</p>
<table class="teo-tabla"><tr><th>Etapa</th><th>Qué pasó</th></tr>
<tr><td>1. Colapso</td><td>Una parte de la nube se contrajo por su propia gravedad, quizás empujada por la explosión de una estrella cercana</td></tr>
<tr><td>2. Disco</td><td>Al contraerse giró cada vez más rápido y se aplanó en un <b>disco</b> que rotaba; en el centro, el gas se calentó y se formó el <b>Sol</b></td></tr>
<tr><td>3. Condensación</td><td>Cerca del Sol hacía mucho calor: solo se condensaron <b>rocas y metales</b>. Más allá de la «<b>línea de hielo</b>» (entre Marte y Júpiter) también se condensaron hielos</td></tr>
<tr><td>4. Acreción</td><td>Los granos se juntaron en cuerpos cada vez mayores; ver «Formación de la Luna y futuro del Sol»</td></tr></table>
<p>Así se explican rasgos que vemos hoy: los planetas giran en el mismo sentido y casi en un mismo plano (heredaron el giro del disco), los rocosos están cerca del Sol y los gigantes lejos. Más allá de la línea de hielo había mucho más material sólido: los núcleos crecieron rápido y pudieron atraer grandes cantidades de gas, formando a <b>Júpiter y Saturno</b>.</p>
<p>Hoy se observan discos parecidos alrededor de estrellas jóvenes, y miles de exoplanetas: la formación de planetas es un proceso común.</p>
<p class="clave">💡 Hace 4600 millones de años, una nube de gas y polvo colapsó en un disco: el Sol en el centro, rocas cerca (rocosos) y hielo y gas lejos (gigantes).</p>`);

des("sistema", "formacion", `
<h5>De granos a planetas</h5>
<p>En el disco, los granos de polvo se pegaron y formaron cuerpos de kilómetros, los <b>planetesimales</b>. Estos chocaron y se fueron uniendo en cuerpos cada vez mayores (<b>acreción</b>), hasta formar los planetas en unas decenas de millones de años. Los planetesimales que sobraron son los asteroides y los cometas actuales. En esa primera época los impactos eran muchísimo más frecuentes que hoy: de ella son la mayoría de los cráteres de la Luna y de Mercurio.</p>
<h5>¿Cómo se sabe la edad?</h5>
<p>Midiendo la radiactividad de ciertos elementos (que se transforman a un ritmo conocido) en los <b>meteoritos</b> más antiguos, formados junto con el Sistema Solar y casi sin cambios desde entonces. Dan unos 4570 millones de años.</p>
<h5>El origen de la Luna</h5>
<p>La explicación más aceptada es la del <b>gran impacto</b>: un cuerpo del tamaño de Marte chocó contra la Tierra joven, y los restos expulsados formaron un anillo que se juntó y formó la Luna. Explica que la Luna tenga una composición parecida al manto terrestre y un núcleo de hierro chico.</p>
<h5>El futuro del Sol</h5>
<table class="teo-tabla"><tr><th>Cuándo</th><th>Qué pasará</th></tr>
<tr><td>Durante unos 5000 millones de años más</td><td>Seguirá fusionando hidrógeno en su núcleo, aumentando lentamente su brillo</td></tr>
<tr><td>Al agotarse el hidrógeno del núcleo</td><td>Se hinchará como <b>gigante roja</b>, engullirá a Mercurio y Venus, y quizás a la Tierra</td></tr>
<tr><td>Al final</td><td>Expulsará sus capas externas (una nebulosa planetaria) y quedará una <b>enana blanca</b>, que se irá enfriando</td></tr></table>
<p>El Sol no tiene masa suficiente para explotar como supernova ni para convertirse en agujero negro.</p>
<p class="clave">💡 Planetesimales que se unen (acreción). Edad por radiactividad de meteoritos. Luna: gran impacto. Sol: gigante roja dentro de 5000 millones de años, luego enana blanca.</p>`);

des("sistema", "exploracion", `
<p>La mayor parte de lo que sabemos de los planetas proviene de <b>sondas espaciales</b>: naves sin tripulación que los sobrevuelan, orbitan o se posan en ellos. Permiten estudiar de cerca lo que desde la Tierra se ve como un punto.</p>
<table class="teo-tabla"><tr><th>Misión</th><th>Lanzada</th><th>Logro</th></tr>
<tr><td>Voyager 1 y 2</td><td>1977</td><td>Sobrevolaron los planetas gigantes; la Voyager 1 es el objeto humano más lejano y ya está en el espacio interestelar</td></tr>
<tr><td>Cassini–Huygens</td><td>1997</td><td>Estudió Saturno, sus anillos y lunas hasta 2017; la sonda Huygens se posó en Titán</td></tr>
<tr><td>New Horizons</td><td>2006</td><td>Sobrevoló Plutón en 2015 y mostró su superficie por primera vez</td></tr>
<tr><td>Juno</td><td>2011</td><td>Llegó a Júpiter en 2016 para estudiar su interior y su atmósfera</td></tr>
<tr><td>Parker Solar Probe</td><td>2018</td><td>La nave que más se acercó al Sol</td></tr>
<tr><td>Perseverance</td><td>2020</td><td>Rover en Marte desde 2021: busca señales de vida pasada y junta muestras de rocas</td></tr></table>
<p>También hubo misiones tripuladas: en el programa <b>Apolo</b>, doce astronautas caminaron sobre la Luna entre 1969 y 1972, y trajeron muestras que permitieron datar su superficie.</p>
<p class="clave">💡 Voyager 1: lo más lejano. New Horizons: Plutón. Cassini: Saturno. Juno: Júpiter. Perseverance: Marte. Parker: la más cercana al Sol.</p>`);

des("sistema", "habitable", `
<p>La Tierra es el único lugar donde sabemos que hay vida. Reúne varias condiciones a la vez:</p>
<table class="teo-tabla"><tr><th>Condición</th><th>Por qué importa</th><th>Contraejemplo</th></tr>
<tr><td>Distancia justa al Sol (en la <b>zona de habitabilidad</b>)</td><td>Permite <b>agua líquida</b> en la superficie</td><td>Venus, demasiado cerca; Marte, en el borde exterior</td></tr>
<tr><td>Atmósfera adecuada</td><td>Regula la temperatura con un efecto invernadero moderado y frena meteoroides</td><td>Venus: invernadero desbocado; Marte: perdió casi toda su atmósfera y su agua líquida</td></tr>
<tr><td><b>Campo magnético</b></td><td>Desvía el viento solar, que si no erosionaría la atmósfera</td><td>Marte perdió el suyo</td></tr>
<tr><td>Actividad geológica</td><td>Recicla los elementos y estabiliza el clima a largo plazo</td><td>—</td></tr></table>
<p>La <b>zona de habitabilidad</b> de una estrella es la región donde un planeta podría tener agua líquida en su superficie: depende de cuán luminosa es la estrella. Hoy se buscan exoplanetas en esa zona.</p>
<p>Comparar la Tierra con Venus y Marte muestra lo frágil de su equilibrio: pequeños cambios en la atmósfera pueden transformar un planeta. Por eso cuidar la Tierra es cuidar el único mundo habitable que conocemos.</p>
<p class="clave">💡 Agua líquida (zona de habitabilidad), atmósfera que regula la temperatura y campo magnético que la protege. Venus y Marte muestran qué pasa cuando falta alguna.</p>`);

// ───── Unir el desarrollo con el teórico ─────
TEMAS.forEach(t => t.teoria.forEach(s => { s.desarrollo = DESARROLLO[t.id + ":" + s.id] || ""; }));
