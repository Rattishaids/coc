import { MOCK_AGENT_STATUSES } from '@/mocks/agents.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { AgentStatusesResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export const agentService = {
  async getAgentStatuses(): Promise<AgentStatusesResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: MOCK_AGENT_STATUSES,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<AgentStatusesResponse>({
      method: 'GET',
      url: API_ENDPOINTS.agents.statuses,
    });
  },
};
