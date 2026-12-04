/**
 * Provisional TypeScript interfaces for player and Town Hall data.
 * Status: Awaiting backend API contract confirmation.
 */

export interface ResourcePool {
  gold: number;
  goldCapacity: number;
  elixir: number;
  elixirCapacity: number;
  darkElixir: number;
  darkElixirCapacity: number;
  gems: number;
}

export interface PlayerNotification {
  id: string;
  title: string;
  description: string;
  category: 'battle' | 'village' | 'agent' | 'system';
  createdAt: string;
  read: boolean;
}

export interface PlayerProfile {
  id: string;
  playerName: string;
  clanName: string;
  clanTag: string;
  townHallLevel: number;
  trophies: number;
  leagueName: string;
  avatarUrl: string;
  builderCount: number;
  activeBuilders: number;
  resources: ResourcePool;
}
