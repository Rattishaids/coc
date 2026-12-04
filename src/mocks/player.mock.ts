import type { PlayerNotification, PlayerProfile } from '@/types/player';

/**
 * Isolated development mock data for Player Profile, Town Hall, and Resources.
 * Never present as live game telemetry.
 */
export const MOCK_PLAYER_PROFILE: PlayerProfile = {
  id: 'cmd-mock-01',
  playerName: 'Sanjay24',
  clanName: 'Violet Citadel',
  clanTag: '#9Q8V2CLN',
  townHallLevel: 14,
  trophies: 4920,
  leagueName: 'Titan League I',
  avatarUrl: '/images/characters/player-avatar.webp',
  builderCount: 5,
  activeBuilders: 3,
  resources: {
    gold: 12_500_000,
    goldCapacity: 20_000_000,
    elixir: 8_420_000,
    elixirCapacity: 20_000_000,
    darkElixir: 178_000,
    darkElixirCapacity: 300_000,
    gems: 3_245,
  },
};

export const MOCK_PLAYER_NOTIFICATIONS: PlayerNotification[] = [
  {
    id: 'notif-01',
    title: 'TH14 War Attack Plan Approved',
    description: 'Critic Agent verified entry path and spell timing for Clan War League Round 3.',
    category: 'agent',
    createdAt: '2026-12-04T10:45:00.000Z',
    read: false,
  },
  {
    id: 'notif-02',
    title: 'Laboratory Research Lv.7 Active',
    description: 'Upgrade completes in 2d 23h; Economy agent queued next elixir priority.',
    category: 'village',
    createdAt: '2026-12-04T09:10:00.000Z',
    read: true,
  },
];
