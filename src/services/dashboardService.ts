import { MOCK_WAR_ROOM_DASHBOARD } from '@/features/dashboard/data/dashboard.mock';
import type { WarRoomDashboardData } from '@/features/dashboard/types/dashboard';
import { apiRequest, resolveApiBaseUrl } from '@/services/api/apiClient';
import { useAppStore } from '@/store/appStore';
import type { ApiEnvelope } from '@/types/api';

function shouldUseMock(): boolean {
  const { useMockData } = useAppStore.getState();
  return useMockData || resolveApiBaseUrl().length === 0;
}

export type DashboardOverviewResponse = ApiEnvelope<WarRoomDashboardData>;

export const dashboardService = {
  async getWarRoomOverview(): Promise<DashboardOverviewResponse> {
    if (shouldUseMock()) {
      return {
        success: true,
        data: MOCK_WAR_ROOM_DASHBOARD,
        timestamp: new Date().toISOString(),
        isMockData: true,
      };
    }
    return apiRequest<DashboardOverviewResponse>({
      method: 'GET',
      url: '/api/v1/dashboard/overview',
    });
  },
};
