import type { BattlePlanSummary } from '@/types/battle';

/**
 * Isolated development mock data for Battle Intelligence.
 * Placeholder data awaiting dedicated Battle Intelligence page implementation.
 */
export const MOCK_BATTLE_PLANS: BattlePlanSummary[] = [
  {
    id: 'bp-mock-01',
    targetName: 'Iron Bastion #14',
    targetTownHall: 15,
    strategyTitle: 'Queen Charge Root Rider Smash',
    estimatedStars: 3,
    estimatedDestructionPct: 96,
    criticApproved: true,
    entrySide: 'North-West Eagle Compartment',
    armyComposition: [
      { unitName: 'Root Rider', count: 8, role: 'core' },
      { unitName: 'Healer', count: 5, role: 'support' },
      { unitName: 'Valkyrie', count: 6, role: 'funnel' },
      { unitName: 'Apprentice Warden', count: 2, role: 'support' },
    ],
    keyThreats: [
      { id: 'def-1', name: 'Monolith', level: 2, threat: 'critical', xPercent: 48, yPercent: 44 },
      { id: 'def-2', name: 'Scattershot', level: 4, threat: 'high', xPercent: 62, yPercent: 58 },
      { id: 'def-3', name: 'Eagle Artillery', level: 6, threat: 'high', xPercent: 32, yPercent: 35 },
    ],
    updatedAt: '2026-12-04T10:12:00.000Z',
  },
];
