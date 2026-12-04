/**
 * Provisional TypeScript interfaces for Battle Intelligence.
 * Status: Awaiting backend API contract confirmation.
 */

export type ThreatLevel = 'low' | 'moderate' | 'high' | 'critical';

export interface EnemyDefenseNode {
  id: string;
  name: string;
  level: number;
  threat: ThreatLevel;
  xPercent: number;
  yPercent: number;
}

export interface TroopRecommendation {
  unitName: string;
  count: number;
  role: 'funnel' | 'core' | 'cleanup' | 'support';
}

export interface BattlePlanSummary {
  id: string;
  targetName: string;
  targetTownHall: number;
  strategyTitle: string;
  estimatedStars: 1 | 2 | 3;
  estimatedDestructionPct: number;
  criticApproved: boolean;
  entrySide: string;
  armyComposition: TroopRecommendation[];
  keyThreats: EnemyDefenseNode[];
  updatedAt: string;
}
