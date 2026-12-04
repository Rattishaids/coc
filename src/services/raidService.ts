import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { RaidSessionResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';
import type { LiveRaidSession } from '@/types/raid';

const MOCK_RAID_SESSION: LiveRaidSession = {
  id: 'raid-mock-01',
  planId: 'bp-mock-01',
  planTitle: 'Queen Charge Root Rider Smash',
  status: 'standby',
  steps: [
    {
      id: 'step-1',
      order: 1,
      phaseLabel: 'Funnel Setup',
      windowSeconds: '0:00 - 0:25',
      instruction: 'Deploy Archer Queen and Healers at North corner to clear outer trash.',
      completed: false,
    },
    {
      id: 'step-2',
      order: 2,
      phaseLabel: 'Core Entry',
      windowSeconds: '0:25 - 0:55',
      instruction: 'Release Root Riders and Grand Warden toward Eagle Artillery compartment.',
      completed: false,
    },
  ],
};

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export const raidService = {
  async getSession(sessionId: string): Promise<RaidSessionResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: { ...MOCK_RAID_SESSION, id: sessionId },
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<RaidSessionResponse>({
      method: 'GET',
      url: API_ENDPOINTS.raid.sessionById(sessionId),
    });
  },
};
