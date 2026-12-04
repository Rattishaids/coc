import type { AppRoutePath } from '@/utils/workflow';

export type DashboardAgentState = 'Active' | 'Idle' | 'Reviewing' | 'Ready';

export interface DashboardAgentItem {
  id: string;
  name: string;
  status: DashboardAgentState;
  iconUrl: string;
  targetRoute: AppRoutePath;
}

export interface DashboardResourceItem {
  id: 'gold' | 'elixir' | 'darkElixir' | 'gems';
  label: string;
  amount: number;
  iconUrl: string;
}

export interface DashboardVillageSummary {
  townHallLevel: number;
  upgradeProgressPct: number;
  townHallIconUrl: string;
}

export interface DashboardBuilderLabSummary {
  activeBuilders: number;
  totalBuilders: number;
  builderIconUrl: string;
  labStatus: string;
  labLevelLabel: string;
  labProgressPct: number;
  labIconUrl: string;
}

export interface UpcomingWarSummary {
  title: string;
  subtitle: string;
  days: string;
  hours: string;
  mins: string;
  bannerUrl: string;
  isMockSchedule: boolean;
}

export interface RecommendationItem {
  id: string;
  title: string;
  status: 'Approved' | 'Review';
  iconKind: 'swords' | 'village';
  targetRoute: AppRoutePath;
}

export interface WarRoomDashboardData {
  village: DashboardVillageSummary;
  resources: DashboardResourceItem[];
  builderLab: DashboardBuilderLabSummary;
  agentsStatusSummary: string;
  agents: DashboardAgentItem[];
  upcomingWar: UpcomingWarSummary;
  recommendations: RecommendationItem[];
  isMockData: boolean;
}
