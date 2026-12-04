import { useQuery } from '@tanstack/react-query';
import { agentService } from '@/services/agentService';
import { battleService } from '@/services/battleService';
import { dashboardService } from '@/services/dashboardService';
import { historyService } from '@/services/historyService';
import { settingsService } from '@/services/settingsService';
import { villageService } from '@/services/villageService';
import { useAppStore } from '@/store/appStore';

export const FOUNDATION_QUERY_KEYS = {
  warRoomDashboard: (mock: boolean) => ['dashboard', 'overview', { mock }] as const,
  battlePlans: (mock: boolean) => ['battle', 'plans', { mock }] as const,
  villageProgression: (mock: boolean) => ['village', 'progression', { mock }] as const,
  agentStatuses: (mock: boolean) => ['agents', 'statuses', { mock }] as const,
  historyList: (mock: boolean) => ['history', 'list', { mock }] as const,
  rulesSettings: (mock: boolean) => ['settings', 'rules', { mock }] as const,
};

export function useWarRoomDashboardQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.warRoomDashboard(useMockData),
    queryFn: () => dashboardService.getWarRoomOverview(),
  });
}

export function useAgentStatusesQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.agentStatuses(useMockData),
    queryFn: () => agentService.getAgentStatuses(),
  });
}

export function useBattlePlansQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.battlePlans(useMockData),
    queryFn: () => battleService.listBattlePlans(),
  });
}

export function useVillageProgressionQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.villageProgression(useMockData),
    queryFn: () => villageService.getVillageProgression(),
  });
}

export function useHistoryListQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.historyList(useMockData),
    queryFn: () => historyService.listHistory(),
  });
}

export function useRulesSettingsQuery() {
  const useMockData = useAppStore((s) => s.useMockData);
  return useQuery({
    queryKey: FOUNDATION_QUERY_KEYS.rulesSettings(useMockData),
    queryFn: () => settingsService.getRulesSettings(),
  });
}
