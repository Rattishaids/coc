/**
 * Provisional request & response DTOs for CLANVYRE backend services.
 * Status: Awaiting backend API contract confirmation.
 */
import type { AgentStatus } from '@/types/agents';
import type { ApiEnvelope } from '@/types/api';
import type { BattlePlanSummary } from '@/types/battle';
import type { HistoryRecord, LiveRaidSession, RulesSettingsConfig } from '@/types/raid';
import type { VillageProgressionSummary } from '@/types/village';

export interface AnalyzeBattleRequest {
  targetTag?: string;
  targetTownHall: number;
  notes?: string;
}

export type AnalyzeBattleResponse = ApiEnvelope<BattlePlanSummary>;
export type BattlePlansResponse = ApiEnvelope<BattlePlanSummary[]>;

export interface AnalyzeVillageRequest {
  townHallLevel: number;
  builderCount: number;
  focusArea: 'balanced' | 'offense' | 'defense' | 'heroes';
}

export type VillageProgressionResponse = ApiEnvelope<VillageProgressionSummary>;
export type AgentStatusesResponse = ApiEnvelope<AgentStatus[]>;
export type RaidSessionResponse = ApiEnvelope<LiveRaidSession>;
export type HistoryListResponse = ApiEnvelope<HistoryRecord[]>;
export type RulesSettingsResponse = ApiEnvelope<RulesSettingsConfig>;
