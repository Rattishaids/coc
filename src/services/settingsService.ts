import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { RulesSettingsResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';
import type { RulesSettingsConfig } from '@/types/raid';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export const settingsService = {
  async getRulesSettings(): Promise<RulesSettingsResponse> {
    const { preferences } = useAppStore.getState();
    if (shouldUseMock()) {
      return {
        success: true,
        data: {
          ...preferences,
          apiBaseUrlOverride: resolveApiBaseUrl(),
        },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<RulesSettingsResponse>({
      method: 'GET',
      url: API_ENDPOINTS.settings.rules,
    });
  },

  async updateRulesSettings(config: RulesSettingsConfig): Promise<RulesSettingsResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: config,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<RulesSettingsResponse>({
      method: 'PUT',
      url: API_ENDPOINTS.settings.rules,
      data: config,
    });
  },
};
