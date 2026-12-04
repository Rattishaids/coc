import type { VillageProgressionSummary } from '@/types/village';

/**
 * Isolated development mock data for Village Progression.
 * Placeholder data awaiting dedicated Village Intelligence page implementation.
 */
export const MOCK_VILLAGE_PROGRESSION: VillageProgressionSummary = {
  townHallLevel: 15,
  overallCompletionPct: 74,
  offenseCompletionPct: 86,
  defenseCompletionPct: 68,
  resourceCompletionPct: 92,
  heroCompletionPct: 71,
  nextPriorities: [
    {
      id: 'upg-01',
      structureName: 'Spell Tower',
      currentLevel: 2,
      targetLevel: 3,
      category: 'defense',
      priority: 'critical',
      costAmount: 18_500_000,
      costResource: 'gold',
      durationHours: 240,
      rationale: 'Unlocks Invisibility spell defense around Town Hall core.',
    },
    {
      id: 'upg-02',
      structureName: 'Archer Queen',
      currentLevel: 87,
      targetLevel: 88,
      category: 'hero',
      priority: 'high',
      costAmount: 315_000,
      costResource: 'darkElixir',
      durationHours: 168,
      rationale: 'Maintains Queen Charge survivability against TH15 monolith cores.',
    },
    {
      id: 'upg-03',
      structureName: 'Army Camp',
      currentLevel: 11,
      targetLevel: 12,
      category: 'offense',
      priority: 'high',
      costAmount: 17_000_000,
      costResource: 'elixir',
      durationHours: 216,
      rationale: 'Maximizes troop housing capacity for Clan War attacks.',
    },
  ],
  updatedAt: '2026-12-04T09:30:00.000Z',
};
