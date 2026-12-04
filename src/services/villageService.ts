import { MOCK_VILLAGE_PROGRESSION } from '@/mocks/village.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { AnalyzeVillageRequest, VillageProgressionResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export const villageService = {
  async getVillageProgression(): Promise<VillageProgressionResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: MOCK_VILLAGE_PROGRESSION,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<VillageProgressionResponse>({
      method: 'GET',
      url: API_ENDPOINTS.village.progression,
    });
  },

  async requestUpgradePlan(payload: AnalyzeVillageRequest): Promise<VillageProgressionResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: {
          ...MOCK_VILLAGE_PROGRESSION,
          townHallLevel: payload.townHallLevel,
          updatedAt: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<VillageProgressionResponse>({
      method: 'POST',
      url: API_ENDPOINTS.village.analyze,
      data: payload,
    });
  },
};
