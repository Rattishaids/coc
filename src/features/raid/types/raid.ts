export type RaidMode = 'Replay Mode' | 'Live Guidance' | 'Practice Raid';

export interface TroopQuantityItem {
  id: string;
  name: string;
  count: number;
  iconUrl: string;
  type: 'troop' | 'spell';
}

export interface RaidPhase {
  id: number;
  name: string;
  timeWindow: string;
  status: 'Completed' | 'Current' | 'Upcoming';
}

export interface LiveAgentUpdateItem {
  id: string;
  agentName: string;
  avatarUrl: string;
  summary: string;
  timestamp: string;
}

export interface GuidanceHistoryItem {
  id: string;
  timestamp: string;
  instruction: string;
  status: 'Executed' | 'Pending' | 'Dismissed';
}

export interface RaidSessionData {
  sessionId: string;
  mode: RaidMode;
  totalDurationSeconds: number;
  elapsedSeconds: number;
  isPlaying: boolean;
  playbackSpeed: string;
  isGuidancePaused: boolean;
  timeRemainingStr: string;
  destructionPct: number;
  starsCount: number;
  troops: TroopQuantityItem[];
  currentGuidance: {
    agentName: string;
    avatarUrl: string;
    actionBadge: string;
    actionText: string;
    strategicReason: string;
    tags: string[];
    successProbability: string;
  };
  phases: RaidPhase[];
  liveUpdates: LiveAgentUpdateItem[];
  history: GuidanceHistoryItem[];
  mapImageUrl: string;
  referenceWidth: number;
  referenceHeight: number;
}
