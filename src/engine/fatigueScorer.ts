export type FatigueStatus = 'healthy' | 'monitor' | 'rotate_hook_variant' | 'retire_and_replace';

export interface AdCreativeInsight {
  adId: string;
  adName: string;
  creativeFingerprint?: string;
  spend: number;
  frequency: number;
  ctr: number;
  cpm: number;
  cpc: number;
  baselineCtr: number;
  baselineCpm: number;
}

export interface FatigueAssessment {
  adId: string;
  adName: string;
  creativeFingerprint?: string;
  fatigueScore: number;
  status: FatigueStatus;
  signals: {
    frequency: number;
    ctrDecayPct: number;
    cpmInflationPct: number;
  };
  recommendation: string;
}

/**
 * Computes a 0-100 Creative Fatigue Score using three leading indicators
 * from Meta Ads Insights API: Frequency saturation, CTR decay, and CPM inflation.
 */
export function assessCreativeFatigue(ad: AdCreativeInsight): FatigueAssessment {
  const ctrDecayPct =
    ad.baselineCtr > 0
      ? Number((((ad.baselineCtr - ad.ctr) / ad.baselineCtr) * 100).toFixed(1))
      : 0;

  const cpmInflationPct =
    ad.baselineCpm > 0
      ? Number((((ad.cpm - ad.baselineCpm) / ad.baselineCpm) * 100).toFixed(1))
      : 0;

  let score = 0;

  // 1. Frequency saturation weight (up to 40 pts)
  if (ad.frequency >= 4.0) score += 40;
  else if (ad.frequency >= 3.0) score += 28;
  else if (ad.frequency >= 2.4) score += 16;

  // 2. CTR decay vs. 7d baseline weight (up to 40 pts)
  if (ctrDecayPct >= 35) score += 40;
  else if (ctrDecayPct >= 20) score += 26;
  else if (ctrDecayPct >= 10) score += 12;

  // 3. CPM inflation weight (up to 20 pts)
  if (cpmInflationPct >= 30) score += 20;
  else if (cpmInflationPct >= 15) score += 12;
  else if (cpmInflationPct >= 8) score += 6;

  const fatigueScore = Math.min(100, score);

  let status: FatigueStatus = 'healthy';
  let recommendation = 'Creative engagement is stable; keep scaling.';

  if (fatigueScore >= 70) {
    status = 'retire_and_replace';
    recommendation =
      'Severe creative fatigue detected. Pause or cap this ad and launch fresh net-new concepts.';
  } else if (fatigueScore >= 45) {
    status = 'rotate_hook_variant';
    recommendation =
      'Early CTR decay + rising frequency. Swap the first 3-second hook or headline while keeping core body.';
  } else if (fatigueScore >= 25) {
    status = 'monitor';
    recommendation = 'Mild frequency creep; queue backup creative variants in the ad set.';
  }

  return {
    adId: ad.adId,
    adName: ad.adName,
    creativeFingerprint: ad.creativeFingerprint,
    fatigueScore,
    status,
    signals: {
      frequency: ad.frequency,
      ctrDecayPct,
      cpmInflationPct,
    },
    recommendation,
  };
}
