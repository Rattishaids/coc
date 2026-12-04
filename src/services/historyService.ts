import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { HistoryListResponse } from '@/services/api/apiTypes';
import { useAppStore } from '@/store/appStore';
import type { HistoryRecord } from '@/types/raid';

const MOCK_HISTORY_RECORDS: HistoryRecord[] = [
  {
    id: 'hist-01',
    mode: 'battle',
    title: 'Iron Bastion #14 — 3-Star Blueprint',
    summary: 'Approved Queen Charge Root Rider plan verified by Critic Agent.',
    criticApproved: true,
    humanApproved: true,
    createdAt: '2026-12-03T18:30:00.000Z',
  },
  {
    id: 'hist-02',
    mode: 'village',
    title: 'TH15 Priority Queue — Week 12',
    summary: 'Spell Tower and Archer Queen priority schedule approved.',
    criticApproved: true,
    humanApproved: true,
    createdAt: '2026-12-02T14:15:00.000Z',
  },
];

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export const historyService = {
  async listHistory(): Promise<HistoryListResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: MOCK_HISTORY_RECORDS,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<HistoryListResponse>({
      method: 'GET',
      url: API_ENDPOINTS.history.list,
    });
  },
};
