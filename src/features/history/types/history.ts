export type HistoryTabId = 'Attack History' | 'Strategy Memory' | 'Agent Memory' | 'Insights';

export interface AttackRecord {
  id: string;
  opponentName: string;
  townHallLevel: number;
  stars: number;
  destructionPct: number;
  timestampLabel: string;
  thumbnailUrl: string;
  resources: {
    trophies: number;
    gold: number;
    elixir: number;
    darkElixir: number;
  };
  strategyUsed: {
    name: string;
    successLevel: string;
    executionTime: string;
    armyCost: number;
    spells: string[];
  };
  agentFindings: Array<{
    id: string;
    agentName: string;
    avatarUrl: string;
    summary: string;
    verified: boolean;
  }>;
  takeaways: string[];
}

export interface StrategyDistributionItem {
  name: string;
  percentage: number;
  color: string;
  attacksCount: number;
}

export interface HistoryStats {
  totalAttacks: number;
  threeStarWins: number;
  threeStarPct: number;
  twoStarWins: number;
  twoStarPct: number;
  oneStarWins: number;
  oneStarPct: number;
  successRatePct: number;
  successRateDelta: string;
  lastAttackLabel: string;
}
