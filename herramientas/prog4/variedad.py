"""Mide cuánto cambia cada patrón de opción múltiple entre apariciones.

    python3 herramientas/prog4/variedad.py [--tipos paquete,camino] [--n 60]

Para cada patrón genera N instancias con semillas distintas y cuenta:
- distintas: enunciados distintos (contexto + pregunta + correcta);
- correctas: textos distintos de la respuesta correcta;
- clases: nombres de clase distintos que aparecen (el dominio).
Un patrón con pocas distintas o una sola correcta se memoriza como solución, no como patrón.
"""
import argparse, functools, http.server, json, pathlib, re, threading
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("--tipos", default="paquete,camino,fichas,dibujo,definicion")
ap.add_argument("--n", type=int, default=60)  # con 60 semillas, un patrón de 20 variantes las muestra casi todas
a = ap.parse_args()

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass

S = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(R)))
threading.Thread(target=S.serve_forever, daemon=True).start()
B = f"http://127.0.0.1:{S.server_port}/"
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page()
    g.route("**/*", lambda r: r.continue_() if r.request.url.startswith(B) else r.abort())
    g.goto(B + "prog4/index.html"); g.wait_for_timeout(800)
    F = g.evaluate("""([tipos,n])=>PAT.filter(p=>tipos.includes(p.tipo)).map(p=>{const I=[];for(let s=1;s<=n;s++){try{const i=instancia(p,s*7919);I.push({f:JSON.stringify([i.contexto,i.pregunta,i.correcta,i.bloque||""]),c:String(i.correcta??""),txt:[].concat(i.contexto||[],i.pregunta||"",i.bloque||"").join(" ")})}catch(e){I.push({f:"ERR "+e.message,c:"",txt:""})}}return{id:p.id,tipo:p.tipo,I}})""", [a.tipos.split(","), a.n])
    b.close()
for x in F:
    I = x["I"]
    cl = {c for i in I for c in re.findall(r":([A-Z][a-zA-Z]+)", i["txt"])}
    print(f'{x["id"]:28} {x["tipo"]:10} distintas {len({i["f"] for i in I}):>3}  correctas {len({i["c"] for i in I}):>3}  clases {len(cl):>3}')
