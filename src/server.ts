import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { assessCreativeFatigue, type AdCreativeInsight } from './engine/fatigueScorer.js';
import { fetchMetaAdInsights } from './meta/insightsClient.js';

const app = new Hono();

app.get('/health', (c) =>
  c.json({
    status: 'ok',
    service: 'ad-creative-fatigue-detector',
    graphVersion: process.env.META_GRAPH_VERSION ?? 'v27.0',
  })
);

app.post('/v1/fatigue/scan', async (c) => {
  const body = (await c.req.json()) as { ads: AdCreativeInsight[] };
  if (!Array.isArray(body?.ads) || body.ads.length === 0) {
    return c.json({ error: 'Provide a non-empty ads array.' }, 400);
  }

  const assessments = body.ads
    .map(assessCreativeFatigue)
    .sort((a, b) => b.fatigueScore - a.fatigueScore);

  const summary = {
    totalScanned: assessments.length,
    retireCount: assessments.filter((a) => a.status === 'retire_and_replace').length,
    rotateHookCount: assessments.filter((a) => a.status === 'rotate_hook_variant').length,
  };

  return c.json({ summary, assessments });
});

app.get('/v1/meta/live-insights', async (c) => {
  const accountId = process.env.META_AD_ACCOUNT_ID;
  const token = process.env.META_ACCESS_TOKEN;
  if (!accountId || !token) {
    return c.json(
      {
        mode: 'dry_run',
        note: 'Set META_AD_ACCOUNT_ID and META_ACCESS_TOKEN to pull live Meta Insights rows.',
      },
      200
    );
  }

  const rows = await fetchMetaAdInsights(
    accountId,
    token,
    process.env.META_GRAPH_VERSION ?? 'v27.0'
  );
  return c.json({ count: rows.length, rows });
});

const port = Number(process.env.PORT ?? 8791);
serve({ fetch: app.fetch, port }, () => {
  console.log(`[ad-creative-fatigue-detector] listening on http://localhost:${port}`);
});
