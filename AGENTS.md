# Reglas del proyecto — Taller (web app de autos)

- **Stack:** Astro + TypeScript en modo estricto, sitio estático publicado en Cloudflare Pages. Sin base de datos ni login.
- **Idioma y enfoque:** Español, *mobile-first*, estética street / drift (grafito oscuro + acentos neón con alto contraste).
- **Contenido extensible:**
  - Sistemas mecánicos: `src/data/sistemas/<id>.json` + `public/svg/<id>.svg`.
  - Disciplinas: `src/data/disciplinas/<id>.json`.
  - Guías y conceptos: Content Collections en `src/content/guias/` y `src/content/conceptos/`.
  - Todo módulo técnico incluye fuentes verificables y `verificado: true/false`.
- **Interacción y accesibilidad:**
  - *Drag & drop* siempre con **Pointer Events** (no HTML5 drag & drop nativo).
  - Alternativa táctil/teclado: seleccionar pieza y luego tocar/activar el destino.
  - Zonas táctiles de al menos `44px × 44px`.
- **Métricas (futuro):** GA4 solo después de consentimiento del usuario, sin datos personales.
- **Alcance:** Mantener el código simple y limpio, sin dependencias innecesarias.
