/* PROG4 · BASE. Carpeta nueva (17/12, Luca: sí a «una carpeta nueva en el mismo git, código limpio»). No usa nada de /estudiar.
   Todo el método está en el skill practica-tipo-duolingo; acá se comenta solo lo propio de este código.

   PATRÓN = una tarjeta. Se declara con patron({...}) en patrones/<tema>.js, con su fila de la tabla (decide, varia, trampas, sale):
     id       fijo para siempre (el progreso cuelga de él)
     tema     uno de TEMAS       tipo  definicion|resultado|camino|truquito|fichas|dibujo|ejercicio|calculo
     rot      rótulo corto       ex    en cuántos exámenes aparece (ordena lo nuevo)
     usa      ids previos        bordes  true si genera casos borde
     teoria   html para «No sé»  gen(r)  devuelve una INSTANCIA; r = azar con semilla
   INSTANCIA: {contexto:[≤3], pregunta, correcta, regla, dato, lado, borde, fuente} y además
     MO      opciones:[{t,por}], fijo:true si el orden no se mezcla (caminos)
     fichas  huecos:[{k,nombre,t,por}] (t:null = casillero que va vacío), extra:[{t,por}] (dos), dibujar(v): html donde v(k) es el hueco k */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=q=>document.querySelector(q);
const TEMAS={"2a":"Comunicación","1a":"Modelo de dominio","1b":"DSS","2b":"DCD","3":"C++ y patrones"};
const EXAMEN="2027-02-06",FIN_NUEVAS="2027-01-24"; /* Luca, 17/12: «2 semanas antes del examen tengo que haber acertado todo». Nuevas hasta el 23/1; del 24/1 al 5/2, solo repaso */
const PAT=[],PID={};
const patron=p=>{if(PID[p.id])throw Error("id repetido: "+p.id);if(!TEMAS[p.tema])throw Error("tema desconocido en "+p.id);PID[p.id]=Object.assign({usa:[],ex:0},p);PAT.push(PID[p.id])};
/* azar con semilla: la instancia de una respuesta se puede reproducir */
const azar=s=>{const f=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.de=a=>a[Math.floor(f()*a.length)];f.ent=(a,b)=>a+Math.floor(f()*(b-a+1));f.si=(p=.5)=>f()<p;f.mez=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return f};
/* DÍA DE ESTUDIO: cambia a las 4:00, no a medianoche (Luca, 18/12). Meta, racha, estadística por día y metaCumplida usan este día:
   lo que se estudia a las 2 de la mañana cuenta para el día anterior. hoy(d) corre d 4 h para atrás antes de tomar la fecha. */
const hoy=(d=new Date())=>{d=new Date(d.getTime()-4*36e5);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dias=(a,b)=>Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
