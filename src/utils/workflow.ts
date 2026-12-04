export type AppRoutePath =
  | '/dashboard'
  | '/battle'
  | '/village'
  | '/agents'
  | '/raid'
  | '/history'
  | '/settings';

export type StrategicMode = 'battle' | 'village';

export type WorkflowStageId =
  | 'intake'
  | 'agent_dispatch'
  | 'structured_plan'
  | 'critic_verification'
  | 'human_approval'
  | 'archived';

export interface RouteMeta {
  path: AppRoutePath;
  navLabel: string;
  title: string;
  subtitle: string;
  iconName:
    | 'castle'
    | 'swords'
    | 'shield'
    | 'users'
    | 'flame'
    | 'scroll'
    | 'sliders';
}

export const APP_ROUTES: readonly RouteMeta[] = [
  {
    path: '/dashboard',
    navLabel: 'War Room',
    title: 'War Room Dashboard',
    subtitle: 'Central command hub for Battle Mode and Village Mode operations.',
    iconName: 'castle',
  },
  {
    path: '/battle',
    navLabel: 'Battle Intelligence',
    title: 'Battle Intelligence',
    subtitle: 'Scout enemy bases, evaluate entry angles, and review tactical raid blueprints.',
    iconName: 'swords',
  },
  {
    path: '/village',
    navLabel: 'Village Intelligence',
    title: 'Village Intelligence',
    subtitle: 'Prioritize Town Hall upgrades, builder queues, and defensive balance.',
    iconName: 'shield',
  },
  {
    path: '/agents',
    navLabel: 'Agent Collaboration',
    title: 'Agent Collaboration',
    subtitle: 'Observe multi-agent reasoning, handoffs, and critic verification.',
    iconName: 'users',
  },
  {
    path: '/raid',
    navLabel: 'Live Raid',
    title: 'Live Raid Mode',
    subtitle: 'Step-by-step tactical execution checklist and phase timing guidance.',
    iconName: 'flame',
  },
  {
    path: '/history',
    navLabel: 'History & Memory',
    title: 'History & Memory',
    subtitle: 'Approved war plans, outcome logs, and reusable strategic patterns.',
    iconName: 'scroll',
  },
  {
    path: '/settings',
    navLabel: 'Rules & Settings',
    title: 'Rules & Settings',
    subtitle: 'Configure strategic constraints, mock data mode, and API preferences.',
    iconName: 'sliders',
  },
] as const;

export const WORKFLOW_STAGES: readonly { id: WorkflowStageId; label: string }[] = [
  { id: 'intake', label: 'Game Info Intake' },
  { id: 'agent_dispatch', label: 'Multi-Agent Processing' },
  { id: 'structured_plan', label: 'Structured Results' },
  { id: 'critic_verification', label: 'Critic Verification' },
  { id: 'human_approval', label: 'Human Approval' },
  { id: 'archived', label: 'Saved to History' },
] as const;

export function getRouteMetaByPath(pathname: string): RouteMeta {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/dashboard';
  const match = APP_ROUTES.find((route) => route.path === normalized);
  return match ?? APP_ROUTES[0];
}

export function isHumanApprovalReady(stage: WorkflowStageId, criticPassed: boolean): boolean {
  return criticPassed && (stage === 'critic_verification' || stage === 'human_approval');
}

export function getNextWorkflowStage(current: WorkflowStageId): WorkflowStageId {
  const index = WORKFLOW_STAGES.findIndex((s) => s.id === current);
  if (index === -1 || index >= WORKFLOW_STAGES.length - 1) {
    return current;
  }
  return WORKFLOW_STAGES[index + 1].id;
}
