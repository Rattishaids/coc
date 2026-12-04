import type {
  AgentCollaborationData,
  AgentExecutionLogEntry,
  AgentId,
  AgentLifecycleStatus,
  AgentTimelineEvent,
  HumanApprovalAction,
  HumanDecisionState,
  PastCollaborationRun,
  SpecializedAgent,
} from '@/features/agents/types/agents';

export interface AgentStatusBadgeStyle {
  bgClass: string;
  textClass: string;
  borderClass: string;
  dotColor: string;
}

export function getAgentStatusBadgeStyle(
  status: AgentLifecycleStatus
): AgentStatusBadgeStyle {
  switch (status) {
    case 'Completed':
    case 'Approved':
      return {
        bgClass: 'bg-[#35945F]',
        textClass: 'text-[#F8F1FF]',
        borderClass: 'border-[#7AE0A6]/45',
        dotColor: '#49B77A',
      };
    case 'Processing':
      return {
        bgClass: 'bg-[#6F33A8]',
        textClass: 'text-[#F3E6FF]',
        borderClass: 'border-[#C985FF]/55',
        dotColor: '#A78BFA',
      };
    case 'Reviewed':
    case 'Needs Revision':
      return {
        bgClass: 'bg-[#9C6526]',
        textClass: 'text-[#FFF4D6]',
        borderClass: 'border-[#FFC247]/55',
        dotColor: '#E6A84C',
      };
    case 'Failed':
      return {
        bgClass: 'bg-[#B33A36]',
        textClass: 'text-[#F8F1FF]',
        borderClass: 'border-[#F28C87]/55',
        dotColor: '#E45C55',
      };
    case 'Paused':
      return {
        bgClass: 'bg-[#3A1E57]',
        textClass: 'text-[#D3C0E6]',
        borderClass: 'border-[#A78BFA]/45',
        dotColor: '#A78BFA',
      };
    case 'Pending':
    default:
      return {
        bgClass: 'bg-[#2C1642]',
        textClass: 'text-[#D3C0E6]',
        borderClass: 'border-[#B832D4]/40',
        dotColor: '#B89FD4',
      };
  }
}

export function canShowFinalApprovedBadge(
  agents: SpecializedAgent[],
  humanDecision: HumanDecisionState
): boolean {
  const chief = agents.find((a) => a.id === 'chief-reviewer');
  if (!chief) return false;
  return chief.status === 'Approved' && humanDecision === 'Approved';
}

export function validateDecisionFeedback(reason: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = reason.trim();
  if (trimmed.length < 5) {
    return {
      valid: false,
      error: 'Please enter at least 5 characters explaining your decision.',
    };
  }
  return { valid: true };
}

export function filterAgentTimeline(
  events: AgentTimelineEvent[],
  agentFilter: 'all' | AgentId
): AgentTimelineEvent[] {
  if (agentFilter === 'all') return events;
  return events.filter((e) => e.agentId === agentFilter);
}

export function filterAgentLogs(
  logs: AgentExecutionLogEntry[],
  agentFilter: 'all' | AgentId,
  statusFilter: 'all' | AgentLifecycleStatus
): AgentExecutionLogEntry[] {
  return logs.filter((entry) => {
    const matchesAgent = agentFilter === 'all' || entry.agentId === agentFilter;
    const matchesStatus = statusFilter === 'all' || entry.status === statusFilter;
    return matchesAgent && matchesStatus;
  });
}

export function filterPastRuns(
  runs: PastCollaborationRun[],
  query: string,
  outcomeFilter: 'all' | HumanDecisionState
): PastCollaborationRun[] {
  const normalized = query.trim().toLowerCase();
  return runs.filter((run) => {
    const matchesOutcome =
      outcomeFilter === 'all' || run.reviewOutcome === outcomeFilter;
    if (!matchesOutcome) return false;
    if (!normalized) return true;
    return (
      run.runId.toLowerCase().includes(normalized) ||
      run.recommendationTitle.toLowerCase().includes(normalized) ||
      run.agentsInvolved.some((a) => a.toLowerCase().includes(normalized))
    );
  });
}

export function getAdjacentWorkflowSteps(
  agents: SpecializedAgent[],
  selectedId: AgentId
): {
  current: SpecializedAgent | null;
  previous: SpecializedAgent | null;
  next: SpecializedAgent | null;
} {
  const idx = agents.findIndex((a) => a.id === selectedId);
  if (idx === -1) {
    return { current: null, previous: null, next: null };
  }
  return {
    current: agents[idx] ?? null,
    previous: idx > 0 ? agents[idx - 1] : null,
    next: idx < agents.length - 1 ? agents[idx + 1] : null,
  };
}

export function applyHumanDecisionTransition(
  data: AgentCollaborationData,
  action: HumanApprovalAction,
  note?: string,
  timestampLabel: string = 'Just now'
): AgentCollaborationData {
  const cleanNote = note?.trim();

  if (action === 'pause') {
    return {
      ...data,
      workflowPaused: true,
      humanDecision: 'Paused',
      humanDecisionNote: 'Workflow paused locally for human review.',
      timelineEvents: [
        {
          id: `evt-pause-${Date.now()}`,
          agentId: 'chief-reviewer',
          agentName: 'Human Reviewer',
          nodeIconUrl: '/images/icons/agent-icons/reviewer.png',
          timestampLabel,
          description: 'Workflow paused for manual review (Local Demo)',
          status: 'Paused',
          details: ['Paused agent handoff sequence before final lock.'],
          isNew: true,
          isMock: true,
        },
        ...data.timelineEvents,
      ],
      decisionFlow: data.decisionFlow.map((node) =>
        node.id === 'node-human'
          ? {
              ...node,
              status: 'Paused',
              outputSummary: 'Paused by human reviewer; awaiting resume.',
            }
          : node
      ),
      updatedAt: new Date().toISOString(),
    };
  }

  if (action === 'resume') {
    return {
      ...data,
      workflowPaused: false,
      humanDecision: 'Pending Review',
      humanDecisionNote: 'Workflow resumed for final decision.',
      timelineEvents: [
        {
          id: `evt-resume-${Date.now()}`,
          agentId: 'chief-reviewer',
          agentName: 'Human Reviewer',
          nodeIconUrl: '/images/icons/agent-icons/reviewer.png',
          timestampLabel,
          description: 'Workflow resumed for approval check (Local Demo)',
          status: 'Reviewed',
          details: ['Resumed human sign-off stage from paused state.'],
          isNew: true,
          isMock: true,
        },
        ...data.timelineEvents,
      ],
      decisionFlow: data.decisionFlow.map((node) =>
        node.id === 'node-human'
          ? {
              ...node,
              status: 'Pending',
              outputSummary: 'Awaiting human approval, revision, or rejection.',
            }
          : node
      ),
      updatedAt: new Date().toISOString(),
    };
  }

  if (action === 'approve') {
    return {
      ...data,
      workflowPaused: false,
      humanDecision: 'Approved',
      humanDecisionNote:
        cleanNote || 'Approved locally as demonstration war-room plan.',
      agents: data.agents.map((agent) =>
        agent.id === 'chief-reviewer'
          ? { ...agent, status: 'Approved' }
          : agent
      ),
      timelineEvents: [
        {
          id: `evt-approve-${Date.now()}`,
          agentId: 'chief-reviewer',
          agentName: 'Human Reviewer',
          nodeIconUrl: '/images/icons/agent-icons/reviewer.png',
          timestampLabel,
          description: `Approved: ${data.finalRecommendation.title} (Local Demo)`,
          status: 'Approved',
          details: [
            'Human approval recorded locally in CLANVYRE workflow state.',
            'No live Clash of Clans gameplay action was triggered.',
          ],
          isNew: true,
          isMock: true,
        },
        ...data.timelineEvents,
      ],
      decisionFlow: data.decisionFlow.map((node) =>
        node.id === 'node-human'
          ? {
              ...node,
              status: 'Approved',
              outputSummary: `Approved: ${data.finalRecommendation.title}`,
            }
          : node
      ),
      updatedAt: new Date().toISOString(),
    };
  }

  if (action === 'revision') {
    return {
      ...data,
      workflowPaused: false,
      humanDecision: 'Needs Revision',
      humanDecisionNote: cleanNote || 'Revision requested by human reviewer.',
      agents: data.agents.map((agent) =>
        agent.id === 'chief-reviewer' || agent.id === 'tactician'
          ? { ...agent, status: 'Needs Revision' }
          : agent
      ),
      timelineEvents: [
        {
          id: `evt-rev-${Date.now()}`,
          agentId: 'critic',
          agentName: 'Human Reviewer',
          nodeIconUrl: '/images/icons/agent-icons/critic.png',
          timestampLabel,
          description: `Requested revision: ${cleanNote ?? 'Update plan'}`,
          status: 'Needs Revision',
          details: [
            `Reviewer note: ${cleanNote ?? 'See feedback modal.'}`,
            'Returned plan to Tactician & Chief Reviewer in local demo.',
          ],
          isNew: true,
          isMock: true,
        },
        ...data.timelineEvents,
      ],
      decisionFlow: data.decisionFlow.map((node) =>
        node.id === 'node-human'
          ? {
              ...node,
              status: 'Needs Revision',
              outputSummary: `Revision requested: ${cleanNote ?? 'See note'}`,
            }
          : node
      ),
      updatedAt: new Date().toISOString(),
    };
  }

  // reject
  return {
    ...data,
    workflowPaused: false,
    humanDecision: 'Rejected',
    humanDecisionNote: cleanNote || 'Rejected by human reviewer.',
    agents: data.agents.map((agent) =>
      agent.id === 'chief-reviewer' ? { ...agent, status: 'Failed' } : agent
    ),
    timelineEvents: [
      {
        id: `evt-reject-${Date.now()}`,
        agentId: 'chief-reviewer',
        agentName: 'Human Reviewer',
        nodeIconUrl: '/images/icons/agent-icons/reviewer.png',
        timestampLabel,
        description: `Rejected plan: ${cleanNote ?? 'No reason given'}`,
        status: 'Failed',
        details: [
          `Rejection reason: ${cleanNote ?? 'N/A'}`,
          'Decision recorded locally; plan blocked from execution.',
        ],
        isNew: true,
        isMock: true,
      },
      ...data.timelineEvents,
    ],
    decisionFlow: data.decisionFlow.map((node) =>
      node.id === 'node-human'
        ? {
            ...node,
            status: 'Failed',
            outputSummary: `Rejected: ${cleanNote ?? 'Blocked by reviewer'}`,
          }
        : node
    ),
    updatedAt: new Date().toISOString(),
  };
}
