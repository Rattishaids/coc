import type { GameSettingsData } from '@/features/settings/types/settings';

export const INITIAL_SETTINGS_DATA: GameSettingsData = {
  preferredStrategyId: 'strat-queen-charge',
  strategies: [
    { id: 'strat-queen-charge', name: 'Queen Charge + Hybrid', imageUrl: '/images/characters/archer-queen.png' },
    { id: 'strat-hybrid', name: 'Hybrid', imageUrl: '/images/characters/barbarian.png' },
    { id: 'strat-edrag', name: 'Electro Dragon', imageUrl: '/images/troops/dragon.png' },
    { id: 'strat-lalo', name: 'Lalo', imageUrl: '/images/troops/archer.png' },
    { id: 'strat-others', name: 'Others', imageUrl: '/images/troops/wizard.png' },
  ],
  warProtection: {
    protectionEnabled: true,
    protectExamWeek: true,
    protectProjects: true,
    minimumHeroes: 4,
    protectionPeriod: 'Custom Range',
    startDate: '2026-12-15',
    endDate: '2026-12-30',
  },
  upgradePriorities: [
    { id: 'up-1', order: 1, label: 'Town Hall' },
    { id: 'up-2', order: 2, label: 'Hero Upgrades' },
    { id: 'up-3', order: 3, label: 'Key Defenses (Inferno, X-Bow)' },
    { id: 'up-4', order: 4, label: 'Resource Buildings' },
    { id: 'up-5', order: 5, label: 'Army Camps & Barracks' },
  ],
  resourceReserves: {
    goldReserve: 500_000,
    elixirReserve: 500_000,
    darkElixirReserve: 50_000,
  },
  spendingLimits: {
    maxGoldSpend: 2_000_000,
    maxElixirSpend: 2_000_000,
    maxDarkElixirSpend: 200_000,
  },
  humanApproval: {
    policy: 'high-risk',
    approvalThreshold: 80,
  },
  agents: [
    { id: 'ag-1', name: 'Scout Agent', avatarUrl: '/images/troops/wizard.png', enabled: true },
    { id: 'ag-2', name: 'Battle Tactician', avatarUrl: '/images/characters/archer-queen.png', enabled: true },
    { id: 'ag-3', name: 'Economy Agent', avatarUrl: '/images/characters/barbarian.png', enabled: true },
    { id: 'ag-4', name: 'War Schedule', avatarUrl: '/images/village/calendar-icon.png', enabled: true },
    { id: 'ag-5', name: 'Critic Agent', avatarUrl: '/images/troops/minion.png', enabled: true },
    { id: 'ag-6', name: 'Chief Reviewer', avatarUrl: '/images/icons/clanvyre-emblem.png', enabled: true },
  ],
};
