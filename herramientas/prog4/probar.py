#!/usr/bin/env python3
"""Prueba /prog4 en un Chrome de 390 × 844. Necesita: pip install playwright.
   python3 herramientas/prog4/probar.py            → con los patrones publicados
   python3 herramientas/prog4/probar.py --muestra  → con los de muestra.js (prueba el motor)
   --tabla tabla.csv exporta la tabla de patrones (la fila vive junto a su generador).
   --mazo salida.jsonl exporta 200 instancias por patrón para scripts/controlar.py del skill. --captura carpeta guarda imágenes."""
import argparse,functools,http.server,json,pathlib,shutil,sys,threading
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parents[2];a=argparse.ArgumentParser();a.add_argument("--muestra",action="store_true");a.add_argument("--mazo");a.add_argument("--captura");a.add_argument("--tabla");a=a.parse_args()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*_):pass
S=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(R)));threading.Thread(target=S.serve_forever,daemon=True).start();B=f"http://127.0.0.1:{S.server_port}/"
JUGAR="""([n])=>{const o={alto:{},falla:[],nuevas:[],vistas:{}};for(let k=0;k<n;k++){{const ah=document.querySelector('[data-a=ahora]');if(ah){o.alto['ejemplo '+ULT.id]=Math.round(ah.getBoundingClientRect().bottom+scrollY);ah.click()}}if(!T){const q=document.querySelector('[data-ej=ir]')||document.querySelector('.pri[data-a=seguir]');q.click();if(!T)continue}const p=T.p,i=T.ins,b=document.querySelector('.pie').getBoundingClientRect().bottom+scrollY;o.alto[p.id]=Math.max(o.alto[p.id]||0,Math.round(b));
 if(T&&!est(p))o.nuevas.push(p.id);o.vistas[p.id]=(o.vistas[p.id]||0)+1;const c=q=>document.querySelector(q),modo=k%9==4?'nose':k%5==3?'mal':'bien';
 if(c('[data-ej=ir]')){c('[data-ej=ir]').click();continue}
 if(p.serie){let hubo=0;for(let z=0;z<40&&!T.fin;z++){const d=T.Q[T.k],b=q=>c(q).click(),pz=x=>b(`[data-pz="${x}"]`);if(d.k=='todo')CAS2.forEach(([k])=>{const q=quiere(p.m,k);b(`[data-cas="${k}"]`);(k=='p'?trozar(p.m.p):k=='n'?q.split(''):k=='t'||k=='f'?trozos(q):q?[q]:[]).forEach(x=>{if(T.cs!=k)b(`[data-cas="${k}"]`);pz(x)})}),b('[data-chk]');
   else if(!hubo&&modo=='nose'){b('[data-ns]');hubo=1}else if(d.ops){const mal=!hubo&&modo=='mal';hubo=hubo||mal;b(`[data-op="${T.O.indexOf(d.ops[mal?1:0])}"]`)}else{(d.ok||d.set).forEach(pz);b('[data-chk]')}
   if(d.k!='todo'&&!c('#tarjeta mark'))o.falla.push('sin marca '+p.id+' '+d.k);o.alto[p.id+' '+d.k]=Math.round(c('.pie').getBoundingClientRect().bottom+scrollY);if(!T.fin)b('[data-sig]')}
  if(T.fin.bien!=!hubo)o.falla.push(modo+' mal contado '+p.id);c('[data-sig]').click();const f=c('.pri[data-a=seguir]');if(f)f.click();continue}
 if(!i.pregunta.includes(i.dato)&&!i.contexto.some(l=>l.includes(i.dato)))o.falla.push('sin dato '+p.id);
 if(modo=='nose')c('[data-a=nose]').click();else if(i.opciones)c(`[data-o="${i.lista.findIndex(x=>modo=='mal'?x.t!=i.correcta:x.t==i.correcta)}"]`).click();
 else{if(modo=='mal'){const need=new Set(i.huecos.filter(h=>h.t!=null).flatMap(h=>h.partes||[h.t]));c(`[data-f="${i.lista.findIndex(x=>x.por&&!need.has(x.t))}"]`).click()}/* orden al revés: no debe contar como error */
  for(const h of i.huecos.filter(h=>h.t!=null).reverse()){const z=c(`[data-h="${h.k}"]`);z&&z.click();for(const t of h.partes||[h.t]){const z2=c(`[data-h="${h.k}"]`);z2&&z2.click();const j=i.lista.findIndex((x,j)=>x.t===t&&!T.usadas.includes(j));c(`[data-f="${j}"]`).click()}}}
 if(!T.fin)o.falla.push('no termina '+p.id);else if(T.fin.bien!=(modo=='bien'))o.falla.push(modo+' mal contado '+p.id);if(T.fin&&!c('mark'))o.falla.push('sin marca '+p.id);c('[data-a=seguir]').click()}
 o.n=E.n;o.meta=[hechasHoy(),metaHoy(),racha()];o.cajas=Object.fromEntries(Object.entries(E.c).map(([k,v])=>[k,v.b]));return o}"""
with sync_playwright() as p:
    c=shutil.which("google-chrome") or shutil.which("chromium");b=p.chromium.launch(args=["--no-sandbox"],**({"executable_path":c} if c else {}));g=b.new_page(viewport={"width":390,"height":844});er=[];g.on("pageerror",lambda e:er.append(str(e)))
    g.route("**/*",lambda r:r.continue_() if r.request.url.startswith(B) else r.abort());g.goto(B+"prog4/index.html")
    if a.muestra:g.add_script_tag(path=str(R/"herramientas/prog4/muestra.js"));g.evaluate("siguiente()")
    n=g.evaluate("PAT.length");print("patrones",n)
    if n and not a.muestra:
        # CLAVE (27/12): la clave marcada tiene que estar en la letra y ser una parte, no la línea entera. Antes había un respaldo que
        # (las definiciones no: su letra es el término, que es la pista entera)
        # marcaba la última línea, así que este control no podía fallar (Luca: «teóricamente teníamos mecanismos para evitarlo»).
        cl=g.evaluate("""()=>{const sin=new Set(),ent=new Set();PAT.filter(p=>!RETIRADAS[p.id]&&p.tipo!='definicion').forEach(p=>{for(let s=1;s<=4;s++){let i;try{i=instancia(p,s)}catch(e){continue}
          const d=(i.dato||'').trim(),L=(i.contexto||[]).map(l=>l.replace(/^▶ /,'').trim());if(!d||!L.join(' ').includes(d))sin.add(p.id);else if(L.some(l=>l==d))ent.add(p.id)}});
          return {sin:[...sin],ent:[...ent].filter(x=>!sin.has(x))}}""")
        print("claves: no están en la letra",len(cl["sin"]),cl["sin"][:40]);print("claves: marcan la línea entera",len(cl["ent"]),cl["ent"][:40])
    if n and not a.muestra:
        k=g.evaluate("""()=>{const f=[],X=Object.values(ARBOL).flatMap(t=>t.flatMap(q=>q[1]));X.forEach(c=>{if(!PID[c[3]])f.push('camino sin tarjeta '+c[3]);if(c[2]!='*'&&c[2]&&c[2].split(' ').some(e=>!PRUEBAS[e]))f.push('prueba rara '+c[0])});
         PAT.forEach(p=>{if(p.tipo=='camino'&&!X.some(c=>c[3]==p.id))f.push('no está en el árbol de decisiones '+p.id);if(!ES_EX(p)&&!NOMBRE[p.id])f.push('sin nombre '+p.id);p.usa.forEach(u=>{if(!PID[u])f.push('previa inexistente '+p.id)})});
         const ok=new Set();for(let c=1;c;){c=0;PAT.forEach(p=>{if(!ok.has(p.id)&&p.usa.every(u=>ok.has(u))){ok.add(p.id);c=1}})}PAT.forEach(p=>{if(!ok.has(p.id))f.push('bloqueada para siempre '+p.id)});
         const t0=performance.now(),cr=Object.keys(TEMAS).flatMap(t=>tramos(t).map(([n,re])=>[t+' '+n,plano(t,re).k])).map(([t,k])=>{return t+': '+k.x+' cruces, '+k.tapa+' tapados'});return{f,cr,ms:Math.round(performance.now()-t0),caminos:X.length}}""")
        print("árboles",k)
        for v in("progreso","decisiones","errores"):
            g.click(f"nav [data-v={v}]");w=g.evaluate("document.documentElement.scrollWidth");print(v,"ancho",w);er+=["desborda "+v]*(w>390)
            if a.captura:g.screenshot(path=f"{a.captura}/{v}.png",full_page=True)
        g.click("nav [data-v=tarjeta]");er+=k["f"]
    if n:
        if a.captura:
            for i in range(min(n,8)):g.evaluate("i=>abrir(PAT[i],5)",i);g.screenshot(path=f"{a.captura}/t{i}.png")
            g.evaluate("siguiente()")
        x=g.evaluate(JUGAR,[max(60,n*4)]);alto=[k for k,v in x["alto"].items() if v>844];print("no entran:",alto,"· más alta",max(x["alto"].items(),key=lambda t:t[1]));print("fallas:",x["falla"][:10]);print("orden de nuevas:",x["nuevas"][:15]);print("respuestas",x["n"],"meta/hoy/racha",x["meta"],"cajas",x["cajas"])
        f=g.evaluate("""()=>{const a=JSON.parse(JSON.stringify(E)),b=VACIO(),r=SYNC.fusionar(a,b),s=SYNC.fusionar(b,a),id=Object.keys(a.c)[0],n=JSON.parse(JSON.stringify(a));n.c[id].b=0;n.c[id].t=Date.now()+9e9;return[JSON.stringify(r.c)==JSON.stringify(a.c),JSON.stringify(s.c)==JSON.stringify(a.c),r.err.length==a.err.length,SYNC.fusionar(a,n).c[id].b==0]}""");print("fusión",f)
        z=g.evaluate("""()=>{ver('errores');HI.f='todo';HI.n=1e4;verErrores();const t=textoErrores();return{filas:document.querySelectorAll('.his').length,log:E.log.length,mal:E.log.filter(x=>x.r!=1).length,fallos:E.err.length,cubre:historial().filter(x=>x.r!=1).every(x=>x.e),ancho:document.documentElement.scrollWidth,flojas:flojas().length,conf:confusiones().length,texto:t.length,raro:((t+document.querySelector('#errores').innerText).match(/.{0,50}\b(undefined|NaN|null)\b.{0,20}/)||[''])[0]}}""");print("errores",z)
        if z["filas"]!=z["log"] or z["mal"]!=z["fallos"] or not z["cubre"] or z["raro"] or z["ancho"]>390:er.append("sección Errores")
        g.reload();print("progreso tras recargar:",g.evaluate("E.n")==x["n"])
        mal=alto or x["falla"] or not all(f)
        if a.tabla:
            import csv
            F=g.evaluate("""()=>PAT.map(p=>{const i=instancia(p,7);return{id:p.id,tema:p.tema,tipo:p.id.startsWith('cad-')?'cadena':p.tipo,pregunta:i.pregunta,decide:p.decide||'',varia:p.tipo=='ejercicio'?'':p.varia||'',bordes:p.bordes?'sí':'',respuesta:p.resp||'',trampas:p.trampas||'',sale_de:p.sale||'',usa:p.usa.join(';'),examenes:p.ex||1}})""")
            with open(a.tabla,"w",newline="",encoding="utf-8") as h:w=csv.DictWriter(h,F[0].keys());w.writeheader();w.writerows(F)
        if a.mazo:
            if a.muestra:g.add_script_tag(path=str(R/"herramientas/prog4/muestra.js"))
            L=g.evaluate("()=>PAT.flatMap(p=>Array.from({length:200},(_,s)=>{const i=instancia(p,s*7919+1);return{patron:p.id,tema:p.tema,tipo:p.tipo,contexto:i.contexto,pregunta:i.pregunta,opciones:(i.opciones||i.extra).map(o=>({t:o.t,por:o.por})),correcta:i.correcta,lado:i.lado,borde:i.borde||'',dato:i.dato,fuente:i.fuente,arma:!i.opciones}}))");open(a.mazo,"w").write("\n".join(json.dumps(x,ensure_ascii=False) for x in L))
    else:mal=False;print(g.inner_text("#tarjeta"))
    print("errores js",er);b.close();sys.exit(1 if mal or er else 0)
