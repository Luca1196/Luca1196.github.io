#!/usr/bin/env python3
"""DIAGNÓSTICO PROACTIVO (6/12, Luca: «quiero que nos anticipemos a que te des cuenta de los problemas en función del historial; yo te tuve que
decir que el problema era por dónde empezar y no estaba mejorando en eso»). Correr en CADA «actualizá / dame feedback», antes de leer las notas:
   gh api "repos/Luca1196/Luca1196.github.io/contents/progreso.json?ref=datos" --jq .content | base64 -d > /tmp/progreso.json
   python3 herramientas/diagnostico.py /tmp/progreso.json
Imprime señales de ESTANCAMIENTO con su dato. Cada «⚠» se le cuenta a Luca con el número y una propuesta, sin esperar a que él lo note.
Umbrales en las constantes de abajo (ajustarlos si dan falsas alarmas, con fecha y motivo)."""
import json, sys, datetime as dt, collections as C
TZ = dt.timezone(dt.timedelta(hours=-3)); POS_UMBRAL = .50; DIAS = 5; MIN_N = 6  # POS_UMBRAL: las 2 primeras fichas (arranque); con .40 en la 1.ª sola, el 6/12 no avisaba (37 %) y el problema era real
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "/tmp/progreso.json"))
er = json.loads(d["keys"]["err1"]["d"]); log = er["log"]
dia = lambda e: dt.datetime.fromtimestamp(e["t"] / 1000, TZ).date().isoformat()
ficha = lambda e: min(e["a"].split("[")[0].count(")") if "(" in e["a"] else e["a"].split("[")[0].count("\n"), 4)  # nº de fichas ya puestas antes del error
hoy = sorted(er.get("crd", {}))[-DIAS:]
print("## Ritmo (tiempo activo y acierto por día)")
for k in hoy:
    c = er["crd"][k]; f = er.get("ftd", {}).get(k, [0, 0]); n = len(c); ok = sum(v[0] for v in c.values())
    print(f"- {k}: {round((sum(v[1] for v in c.values()) + f[1]) / 60)} min · tarjetas {ok}/{n} sin error ({round(100 * ok / n) if n else 0}%) · flashcards {f[0]}")
ar = json.loads(d["keys"]["ar1"]["d"]) if "ar1" in d["keys"] else {}
for k, (n, ok, sec) in sorted(ar.get("dias", {}).items())[-DIAS:]:
    print(f"- {k} Arranques: {n} tarjetas, {ok} bien ({round(100 * ok / n) if n else 0}%) · {round(sec / 60)} min · {round(sec / n) if n else 0} s por tarjeta")
rec = [e for e in log if dia(e) in hoy]
print("\n## ¿En qué ficha falla? (0 = la primera: arranque / qué hay que mostrar)")
for nombre, filtro in [("pruebas", lambda e: "probar" in e.get("g", "") + e.get("q", "")), ("ejercicios", lambda e: "probar" not in e.get("g", "") + e.get("q", ""))]:
    L = [e for e in rec if filtro(e)]
    if len(L) < MIN_N: continue
    P = C.Counter(map(ficha, L)); ns = C.Counter(ficha(e) for e in L if e.get("ns"))
    print(f"- {nombre}: {len(L)} errores · por ficha {dict(sorted(P.items()))} · «No sé» {dict(sorted(ns.items()))}")
    if (P[0] + P[1]) / len(L) >= POS_UMBRAL: print(f"  ⚠ {round(100 * (P[0] + P[1]) / len(L))}% de los errores de {nombre} son en las DOS PRIMERAS fichas: falla el arranque (reconocer qué tipo de problema es), no el cuerpo.")
print("\n## Conceptos que NO mejoran (errores por día, últimos días)")
por = C.defaultdict(C.Counter)
for e in rec: por[e.get("cp") or e.get("g", "?").split(" · ")[0]][dia(e)] += 1
for cp, cnt in sorted(por.items(), key=lambda x: -sum(x[1].values()))[:10]:
    serie = [cnt.get(k, 0) for k in hoy]; dias_con = sum(1 for x in serie if x)
    marca = "  ⚠ sigue fallando en 3+ sesiones: el formato no lo está entrenando" if dias_con >= 3 and serie[-1] >= serie[0] else ""
    print(f"- {cp}: {serie}{marca}")
print("\n## Repeticiones: misma tarjeta fallada en varios días")
rep = C.defaultdict(set)
for e in rec: rep[e.get("g", "?")].add(dia(e))
for g, ds in sorted(rep.items(), key=lambda x: -len(x[1]))[:6]:
    if len(ds) >= 3: print(f"- ⚠ {g}: falló en {len(ds)} días distintos")
