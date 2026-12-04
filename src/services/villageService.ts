import { INITIAL_VILLAGE_DATA } from '@/features/village/data/village.mock';
import type {
  BuilderAssignmentPayload,
  VillageIntelligenceData,
} from '@/features/village/types/village';
import { MOCK_VILLAGE_PROGRESSION } from '@/mocks/village.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { AnalyzeVillageRequest, VillageProgressionResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';
import type { ApiEnvelope } from '@/types/api';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export type VillageIntelligenceResponse = ApiEnvelope<VillageIntelligenceData>;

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

  async getVillageIntelligence(options?: {
    simulateError?: boolean;
    simulateEmpty?: boolean;
  }): Promise<VillageIntelligenceResponse> {
    if (options?.simulateError) {
      throw new Error('Unable to sync village intelligence service (simulated request error).');
    }

    if (shouldUseMock()) {
      if (options?.simulateEmpty) {
        return {
          success: true,
          data: {
            ...INITIAL_VILLAGE_DATA,
            upgrades: [],
            recommendations: [],
            buildingMarkers: [],
          },
          timestamp: new Date().toISOString(),
          isMockData: true,
        };
      }

      return {
        success: true,
        data: {
          ...INITIAL_VILLAGE_DATA,
          updatedAt: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }

    return apiRequest<VillageIntelligenceResponse>({
      method: 'GET',
      url: API_ENDPOINTS.village.intelligence,
    });
  },

  async assignBuilderPlan(
    payload: BuilderAssignmentPayload
  ): Promise<{ success: boolean; isMockData: boolean; updatedAt: string }> {
    if (shouldUseMock()) {
      return {
        success: true,
        isMockData: true,
        updatedAt: new Date().toISOString(),
      };
    }
    return apiRequest({
      method: 'POST',
      url: API_ENDPOINTS.village.builderAssign,
      data: payload,
    });
  },

  async reviewRecommendation(
    recommendationId: string,
    reviewStatus: 'accepted' | 'dismissed'
  ): Promise<{ success: boolean; isMockData: boolean }> {
    if (shouldUseMock()) {
      return {
        success: true,
        isMockData: true,
      };
    }
    return apiRequest({
      method: 'POST',
      url: API_ENDPOINTS.village.recommendationReview(recommendationId),
      data: { reviewStatus },
    });
  },
};
