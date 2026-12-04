import { create } from 'zustand';
import { MOCK_PLAYER_NOTIFICATIONS, MOCK_PLAYER_PROFILE } from '@/mocks/player.mock';
import type { PlayerNotification, PlayerProfile } from '@/types/player';

interface PlayerState {
  profile: PlayerProfile;
  notifications: PlayerNotification[];
  isMockProfile: boolean;
  setProfile: (profile: PlayerProfile, isMock?: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetToMockProfile: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  profile: MOCK_PLAYER_PROFILE,
  notifications: MOCK_PLAYER_NOTIFICATIONS,
  isMockProfile: true,
  setProfile: (profile, isMock = false) => set({ profile, isMockProfile: isMock }),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  resetToMockProfile: () =>
    set({
      profile: MOCK_PLAYER_PROFILE,
      notifications: MOCK_PLAYER_NOTIFICATIONS,
      isMockProfile: true,
    }),
}));
