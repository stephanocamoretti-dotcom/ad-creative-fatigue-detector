<p align="right">
  <a href="./README.md">🇺🇸 Read in English</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Banner de Ad Creative Fatigue Detector" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Hono-AdTech_API-38BDF8?style=for-the-badge&logo=hono&logoColor=white" alt="Hono" />
  <img src="https://img.shields.io/badge/Meta_Insights-Fatiga_Creativa-F59E0B?style=for-the-badge&logo=meta&logoColor=white" alt="Meta Insights" />
  <img src="https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge" alt="Licencia MIT" />
</p>

# ad-creative-fatigue-detector

Motor programático de **detección de fatiga creativa y rotación de anuncios** en **TypeScript + Hono** para **Meta Marketing API Insights**. En lugar de esperar a que se desplome el ROAS, califica cada anuncio de `0 a 100` usando tres indicadores adelantados —**saturación de frecuencia**, **caída de CTR frente a su línea base** e **inflación de CPM**— y recomienda acciones concretas (`rotate_hook_variant` o `retire_and_replace`).

---

## Por qué las señales tempranas superan al ROAS rezagado

<p align="center">
  <img src="./assets/fatigue-early-warning.svg" alt="ROAS rezagado vs Señales tempranas de fatiga" width="100%" />
</p>

---

## Flujo de Calificación y Rotación

```mermaid
flowchart LR
    Insights["Meta Ad Insights level=ad"] --> Scorer["assessCreativeFatigue"]
    Scorer -->|"Puntaje 0 a 24"| Healthy["healthy — Seguir Escalando"]
    Scorer -->|"Puntaje 25 a 44"| Monitor["monitor — Preparar Variantes"]
    Scorer -->|"Puntaje 45 a 69"| Rotate["rotate_hook_variant"]
    Scorer -->|"Puntaje 70 a 100"| Retire["retire_and_replace"]
```

---

## Inicio rápido

```bash
git clone https://github.com/stephanocamoretti-dotcom/ad-creative-fatigue-detector.git
cd ad-creative-fatigue-detector
npm install
cp .env.example .env
npm run dev
```

---

## Ideas de escalado para producción

1. **Generación automática de nuevos hooks con IA**: Cuando un anuncio entra en `rotate_hook_variant`, dispara un flujo generativo para producir 3 nuevos ganchos de 3 segundos conservando el cuerpo ganador.
2. **Agrupación por `creative_fingerprint`**: Consolida métricas entre distintos conjuntos de anuncios que comparten el mismo `creative_fingerprint`.
3. **Resumen matutino en Slack para Media Buyers**: Ejecuta `/v1/meta/live-insights` por cron y publica los anuncios más fatigados ordenados por `fatigueScore`.

---

## Referencias

- [Meta for Developers — Ads Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights)
- [Meta Marketing API — Referencia de Ad Insights](https://developers.facebook.com/documentation/ads-commerce/graph-api/reference/adgroup/insights.md)
- [Meta for Developers — Resumen de Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api)
