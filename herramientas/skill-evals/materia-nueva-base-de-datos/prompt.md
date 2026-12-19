---
tags: [practica-tipo-duolingo]
max_turns: 60
timeout_seconds: 1800
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Arrancamos Bases de Datos 1. El examen es el 20/2. Te pego dos ejercicios de examen resueltos:

Ej 1 (Feb25). Dado R(A,B,C,D) con F = {A→B, B→C, CD→A}, hallar las claves y decir si está en FNBC. Solución: cierres {A}+ = ABC, {CD}+ = ABCD, {AD}+ = ABCD, {BD}+ = ABCD; claves AD, BD, CD. A→B viola FNBC porque A no es superclave.

Ej 2 (Jul25). Dado R(A,B,C,D,E) con F = {AB→C, C→D, D→E}, hallar las claves y descomponer en FNBC. Solución: {AB}+ = ABCDE, clave AB. C→D viola FNBC: R1(C,D), R2(A,B,C,E); en R2, AB→C y C→E (por transitividad) viola: R21(C,E), R22(A,B,C).

Armame la práctica.
