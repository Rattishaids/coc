import assert from 'node:assert/strict';
import test from 'node:test';
import { INITIAL_VILLAGE_DATA } from './../data/village.mock.ts';
import {
  buildResourcePlanningMetrics,
  computeResourceShortfalls,
  computeWarCountdown,
  formatDurationHours,
  validateBuilderAssignment,
} from './villageMetrics.ts';

test('buildResourcePlanningMetrics calculates percentages dynamically from resource values', () => {
  const metrics = buildResourcePlanningMetrics(INITIAL_VILLAGE_DATA.resources);
  assert.equal(metrics.length, 3);
  assert.deepEqual(
    metrics.map((m) => ({ id: m.id, summary: m.formattedSummary, pct: m.percentage })),
    [
      { id: 'gold', summary: '12.5M / 18.0M', pct: 69 },
      { id: 'elixir', summary: '8.42M / 16.0M', pct: 53 },
      { id: 'darkElixir', summary: '178K / 300K', pct: 59 },
    ]
  );

  // Verify zero-capacity safety
  const zeroCap = buildResourcePlanningMetrics({
    ...INITIAL_VILLAGE_DATA.resources,
    goldCapacity: 0,
  });
  assert.equal(zeroCap[0].percentage, 0);
});

test('computeWarCountdown and formatDurationHours compute deterministic schedules', () => {
  assert.equal(formatDurationHours(108), '4d 12h');
  assert.equal(formatDurationHours(62, true), '02d 14h');

  const nowMs = Date.parse('2026-12-04T12:00:00.000Z');
  const startIso = new Date(nowMs + 62 * 60 * 60 * 1000).toISOString();
  const countdown = computeWarCountdown(startIso, nowMs);
  assert.equal(countdown.formatted, '02d 14h');
  assert.equal(countdown.remainingHours, 62);
  assert.equal(countdown.isImminent, false);
});

test('validateBuilderAssignment rejects conflicting duplicate builder assignments', () => {
  const conflict = validateBuilderAssignment(
    INITIAL_VILLAGE_DATA.builders,
    INITIAL_VILLAGE_DATA.upgrades,
    'builder-4',
    'upg-queen'
  );
  assert.equal(conflict.valid, false);
  assert.match(conflict.reason ?? '', /already assigned to Builder 1/);

  const validAssign = validateBuilderAssignment(
    INITIAL_VILLAGE_DATA.builders,
    INITIAL_VILLAGE_DATA.upgrades,
    'builder-4',
    'upg-scattershot'
  );
  assert.equal(validAssign.valid, true);

  const validRelease = validateBuilderAssignment(
    INITIAL_VILLAGE_DATA.builders,
    INITIAL_VILLAGE_DATA.upgrades,
    'builder-1',
    null
  );
  assert.equal(validRelease.valid, true);
});

test('computeResourceShortfalls totals queued upgrades minus available balances', () => {
  const shortfalls = computeResourceShortfalls(
    INITIAL_VILLAGE_DATA.resources,
    INITIAL_VILLAGE_DATA.upgrades
  );
  const gold = shortfalls.find((s) => s.resource === 'gold');
  assert.ok(gold);
  assert.ok(gold.required > 0);
  assert.equal(gold.shortfall, Math.max(0, gold.required - INITIAL_VILLAGE_DATA.resources.gold));
});
