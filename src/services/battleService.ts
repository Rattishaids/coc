import { MOCK_BATTLE_PLANS } from '@/mocks/battle.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { AnalyzeBattleRequest, AnalyzeBattleResponse, BattlePlansResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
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
};
