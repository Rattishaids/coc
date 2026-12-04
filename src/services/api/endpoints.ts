/**
 * Provisional backend endpoint paths for CLANVYRE.
 * Status: Awaiting backend API contract confirmation.
 */
export const API_ENDPOINTS = {
  player: {
    profile: '/api/v1/player/profile',
    notifications: '/api/v1/player/notifications',
  },
  battle: {
    analyze: '/api/v1/battle/analyze',
    plans: '/api/v1/battle/plans',
    planById: (id: string) => `/api/v1/battle/plans/${id}`,
    decision: (id: string) => `/api/v1/battle/recommendations/${id}/decision`,
  },
  village: {
    progression: '/api/v1/village/progression',
    analyze: '/api/v1/village/analyze',
    intelligence: '/api/v1/village/intelligence',
    builderAssign: '/api/v1/village/builders/assign',
    recommendationReview: (id: string) => `/api/v1/village/recommendations/${id}/review`,
  },
  agents: {
    statuses: '/api/v1/agents/statuses',
    collaboration: '/api/v1/agents/collaboration',
    humanDecision: (runId: string) => `/api/v1/agents/collaboration/${runId}/decision`,
    eventsStream: '/api/v1/agents/events',
  },
  raid: {
    sessionById: (id: string) => `/api/v1/raid/sessions/${id}`,
    approve: '/api/v1/raid/approve',
  },
  history: {
    list: '/api/v1/history',
    save: '/api/v1/history',
  },
  settings: {
    rules: '/api/v1/settings/rules',
  },
} as const;
