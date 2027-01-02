"""Abre tarjetas con diagrama de comunicación en 390 × 844 y lista lo que se sale de la tarjeta.

    python3 herramientas/prog4/ver_com.py [--foto salida.png --id paq-sumar-sigue --semilla 5]
"""
import argparse, functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser(description=__doc__); ap.add_argument("--foto"); ap.add_argument("--id", default="paq-sumar-sigue"); ap.add_argument("--semilla", type=int, default=5)
a = ap.parse_args()

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass

S = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(R)))
threading.Thread(target=S.serve_forever, daemon=True).start()
B = f"http://127.0.0.1:{S.server_port}/"
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    g.route("**/*", lambda r: r.continue_() if r.request.url.startswith(B) else r.abort())
    g.goto(B + "prog4/index.html"); g.wait_for_timeout(800)
    malos = g.evaluate("""()=>{const out=[];let vistos=0;
      for(const p of PAT.filter(p=>/^paq-/.test(p.id)||p.tipo=='ejercicio'&&p.tema=='2a'))for(let s=1;s<=12;s++){
        abrir(p,s);const T=document.querySelector('#tarjeta');const card=T.getBoundingClientRect();
        T.querySelectorAll('.ctree .uc, .ctree .cm').forEach(e=>{vistos++;const r=e.getBoundingClientRect();if(r.right>card.right+1||r.left<card.left-1)out.push(p.id+'/'+s+': '+e.textContent.slice(0,40))})}
      return [vistos,out]}""")
    print("elementos revisados", malos[0], "· se salen", len(malos[1])); print("\n".join(malos[1][:15]))
    if a.foto:
        g.evaluate(f"abrir(PID['{a.id}'],{a.semilla})"); g.wait_for_timeout(200)
        g.locator("#tarjeta").screenshot(path=a.foto)
    b.close()
