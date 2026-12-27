# Taller — Aprendé de autos jugando

> Web app gratuita, en español y *mobile-first* con estética street / drift para aprender mecánica, disciplinas del automovilismo, técnicas de manejo y conceptos clave **armando piezas y respondiendo quizzes**.

🔗 **Demo en vivo:** [https://taller-autos.juan-nunez00.workers.dev](https://taller-autos.juan-nunez00.workers.dev)

![Live](https://img.shields.io/badge/Demo-Online-39FF88?style=flat-square)
![Astro](https://img.shields.io/badge/Astro-5-FF5D01?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)
![Status](https://img.shields.io/badge/Estado-Fase%202%20completa-39FF88?style=flat-square)

---

## ¿Qué incluye hoy?

- **Taller interactivo (`/taller`)** — *drag & drop* con Pointer Events + tap-to-place + quizzes con fuentes:
  - **Motor de 4 tiempos** (`/taller/motor-4t`): 8 piezas + 8 preguntas.
  - **Sistema turbo** (`/taller/turbo`): 7 piezas (compresor, CHRA, turbina, múltiple, BOV, wastegate, intercooler) + 6 preguntas.
  - **Diferencial** (`/taller/diferencial`): 6 piezas (piñón, corona, satélites, planetarios, caja, palieres) + 6 preguntas.
  - **Caja manual y embrague** (`/taller/caja-manual`): 6 piezas (embrague, eje primario, engranajes, sincronizador, horquilla/selectora, eje secundario) + 6 preguntas.
  - **Sistema de frenos** (`/taller/frenos`): 6 piezas (servofreno, bomba, latiguillos, pinza, pastillas, disco ventilado) + 6 preguntas.
- **Disciplinas (`/disciplinas`)**
  - **Drift**: qué es, cómo se puntúa, setup esencial del auto y quiz de 4 preguntas.
  - Estructura lista para sumar **F1, Rally/WRC, WEC y Picadas/Drag**.
- **Guías de manejo (`/guias`)**
  - **Cómo hacer drift y qué necesita el auto** (técnicas de iniciación, transferencia de peso, LSD, ángulo de dirección, freno de mano).
- **Conceptos y comparativas (`/conceptos`)**
  - **Óxido nitroso (N₂O) vs aire comprimido / inducción forzada**.
  - **Tipos de turbo** (single, twin-scroll, bi-turbo, VGT/VTG y supercharger).

---

## Stack y arquitectura

- **Framework:** [Astro](https://astro.build/) (sitio 100% estático, sin base de datos ni login).
- **Lenguaje:** TypeScript en modo estricto.
- **Estilos:** CSS puro con variables de diseño (tema grafito oscuro + acentos neón cian, magenta y ámbar), *mobile-first*.
- **Interacción:** Pointer Events nativos (sin librerías pesadas de drag & drop).
- **Contenido extensible:**
  - `src/data/sistemas/<id>.json` + `public/svg/<id>.svg` → nuevos sistemas mecánicos interactivos.
  - `src/data/disciplinas/<id>.json` → nuevas disciplinas y sus quizzes.
  - `src/content/guias/*.md` → guías de manejo y armado.
  - `src/content/conceptos/*.md` → comparativas técnicas y preguntas frecuentes.

---

## Cómo correrlo en local

```bash
npm install
npm run dev
```

Para generar el sitio estático de producción:

```bash
npm run build
npm run preview
```

---

## Roadmap

Consultá el detalle completo en [`docs/ROADMAP.md`](./docs/ROADMAP.md):

1. **Fase 1:** Motor 4 tiempos (drag & drop + quiz) + base extensible con Drift, tipos de turbo y N₂O vs aire.
2. **Fase 2:** Más sistemas mecánicos interactivos (tipos de turbo, caja manual, diferencial/LSD, frenos).
3. **Fase 3:** Métricas (GA4 con consentimiento), sugerencias (Google Forms) y compartir puntaje.
4. **Fase 4:** Más disciplinas (F1, Rally/WRC, WEC, Drag) y guías de manejo (punta-tacón, frenado regresivo, armado de motor).
5. **Fase 5:** Calendarios y resultados de carreras (F1 en build vía Jolpica; WEC/WRC manual JSON) + Mapa de marcas (`d3-geo` + `world-atlas`).

---

## Reglas de contenido

- Todo dato técnico debe incluir al menos una fuente verificable.
- Zonas táctiles de **44 px o más** en móvil y soporte de teclado.
- Sin datos personales ni trackers antes de que el usuario acepte.
