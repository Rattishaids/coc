import { buildMockBattleAnalysis } from '@/features/battle/data/battle.mock';
import type {
  BattleAnalysisRequestPayload,
  BattleAnalysisResult,
  BattleRecommendationDecisionPayload,
} from '@/features/battle/types/battle';
import { MOCK_BATTLE_PLANS } from '@/mocks/battle.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import type {
  AnalyzeBattleRequest,
  AnalyzeBattleResponse,
  BattlePlansResponse,
} from '@/services/api/apiTypes';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { useAppStore } from '@/store/appStore';
import type { ApiEnvelope } from '@/types/api';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export type BattleIntelligenceAnalysisResponse = ApiEnvelope<BattleAnalysisResult>;

export interface BattleDecisionResponseData {
  analysisId: string;
  approvalStatus: 'approved' | 'rejected' | 'revision_requested';
  updatedAt: string;
}

export const battleService = {
  async listBattlePlans(): Promise<BattlePlansResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: MOCK_BATTLE_PLANS,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<BattlePlansResponse>({
      method: 'GET',
      url: API_ENDPOINTS.battle.plans,
    });
  },

  async requestBattleAnalysis(payload: AnalyzeBattleRequest): Promise<AnalyzeBattleResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: {
          ...MOCK_BATTLE_PLANS[0],
          targetTownHall: payload.targetTownHall,
          updatedAt: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<AnalyzeBattleResponse>({
      method: 'POST',
      url: API_ENDPOINTS.battle.analyze,
      data: payload,
    });
  },

  async analyzeBattleIntelligence(
    payload: BattleAnalysisRequestPayload
  ): Promise<BattleIntelligenceAnalysisResponse> {
    if (payload.simulateError) {
      throw new Error('Simulated analysis service timeout. Please retry or adjust configuration.');
    }

    if (shouldUseMock()) {
      await new Promise((resolve) => setTimeout(resolve, 420));
      return {
        success: true,
        data: buildMockBattleAnalysis(payload),
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }

    return apiRequest<BattleIntelligenceAnalysisResponse>({
      method: 'POST',
      url: API_ENDPOINTS.battle.analyze,
      data: payload,
    });
  },

  async submitRecommendationDecision(
    payload: BattleRecommendationDecisionPayload
  ): Promise<ApiEnvelope<BattleDecisionResponseData>> {
    const statusMap = {
      approve: 'approved',
      reject: 'rejected',
      revise: 'revision_requested',
    } as const;

    if (shouldUseMock()) {
      return {
        success: true,
        data: {
          analysisId: payload.analysisId,
          approvalStatus: statusMap[payload.decision],
          updatedAt: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }

    return apiRequest<ApiEnvelope<BattleDecisionResponseData>>({
      method: 'POST',
      url: API_ENDPOINTS.battle.decision(payload.analysisId),
      data: payload,
    });
  },
};
