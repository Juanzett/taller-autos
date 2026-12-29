# Turbo Garage Lab — Aprendé de autos jugando

> Plataforma web gratuita, *mobile-first* y estética street / drift para aprender mecánica, disciplinas del automovilismo, mantenimiento básico, técnicas de manejo y conceptos clave **armando piezas, jugando y respondiendo quizzes**.

🔗 **Demo en vivo:** [https://turbo-garage-lab.web.app](https://turbo-garage-lab.web.app)

![Live](https://img.shields.io/badge/Demo-Online-39FF88?style=flat-square)
![Astro](https://img.shields.io/badge/Astro-5-FF5D01?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Hosting%20%2B%20Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![i18n](https://img.shields.io/badge/Idiomas-ES%20%7C%20PT%20%7C%20EN%20%7C%20JA-00F0FF?style=flat-square)

---

## ¿Qué incluye?

- **Taller interactivo (`/taller` — 15 sistemas):** *drag & drop* con Pointer Events + alternativa *tap-to-place* + quizzes aleatorios con fuentes:
  - Motor 4 tiempos, Rotativo Wankel, Motor eléctrico (EV), Sistema híbrido F1, Turbo, Diferencial, Caja manual y embrague, Frenos, Suspensión coilover, Dirección asistida (EPS), Inyección electrónica (EFI), Sistema de encendido y carga, Sistema de escape, Refrigeración y Aerodinámica / efecto suelo.
- **Disciplinas (`/disciplinas` — 8 categorías):** Drift, Fórmula 1, Rally/WRC, Resistencia/WEC, Picadas/Drag, Track Day, Turismo Carretera (TC) y Stock Car Brasil.
- **Básicos de mantenimiento (`/basicos`):** cambio de aceite y filtro, cambio de luces, verificaciones en 5 min, rueda pinchada, puente de batería, escobillas, lectura de neumáticos/DOT, testigos del tablero y recalentamiento.
- **Herramientas clave (`/herramientas`):** 3 kits (baúl, taller en casa, diagnóstico) con checklist interactivo guardado en `localStorage`.
- **Guías (`/guias`) y Conceptos (`/conceptos`):** cómo hacer drift, manejo manual, punta-tacón/rev-matching, cómo armar un motor, N₂O vs aire comprimido, tipos de turbo, NA vs Turbo vs Supercharger y RWD vs FWD vs AWD.
- **Carreras (`/carreras`):** calendario y resultados de **Fórmula 1** (vía Jolpica con GitHub Action diaria `.github/workflows/update-f1.yml`), **WEC**, **WRC**, **ACTC (TC)**, **TN**, **TC2000** y **Stock Car Brasil**.
- **Mapa mundial de marcas (`/marcas`):** SVG interactivo con `d3-geo` + `world-atlas` y lista accesible.
- **Simuladores y animaciones (`/videos`):** 6 simuladores SVG interactivos en vivo (4T, Wankel, Turbo, Diferencial, Aerodinámica v² y Refrigeración).
- **Juegos (`/juegos`):** Desafío diario cada 24 hs (+5 pts al Ranking) y Semáforo de largada F1/Drag (reflejos en `ms`).
- **Herramientas rápidas:** **Calculadoras (`/calculadoras`)** y **Glosario buscable (`/glosario`)**.
- **Comunidad (`/comunidad`), Ranking (`/ranking`) y Backup (`/backup`):** sincronizados con **Firebase Firestore** (ventana/TTL de 30 días + exportación JSON) y segmentados por idioma (`ES / PT / EN / 日本語`).
- **Contacto (`/contacto`)** con generación de tickets y envío vía FormSubmit, y **Apoyar (`/apoyar`)** con link de Mercado Pago.
- **Seguridad y privacidad:** variables de entorno en `.env` (ignorado por Git; plantilla en `.env.example`) y GA4 cargado solo tras consentimiento.

---

## Cómo correrlo en local

```bash
cp .env.example .env   # completar con tu config pública de Firebase Web
npm install
npm run dev
```

Build y deploy:

```bash
npm run build
npm run deploy
```
