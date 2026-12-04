import type { WarRoomDashboardData } from '@/features/dashboard/types/dashboard';

/**
 * Isolated development mock data for Page 01: War Room Dashboard.
 * Never present as live Clash of Clans server telemetry.
 */
export const MOCK_WAR_ROOM_DASHBOARD: WarRoomDashboardData = {
  isMockData: true,
  village: {
    townHallLevel: 14,
    upgradeProgressPct: 68,
    townHallIconUrl: '/images/buildings/town-hall.png',
  },
  resources: [
    {
      id: 'gold',
      label: 'Gold',
      amount: 12_500_000,
      iconUrl: '/images/resources/gold.png',
    },
    {
      id: 'elixir',
      label: 'Elixir',
      amount: 8_420_000,
      iconUrl: '/images/resources/elixir.png',
    },
    {
      id: 'darkElixir',
      label: 'Dark Elixir',
      amount: 178_000,
      iconUrl: '/images/resources/dark-elixir.png',
    },
    {
      id: 'gems',
      label: 'Gems',
      amount: 3_245,
      iconUrl: '/images/resources/gems.png',
    },
  ],
  builderLab: {
    activeBuilders: 3,
    totalBuilders: 5,
    builderIconUrl: '/images/resources/builder.png',
    labStatus: 'Researching',
    labLevelLabel: 'Lv.7 (2d 23h)',
    labProgressPct: 64,
    labIconUrl: '/images/resources/laboratory.png',
  },
  agentsStatusSummary: 'All Systems Operational',
  agents: [
    {
      id: 'scout',
      name: 'Scout',
      status: 'Active',
      iconUrl: '/images/icons/agent-icons/scout.png',
      targetRoute: '/agents',
    },
    {
      id: 'tactician',
      name: 'Tactician',
      status: 'Active',
      iconUrl: '/images/icons/agent-icons/tactician.png',
      targetRoute: '/agents',
    },
    {
      id: 'economy',
      name: 'Economy',
      status: 'Idle',
      iconUrl: '/images/icons/agent-icons/economy.png',
      targetRoute: '/agents',
    },
    {
      id: 'war-schedule',
      name: 'War Schedule',
      status: 'Active',
      iconUrl: '/images/icons/agent-icons/war-schedule.png',
      targetRoute: '/agents',
    },
    {
      id: 'critic',
      name: 'Critic',
      status: 'Reviewing',
      iconUrl: '/images/icons/agent-icons/critic.png',
      targetRoute: '/agents',
    },
    {
      id: 'reviewer',
      name: 'Reviewer',
      status: 'Ready',
      iconUrl: '/images/icons/agent-icons/reviewer.png',
      targetRoute: '/agents',
    },
  ],
  upcomingWar: {
    title: 'Upcoming War',
    subtitle: 'Clan War League • Round 3',
    days: '02',
    hours: '14',
    mins: '36',
    bannerUrl: '/images/icons/war-banner.png',
    isMockSchedule: true,
  },
  recommendations: [
    {
      id: 'rec-battle-th14',
      title: 'TH14 War Attack Plan',
      status: 'Approved',
      iconKind: 'swords',
      targetRoute: '/battle',
    },
    {
      id: 'rec-village-schedule',
      title: 'Upgrade Schedule (Next 7 Days)',
      status: 'Review',
      iconKind: 'village',
      targetRoute: '/village',
    },
  ],
};
