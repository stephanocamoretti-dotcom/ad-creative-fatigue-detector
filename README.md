<p align="right">
  <a href="./README.es.md">🇪🇸 Leer en Español</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Ad Creative Fatigue Detector Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Hono-AdTech_API-38BDF8?style=for-the-badge&logo=hono&logoColor=white" alt="Hono" />
  <img src="https://img.shields.io/badge/Meta_Insights-Creative_Fatigue-F59E0B?style=for-the-badge&logo=meta&logoColor=white" alt="Meta Insights" />
  <img src="https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge" alt="MIT License" />
</p>

# ad-creative-fatigue-detector

A programmatic **Creative Fatigue Detector & Rotation Engine** in **TypeScript + Hono** for **Meta Marketing API Insights**. Instead of waiting for ROAS to crash, it scores every active ad from `0–100` using three leading indicators—**Frequency saturation**, **CTR decay vs. 7-day baseline**, and **CPM inflation**—and recommends exact creative actions (`rotate_hook_variant` vs. `retire_and_replace`).

---

## Why Leading Creative Signals Beat Lagging ROAS

<p align="center">
  <img src="./assets/fatigue-early-warning.svg" alt="Lagging ROAS vs Leading Creative Fatigue Signals" width="100%" />
</p>

---

## Scoring & Rotation Flow

```mermaid
flowchart LR
    Insights["Meta Ad Insights level=ad"] --> Scorer["assessCreativeFatigue"]
    Scorer -->|"Score 0 to 24"| Healthy["healthy — Keep Scaling"]
    Scorer -->|"Score 25 to 44"| Monitor["monitor — Queue Variants"]
    Scorer -->|"Score 45 to 69"| Rotate["rotate_hook_variant"]
    Scorer -->|"Score 70 to 100"| Retire["retire_and_replace"]
```

---

## Quick Start

```bash
git clone https://github.com/stephanocamoretti-dotcom/ad-creative-fatigue-detector.git
cd ad-creative-fatigue-detector
npm install
cp .env.example .env
npm run dev
```

Scan a batch of ad insights:

```bash
curl -X POST http://localhost:8791/v1/fatigue/scan \
  -H "Content-Type: application/json" \
  -d '{
    "ads": [
      {
        "adId": "ad_99210",
        "adName": "UGC_Hook_V1_AfternoonCrash",
        "creativeFingerprint": "fp_8812",
        "spend": 240,
        "frequency": 3.4,
        "ctr": 1.15,
        "cpm": 18.4,
        "cpc": 1.60,
        "baselineCtr": 1.65,
        "baselineCpm": 14.2
      }
    ]
  }'
```

---

## Scaling Ideas for Production

1. **Automated AI Hook Generation**: When an ad hits `rotate_hook_variant`, trigger a Gemini 4 / generative video pipeline to produce 3 new 3-second opening hooks using the winning body creative.
2. **`creative_fingerprint` Grouping**: Aggregate fatigue across ad sets sharing the same `creative_fingerprint` so duplicate Post IDs are scored as one unified asset.
3. **Daily Slack Digest for Media Buyers**: Run `/v1/meta/live-insights` via cron every morning and post the top fatigued ads sorted by `fatigueScore` descending.

---

## References

- [Meta for Developers — Ads Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights)
- [Meta Marketing API — Ad Insights Reference](https://developers.facebook.com/documentation/ads-commerce/graph-api/reference/adgroup/insights.md)
- [Meta for Developers — Marketing API Overview](https://developers.facebook.com/documentation/ads-commerce/marketing-api)
