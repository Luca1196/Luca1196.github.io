---
tags: [practica-tipo-duolingo]
max_turns: 60
timeout_seconds: 1800
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Te adjunto otro examen de Prog4 (Dic2026). Ejercicio 2a: diagrama de comunicación de la operación totalEnvios(idCliente): Real, que suma el costo de todos los envíos de un cliente. Solución: 1: cli := find(idCliente) sobre la colección de clientes del Controlador; 2: t := totalEnvios() a cli; 2.1*: e := next() sobre sus envíos; 2.2*: c := getCosto() a e.

Sumalo a la app.
