import type { AgentStatus } from '@/types/agents';

/**
 * Isolated development mock data for Autonomous AI Agents.
 * Never present as live AI execution telemetry.
 */
export const MOCK_AGENT_STATUSES: AgentStatus[] = [
  {
    id: 'agent-scout',
    name: 'Base Scout',
    role: 'scout',
    specialty: 'Defense mapping & trap zone inference',
    state: 'ready',
    currentTask: 'Awaiting target layout or village snapshot',
    confidencePct: 94,
    lastUpdated: '2026-12-04T10:00:00.000Z',
  },
  {
    id: 'agent-strategist',
    name: 'War Strategist',
    role: 'strategist',
    specialty: 'Army composition & entry path planning',
    state: 'idle',
    currentTask: 'Standing by for Battle Mode briefing',
    confidencePct: 91,
    lastUpdated: '2026-12-04T10:02:00.000Z',
  },
  {
    id: 'agent-architect',
    name: 'Village Architect',
    role: 'architect',
    specialty: 'Upgrade sequencing & builder efficiency',
    state: 'idle',
    currentTask: 'Standing by for Village Mode review',
    confidencePct: 89,
    lastUpdated: '2026-12-04T09:50:00.000Z',
  },
  {
    id: 'agent-critic',
    name: 'Tactical Critic',
    role: 'critic',
    specialty: 'Constraint verification & risk auditing',
    state: 'ready',
    currentTask: 'Ready to verify generated plans before human sign-off',
    confidencePct: 97,
    lastUpdated: '2026-12-04T10:05:00.000Z',
  },
];
