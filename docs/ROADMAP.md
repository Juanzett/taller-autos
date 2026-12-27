# Roadmap — Taller

## Fase 1 — Base y MVP interactivo ✅
- Estructura Astro + TypeScript mobile-first con estética street/drift (grafito oscuro + acentos neón).
- **Motor de 4 tiempos**: esquema SVG + drag & drop (Pointer Events + tap-to-place) + quiz de 8 preguntas con fuentes.
- Primeras fichas reales para validar la arquitectura extensible:
  - Disciplina: **Drift** (setup + quiz).
  - Guía: **Cómo hacer drift y qué necesita el auto**.
  - Conceptos: **Óxido nitroso vs aire comprimido** y **Tipos de turbo**.
- Repositorio en GitHub publicado en Firebase Hosting (`https://turbo-garage-lab.web.app`).

## Fase 2 — Más sistemas mecánicos interactivos ✅
- Hub `/taller/` con los sistemas disponibles y próximos.
- **Sistema turbo** (7 piezas + intercooler, wastegate, BOV + quiz de 6 preguntas).
- **Diferencial** (6 piezas: piñón, corona, satélites, planetarios, caja, palieres + quiz abierto/LSD/Torsen/soldado).
- **Caja manual y embrague** (6 piezas + quiz de sincronizadores, rev-matching y dog-box).
- **Sistema de frenos** (6 piezas + quiz de hidráulica, brake fade, DOT 4 y latiguillos).

## Fase 3 — Métricas y feedback
- Eventos GA4 con banner de consentimiento (`modulo_abierto`, `pieza_colocada`, `quiz_respondida`, `quiz_completado`, `pais_tocado`, `sugerencia_enviada`).
- Botón "¿Qué te gustaría ver?" conectado a Google Forms.
- Compartir puntaje del quiz.

## Fase 4 — Disciplinas y guías de manejo ✅
- 6 disciplinas completas con setup y quiz: **Drift**, **Fórmula 1**, **Rally / WRC**, **WEC / Resistencia**, **Picadas / Drag** y **Track Day**.
- Guías: **Cómo hacer drift**, **Cómo manejar manual**, **Punta-tacón y rev-matching**, **Cómo armar un motor paso a paso**.
- Comparativas: **Óxido nitroso vs aire comprimido**, **Tipos de turbo**, **NA vs Turbo vs Supercharger**, **RWD vs FWD vs AWD**.

## Fase 5 — Carreras y Mapa de marcas ✅
- **Carreras (`/carreras`)**: F1 vía API Jolpica durante el build (con GitHub Action diaria `.github/workflows/update-f1.yml`), fechas en UTC mostradas en hora local, más WEC y WRC desde JSON.
- **Mapa de marcas (`/marcas`)**: SVG con `d3-geo` + `world-atlas` (Natural Earth) y lista de países como alternativa accesible.

## Qué mirar cada 2 semanas (cuando haya métricas)
- Qué módulo se abre más y cuál se abandona.
- Preguntas con menos aciertos (¿difíciles o mal redactadas?).
- Sugerencias recibidas y usuarios que vuelven.
