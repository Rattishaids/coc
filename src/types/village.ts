/**
 * Provisional TypeScript interfaces for Village Intelligence.
 * Status: Awaiting backend API contract confirmation.
 */

export type UpgradeCategory = 'offense' | 'defense' | 'resource' | 'hero' | 'wall';
export type UpgradePriority = 'critical' | 'high' | 'medium' | 'low';

export interface UpgradeRecommendation {
  id: string;
  structureName: string;
  currentLevel: number;
  targetLevel: number;
  category: UpgradeCategory;
  priority: UpgradePriority;
  costAmount: number;
  costResource: 'gold' | 'elixir' | 'darkElixir';
  durationHours: number;
  rationale: string;
}

export interface VillageProgressionSummary {
  townHallLevel: number;
  overallCompletionPct: number;
  offenseCompletionPct: number;
  defenseCompletionPct: number;
  resourceCompletionPct: number;
  heroCompletionPct: number;
  nextPriorities: UpgradeRecommendation[];
  updatedAt: string;
}
