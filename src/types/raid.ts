/**
 * Provisional TypeScript interfaces for Live Raid Mode (Level 2 Human-in-the-Loop Guidance).
 * Note: CLANVYRE never executes automated gameplay or game-control bots.
 * Status: Awaiting backend API contract confirmation.
 */

export interface RaidChecklistStep {
  id: string;
  order: number;
  phaseLabel: string;
  windowSeconds: string;
  instruction: string;
  completed: boolean;
}

export interface LiveRaidSession {
  id: string;
  planId: string;
  planTitle: string;
  status: 'standby' | 'active' | 'completed';
  steps: RaidChecklistStep[];
}

export interface HistoryRecord {
  id: string;
  mode: 'battle' | 'village';
  title: string;
  summary: string;
  criticApproved: boolean;
  humanApproved: boolean;
  createdAt: string;
}

export interface RulesSettingsConfig {
  requireCriticApproval: boolean;
  requireHumanSignOff: boolean;
  preferThreeStarStrategies: boolean;
  protectDarkElixirPriority: boolean;
  apiBaseUrlOverride: string;
}
