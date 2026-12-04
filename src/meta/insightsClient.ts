/**
 * Optional live fetcher for Meta Marketing API Ads Insights (level=ad).
 */
export interface MetaInsightsRow {
  ad_id: string;
  ad_name: string;
  creative_fingerprint?: string;
  spend?: string;
  frequency?: string;
  ctr?: string;
  cpm?: string;
  cpc?: string;
}

export async function fetchMetaAdInsights(
  adAccountId: string,
  accessToken: string,
  graphVersion = 'v27.0',
  datePreset = 'last_3d'
): Promise<MetaInsightsRow[]> {
  const fields = [
    'ad_id',
    'ad_name',
    'creative_fingerprint',
    'spend',
    'frequency',
    'ctr',
    'cpm',
    'cpc',
  ].join(',');

  const url =
    `https://graph.facebook.com/${graphVersion}/${adAccountId}/insights` +
    `?level=ad&date_preset=${encodeURIComponent(datePreset)}&fields=${encodeURIComponent(fields)}` +
    `&access_token=${encodeURIComponent(accessToken)}`;

  const res = await fetch(url);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Meta Insights API error (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { data?: MetaInsightsRow[] };
  return json.data ?? [];
}
