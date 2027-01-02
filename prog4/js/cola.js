/* COLA ÚNICA por turnos y ESTADO. Cada noción de estado es una función de acá; nadie más lee E por dentro.
   E = {n: respuestas, c: {id: {b caja, d turno, ok, no, t última vez, bo acertó un borde}}, dia: {fecha: {ap:[ids aprendidos], r, ok}}, meta: {dia, k},
        err: [detalle de cada fallo], log: [{t,id,s semilla,r 1 bien|0 mal|2 no sé,ms,l lado}] todas las respuestas, nota: {id: {t,x}}, marca: {id: {t,si}}, tema} */
/* notas: clave «id~momento» (una por aparición, con su semilla); las viejas tienen el id del patrón como clave */
const notasDe=id=>Object.entries(E.nota).filter(([k,n])=>n&&n.x&&(n.id||k)==id).sort((a,b)=>a[1].t-b[1].t);
const CLAVE="p41",VACIO=()=>({n:0,c:{},dia:{},err:[],log:[],nota:{},marca:{}});
let E=VACIO();try{E=Object.assign(VACIO(),JSON.parse(localStorage.getItem(CLAVE)||"{}"))}catch(e){}
/* PROTOCOLO «META CUMPLIDA» (Luca, 18/12: el mismo en todas las apps de estudio, para que la app Android «Repaso redes» lo lea).
   En la raíz del archivo de sincronización: metaCumplida = {"AAAA-MM-DD": 1}. La clave es el DÍA DE ESTUDIO, que cambia a las 4:00
   (fecha de ahora − 4 h). Se marca al cumplir la meta y nunca se borra; la fusión une las claves. Sin nuevas por aprender (meta 0,
   repaso final), cuenta como cumplida con haber respondido algo ese día. */
const diaEstudio=()=>hoy(); /* hoy() ya cambia a las 4:00 (base.js) */
/* Devuelve true solo la vez que se marca el día. Luca, 24/12: cumplió la meta, pasó a TikTok y la app igual lo sacó, porque el
   celular congela la pestaña antes de que termine la subida (30 s o al salir). Por eso la marca nueva se sube EN EL ACTO. */
function marcarMeta(){try{const k=metaHoy(),ok=k>0?hechasHoy()>=k:((E.dia[hoy()]||{}).r||0)>0,d=diaEstudio();
 if(ok&&!(E.metaCumplida||{})[d]){(E.metaCumplida=E.metaCumplida||{})[d]=1;return true}}catch(e){}return false}
const guardar=()=>{const nueva=marcarMeta();try{localStorage.setItem(CLAVE,JSON.stringify(E))}catch(e){}if(window.SYNC){SYNC.cambio();if(nueva)SYNC.ir()}};
const VUELVE=[3,6,15,35,1e6]; /* skill: caja 0 → 3 respuestas después … caja 4 → al final */
const est=p=>E.c[p.id],aprendida=p=>!!(est(p)&&est(p).ok),disponible=p=>p.usa.every(u=>PID[u]&&aprendida(PID[u])),nueva=p=>!est(p),toca=p=>!!est(p)&&est(p).d<=E.n;
const delTema=p=>!E.tema||p.tema==E.tema;
/* PROGRESO POR FICHA Y POR CONCEPTO (Luca, 23/12: «no es lo mismo errar una ficha que dos o tres; importa el porcentaje de acierto y qué
   concepto puntual está fallando»). cc = {concepto: [bien, mal]} de esta respuesta: cada ficha suma a su casillero (origen, operación,
   «estereotipo», el paso del paquete…), una MO suma a lo que decide. a = acierto de la tarjeta (fichas bien ÷ intentos).
   Caja: sin errores sube; con a ≥ 75 % (un desliz) baja una; con menos, a la 0. Aprendida sigue siendo sin errores. */
const PARCIAL=.75;
const acierto=cc=>{const v=Object.values(cc||{}),b=v.reduce((s,x)=>s+x[0],0),m=v.reduce((s,x)=>s+x[1],0);return b+m?b/(b+m):null};
function responder(p,ins,bien,ms,elegida,nose,hu,cc){const t=Date.now(),a=acierto(cc),x=E.c[p.id]||(E.c[p.id]={b:-1,ok:0,no:0}),D=E.dia[hoy()]||(E.dia[hoy()]={ap:[],r:0,ok:0});
 const era=aprendida(p);metaHoy();E.n++;D.r++;D.ms=(D.ms||0)+Math.min(ms,18e4);x.t=t;E.log.push({t,id:p.id,s:ins.semilla,r:bien?1:nose?2:0,ms,l:ins.lado||"",...(a!=null?{a:Math.round(a*100)/100}:{}),...(cc&&Object.keys(cc).length?{k:cc}:{})});E.log=E.log.slice(-3000);if(bien){D.ok++;x.ok++;if(ins.borde)x.bo=1;
   x.b=x.b<0?2:Math.min(4,x.b+1); /* el tiempo no cuenta (Luca, 20/12): un acierto sube de caja aunque haya tardado */
   if(x.b==4&&p.bordes&&!x.bo)x.b=3; /* sin haber acertado un caso borde no llega a la 4 */
   if(!era)D.ap.push(p.id)}
 else{x.no++;x.b=!nose&&a!=null&&a>=PARCIAL&&x.b>0?x.b-1:0;E.err.push({t,id:p.id,s:ins.semilla,lado:ins.lado,borde:ins.borde||"",ok:ins.correcta,el:elegida||"",nose:nose?1:0,ms,...(hu?{h:hu.nombre,hc:hu.t==null?"(vacío)":hu.t}:{})});E.err=E.err.slice(-3000)}
 x.d=E.n+VUELVE[x.b];guardar()}
/* META: aprendidas nuevas. Se calcula una vez por día; tope 20 (límite diario de conceptos nuevos). */
const hechasHoy=()=>((E.dia[hoy()]||{}).ap||[]).length;
function metaHoy(){const h=hoy();if(!E.meta||E.meta.dia!=h||E.meta.tot!=PAT.length||E.meta.fin!=FIN_NUEVAS){const f=PAT.filter(p=>!aprendida(p)).length+hechasHoy(),d=dias(h,FIN_NUEVAS);E.meta={dia:h,tot:PAT.length,fin:FIN_NUEVAS,k:d>0?Math.min(20,Math.ceil(f/d)):0}}return E.meta.k}
const faltaMeta=()=>hechasHoy()<metaHoy();
function racha(){let k=0;const d=new Date();for(let i=0;i<400;i++){const x=E.dia[hoy(d)];if(x&&x.ap.length||x&&!PAT.some(nueva)&&x.r)k++;else if(i)break;d.setDate(d.getDate()-1)}return k}
/* QUÉ SALE AHORA: con la meta sin cumplir, dos nuevas por cada repaso (las falladas son el primer repaso) → falladas → repasos
   → nuevas → la de turno más bajo. Nunca queda vacía. 20/12: las falladas iban antes que todo y, con 5 en caja 0, no salía ninguna nueva. */
let ULT=null;
function elegir(){const L=PAT.filter(p=>delTema(p)&&p!==ULT),ord=(a,b)=>est(a).d-est(b).d||est(a).b-est(b).b;if(!L.length)return PAT.find(delTema)||null;
 const v=L.filter(toca).sort(ord),mal=v.find(p=>est(p).b==0);
 const ult={};PAT.forEach(p=>{if(est(p))ult[p.tema]=Math.max(ult[p.tema]||0,est(p).t)});
 /* nuevas: se alternan los temas (el menos reciente) y dentro del tema va primero lo que aparece en más exámenes; a igualdad, el orden de la tabla */
 const NU=L.filter(p=>nueva(p)&&disponible(p)).sort((a,b)=>(ult[a.tema]||0)-(ult[b.tema]||0)||b.ex-a.ex);
 /* 22/12: los ejercicios de examen casi no salían (4 de 156 pasos). Si hay disponibles, 1 de cada 4 nuevas es un paso de examen o una cadena;
    un ejercicio empezado sigue antes que uno nuevo */
 const apH=(E.dia[hoy()]||{}).ap||[],exH=apH.filter(id=>PID[id]&&PID[id].tipo=="ejercicio"&&!PID[id].serie).length,NE=NU.filter(p=>p.tipo=="ejercicio"&&!(p.serie&&E.n<(E.ejp||0))),/* ejp: salió de un ejercicio de comunicación; no se empieza otro enseguida */
  emp=NE.find(p=>{const b=p.id.replace(/-(t\d+-\d+|\d+)$/,"");return PAT.some(q=>q!==p&&est(q)&&q.id.startsWith(b))}),
  /* por día, hasta DOS ejercicios completos, de tipos distintos: comunicación, ejercicio 1 (modelo o DSS) y C++. Va primero el tipo que hace más que no sale.
     Son 35 en ~20 días. Cuenta el día de la PRIMERA respuesta de cada parte (log): los repasos no gastan el ejercicio del día. El empezado va antes que otro */
  kS=p=>p.tema=="2a"?"com":p.tema=="3"?"cod":"ej1",pri={},ulS={},
  _=(E.log.forEach(l=>{if(!(l.id in pri))pri[l.id]=l.t}),PAT.forEach(p=>{if(p.serie&&pri[p.id])ulS[kS(p)]=Math.max(ulS[kS(p)]||0,pri[p.id])})),
  hoyS=Object.keys(ulS).filter(k=>hoy(new Date(ulS[k]))==hoy()),NS=hoyS.length>1?[]:NE.filter(p=>p.serie&&!hoyS.includes(kS(p))).sort((a,b)=>(ulS[kS(a)]||0)-(ulS[kS(b)]||0)||PAT.indexOf(a)-PAT.indexOf(b)),
  emz=p=>PAT.some(q=>q.e===p.e&&est(q)),NX=NE.filter(p=>!p.serie||emz(p)), /* hechos los del día, no arranca otro entero */
  ser=NE.find(p=>p.serie&&emz(p))||NS[0], /* en el orden de la prueba: el modelo antes que el DSS */
  nu=ser&&faltaMeta()?ser:NX.length&&exH*4<apH.length+1?(emp||NX[0]):NU.find(p=>p.tipo!="ejercicio")||NX[0];
 /* INSISTIR EN LO FLOJO (23-24/12): cada 5 respuestas sale una tarjeta ya vista que practica uno de los 3 conceptos más flojos
    (casillero o paso que falla en varias tarjetas, ver errores.js). Gana la de turno más cercano: así se refuerza el concepto, no la tarjeta */
 if(E.n%5==4&&typeof conceptos=="function"){const C=conceptos().slice(0,3),ids=new Set(C.flatMap(z=>[...z.ids])),f=L.filter(p=>ids.has(p.id)&&est(p)&&!nueva(p)).sort(ord)[0];if(f)return f}
 if(nu&&faltaMeta()&&(!v.length||E.n%3))return nu;if(mal)return mal;if(v.length)return v[0];if(nu)return nu;return L.filter(est).sort(ord)[0]||L[0]}
