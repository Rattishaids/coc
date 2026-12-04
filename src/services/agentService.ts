import { INITIAL_AGENT_COLLABORATION_DATA } from '@/features/agents/data/agents.mock';
import type {
  AgentCollaborationData,
  HumanApprovalAction,
} from '@/features/agents/types/agents';
import { applyHumanDecisionTransition } from '@/features/agents/utils/agentWorkflow';
import { MOCK_AGENT_STATUSES } from '@/mocks/agents.mock';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { AgentStatusesResponse } from '@/services/api/apiTypes';
import type { ApiEnvelope } from '@/types/api';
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

  async getCollaborationWorkspace(): Promise<ApiEnvelope<AgentCollaborationData>> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: structuredClone(INITIAL_AGENT_COLLABORATION_DATA),
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<ApiEnvelope<AgentCollaborationData>>({
      method: 'GET',
      url: API_ENDPOINTS.agents.collaboration,
    });
  },

  async submitHumanDecision(
    current: AgentCollaborationData,
    payload: {
      runId: string;
      action: HumanApprovalAction;
      note?: string;
    }
  ): Promise<ApiEnvelope<AgentCollaborationData>> {
    if (shouldUseMock()) {
      const updated = applyHumanDecisionTransition(
        current,
        payload.action,
        payload.note
      );
      return {
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<ApiEnvelope<AgentCollaborationData>>({
      method: 'POST',
      url: API_ENDPOINTS.agents.humanDecision(payload.runId),
      data: {
        action: payload.action,
        note: payload.note,
      },
    });
  },
};
