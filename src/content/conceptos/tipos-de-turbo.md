---
titulo: "Por qué existen distintos tipos de turbo"
resumen: "Qué problema resuelve cada arquitectura de sobrealimentación: single, twin-scroll, bi-turbo, VGT/VTG y supercharger."
etiqueta: "Sobrealimentación"
acento: "cyan"
fuentes:
  - "https://en.wikipedia.org/wiki/Turbocharger"
  - "https://en.wikipedia.org/wiki/Twin-scroll_turbocharger"
  - "https://en.wikipedia.org/wiki/Variable-geometry_turbocharger"
verificado: true
---

Todos los turbos buscan lo mismo: usar la energía de los gases de escape para comprimir más aire hacia el motor. Pero hay un **dilema físico inevitable**:

- Un turbo **chico** se acelera rápido (*poco lag*), pero se queda corto de caudal a altas RPM.
- Un turbo **grande** entrega mucha potencia arriba, pero tarda más en cargar (*mucho lag*).

De ese compromiso nacen los distintos tipos:

## 1. Turbo simple (*Single turbo*)
Una sola turbina alimenta al motor. Es la opción más simple, liviana y económica. Muy común en preparaciones de calle y drift donde se busca simplicidad y techo de potencia alto.

## 2. Twin-scroll (doble entrada)
Sigue siendo un solo turbo, pero la carcasa de escape divide los gases en **dos canales** que separan los pulsos de cilindros que no interfieren entre sí.
- **Resultado:** mejor respuesta en baja y menos interferencia de gases sin sumar un segundo turbo.

## 3. Bi-turbo / Twin-turbo
Usa dos turbos:
- **En paralelo:** cada turbo alimenta a la mitad de los cilindros (típico en motores en V o 6 en línea). Al ser más chicos, cargan más rápido.
- **Secuencial:** un turbo chico actúa en bajas RPM y uno más grande entra en altas RPM para tener respuesta y potencia arriba.

## 4. Geometría variable (VGT / VTG)
Adentro de la turbina tiene **álabes móviles** que cambian el ángulo de entrada de los gases:
- Cerrados a bajas RPM → aceleran el gas y reducen el lag.
- Abiertos a altas RPM → permiten mucho flujo sin ahogar el motor.  
Muy usado en diésel modernos y en algunos nafteros de alta gama (como Porsche) porque deben soportar altísima temperatura.

## 5. Supercharger (compresor mecánico)
No usa gases de escape: va movido por una **correa conectada al cigüeñal**.
- **Ventaja:** respuesta instantánea (cero turbo lag).
- **Contra:** consume parte de la potencia del motor para girar.

| Tipo | Respuesta en baja | Potencia en alta | Complejidad |
|---|---|---|---|
| **Single chico** | Muy buena | Limitada | Baja |
| **Single grande** | Lenta (lag) | Muy alta | Baja |
| **Twin-scroll** | Buena | Alta | Media |
| **Bi-turbo secuencial** | Excelente | Muy alta | Alta |
| **VGT / VTG** | Excelente | Alta | Alta |
| **Supercharger** | Instantánea | Media-alta | Media |
