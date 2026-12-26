/* 24/12: vuelven p26-1a-1, p26-1a-4, jul26-1a-4 y feb26-1a-4: tenían la misma RESPUESTA que otra, pero otra letra (no eran duplicadas).
   Tarjetas retiradas (19/12): duplicados exactos, líneas de examen que repiten una forma ya practicada en su operación
   y caminos que ahora practican los paquetes. Se sacan después de registrar todo: quien las tenía como previa pasa a
   colgar de las previas de ellas, y el árbol de decisiones apunta al paquete que las reemplaza. El progreso guardado
   de estas tarjetas queda en los datos, solo deja de salir. */
const RETIRADAS={
"feb26-2a-calcularherbicidatotal-t1-1": "igual a feb26-2a-iniciarmisionaplicacion-t1-1",
"p25-2a-altaesfuerzo-t1-1": "igual a p25-2a-listartareasdeetapaproyecto-t1-1",
"p25-2a-altaesfuerzo-t1-3": "igual a p25-2a-listartareasdeetapaproyecto-t1-3",
"jul25-2a-planificarinspeccion-t1-1": "igual a jul25-2a-calcimpoaduana-t1-1",
"jul25-2a-planificarinspeccion-t1-3": "igual a jul25-2a-calcimpoaduana-t1-3",
"dic25-2a-altarevista-t1-1": "igual a dic25-2a-calcularcostototalmultaslector-t1-1",
"feb25-1bf-2": "igual a p25-1bf-1",
"jul25-1bf-1": "igual a p25-1bf-1",
"feb26-1bf-1": "igual a p25-1bf-1",
"p26-1bf-1": "igual a p25-1bf-1",
"jul26-1bf-1": "igual a p25-1bf-1",
"dic25-1bf-2": "igual a feb25-1bf-1",
"jul26-1bf-2": "igual a feb25-1bf-1",
"dic25-1bf-1": "igual a jul25-1bf-2",
"p26-2a-postularse-t1-2": "misma forma que p26-2a-postularse-t1-1",
"p26-2a-postularse-t1-4": "misma forma que p26-2a-postularse-t1-1",
"p26-2a-postularse-t2-4": "misma forma que p26-2a-postularse-t2-3",
"p26-2a-aceptarpostulacion-t1-3": "misma forma que p26-2a-aceptarpostulacion-t1-1",
"p26-2a-aceptarpostulacion-t2-2": "misma forma que p26-2a-aceptarpostulacion-t1-4",
"p26-2a-aceptarpostulacion-t2-3": "misma forma que p26-2a-aceptarpostulacion-t1-5",
"jul26-2a-bajamascota-t1-3": "misma forma que jul26-2a-bajamascota-t1-1",
"jul26-2a-bajamascota-t1-4": "misma forma que jul26-2a-bajamascota-t1-2",
"jul26-2a-reservarhospedaje-t1-3": "misma forma que jul26-2a-reservarhospedaje-t1-1",
"jul26-2a-reservarhospedaje-t1-4": "misma forma que jul26-2a-reservarhospedaje-t1-1",
"jul26-2a-reservarhospedaje-t2-1": "misma forma que jul26-2a-reservarhospedaje-t1-1",
"jul26-2a-reservarhospedaje-t2-2": "misma forma que jul26-2a-reservarhospedaje-t1-2",
"feb26-2a-iniciarmisionaplicacion-t1-3": "misma forma que feb26-2a-iniciarmisionaplicacion-t1-1",
"feb26-2a-iniciarmisionaplicacion-t1-4": "misma forma que feb26-2a-iniciarmisionaplicacion-t1-2",
"feb26-2a-iniciarmisionaplicacion-t2-2": "misma forma que feb26-2a-iniciarmisionaplicacion-t1-5",
"feb26-2a-iniciarmisionaplicacion-t2-4": "misma forma que feb26-2a-iniciarmisionaplicacion-t2-3",
"feb26-2a-iniciarmisionaplicacion-t3-1": "misma forma que feb26-2a-iniciarmisionaplicacion-t1-5",
"feb26-2a-iniciarmisionaplicacion-t3-2": "misma forma que feb26-2a-iniciarmisionaplicacion-t2-1",
"feb26-2a-iniciarmisionaplicacion-t4-2": "misma forma que feb26-2a-iniciarmisionaplicacion-t1-2",
"feb26-2a-calcularherbicidatotal-t1-5": "misma forma que feb26-2a-calcularherbicidatotal-t1-3",
"feb26-2a-calcularherbicidatotal-t2-1": "misma forma que feb26-2a-calcularherbicidatotal-t1-4",
"feb26-2a-calcularherbicidatotal-t2-2": "misma forma que feb26-2a-calcularherbicidatotal-t1-3",
"feb26-2a-calcularherbicidatotal-t2-4": "misma forma que feb26-2a-calcularherbicidatotal-t2-3",
"p25-2a-listartareasdeetapaproyecto-t1-3": "misma forma que p25-2a-listartareasdeetapaproyecto-t1-1",
"p25-2a-listartareasdeetapaproyecto-t1-4": "misma forma que p25-2a-listartareasdeetapaproyecto-t1-2",
"p25-2a-altaesfuerzo-t1-4": "misma forma que p25-2a-altaesfuerzo-t1-1",
"p25-2a-altaesfuerzo-t1-5": "misma forma que p25-2a-altaesfuerzo-t1-2",
"p25-2a-altaesfuerzo-t2-1": "misma forma que p25-2a-altaesfuerzo-t1-1",
"p25-2a-altaesfuerzo-t2-2": "misma forma que p25-2a-altaesfuerzo-t1-2",
"p25-2a-altaesfuerzo-t3-1": "misma forma que p25-2a-altaesfuerzo-t2-4",
"feb25-2a-genpaq-t3-1": "misma forma que feb25-2a-genpaq-t1-4",
"feb25-2a-genpaq-t3-3": "misma forma que feb25-2a-genpaq-t2-1",
"feb25-2a-genpaq-t3-4": "misma forma que feb25-2a-genpaq-t2-2",
"jul25-2a-calcimpoaduana-t2-1": "misma forma que jul25-2a-calcimpoaduana-t1-3",
"jul25-2a-calcimpoaduana-t2-3": "misma forma que jul25-2a-calcimpoaduana-t1-4",
"jul25-2a-planificarinspeccion-t2-5": "misma forma que jul25-2a-planificarinspeccion-t1-4",
"jul25-2a-planificarinspeccion-t3-1": "misma forma que jul25-2a-planificarinspeccion-t1-4",
"dic25-2a-calcularcostototalmultaslector-t1-3": "misma forma que dic25-2a-calcularcostototalmultaslector-t1-1",
"dic25-2a-calcularcostototalmultaslector-t1-4": "misma forma que dic25-2a-calcularcostototalmultaslector-t1-2",
"com-orden": "lo practica paq-delegar-sigue",
"com-nivel": "lo practica paq-niveles-sigue",
"com-baja": "lo practica paq-baja-sigue",
"ver-error": "lo practica la forma ¿qué está mal? de cada paquete"
};
/* 26/12: las cadenas por ejercicio (cad-…) salen. Nota de Luca, 24/12: «no es a esto a lo que me refería: yo quería tarjetas que dijeran
   tengo que buscar tal cosa, y ahí elijo el algoritmo». Las reemplazan alg-buscar, alg-recorrer y alg-cambiar (cadenas.js). */
PAT.filter(p=>p.id.startsWith("cad-")).forEach(p=>RETIRADAS[p.id]="la reemplazan las tarjetas alg-");
const REEMPLAZO={"com-orden":"paq-delegar-sigue","com-nivel":"paq-niveles-sigue","com-baja":"paq-baja-sigue"};
(()=>{const fuera=new Set(Object.keys(RETIRADAS).filter(id=>PID[id]));
 const previas=id=>fuera.has(id)?PID[id].usa.flatMap(previas):[id];
 PAT.forEach(p=>{if(!fuera.has(p.id))p.usa=[...new Set(p.usa.flatMap(previas))].filter(u=>u!=p.id)});
 for(let i=PAT.length-1;i>=0;i--)if(fuera.has(PAT[i].id)){delete PID[PAT[i].id];PAT.splice(i,1)}
 Object.values(ARBOL).forEach(R=>R.forEach(([,C])=>{for(let i=C.length-1;i>=0;i--){const id=C[i][3];if(fuera.has(id)){if(REEMPLAZO[id])C[i][3]=REEMPLAZO[id];else C.splice(i,1)}}}))})();
