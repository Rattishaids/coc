export type SettingsTabId = 'Attack Strategy' | 'Upgrade Priorities' | 'War Rules' | 'AI Settings';

export interface StrategyCardItem {
  id: string;
  name: string;
  imageUrl: string;
}

export interface UpgradePriorityItem {
  id: string;
  order: number;
  label: string;
}

export interface AgentPermissionItem {
  id: string;
  name: string;
  avatarUrl: string;
  enabled: boolean;
}

export interface WarSettingsConfig {
  protectionEnabled: boolean;
  protectExamWeek: boolean;
  protectProjects: boolean;
  minimumHeroes: number;
  protectionPeriod: string;
  startDate: string;
  endDate: string;
}

export interface ResourceReserveConfig {
  goldReserve: number;
  elixirReserve: number;
  darkElixirReserve: number;
}

export interface AiSpendingLimitsConfig {
  maxGoldSpend: number;
  maxElixirSpend: number;
  maxDarkElixirSpend: number;
}

export interface HumanApprovalConfig {
  policy: 'always' | 'high-risk' | 'never';
  approvalThreshold: number;
}

export interface GameSettingsData {
  preferredStrategyId: string;
  strategies: StrategyCardItem[];
  warProtection: WarSettingsConfig;
  upgradePriorities: UpgradePriorityItem[];
  resourceReserves: ResourceReserveConfig;
  spendingLimits: AiSpendingLimitsConfig;
  humanApproval: HumanApprovalConfig;
  agents: AgentPermissionItem[];
}
