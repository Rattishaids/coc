export type AgentId =
  | 'scout'
  | 'tactician'
  | 'economy'
  | 'war-schedule'
  | 'critic'
  | 'chief-reviewer';

export type AgentCollaborationTabId =
  | 'collaboration'
  | 'agent-logs'
  | 'decision-flow'
  | 'past-runs';

export type AgentLifecycleStatus =
  | 'Pending'
  | 'Processing'
  | 'Completed'
  | 'Reviewed'
  | 'Approved'
  | 'Needs Revision'
  | 'Failed'
  | 'Paused';

export type HumanDecisionState =
  | 'Pending Review'
  | 'Approved'
  | 'Needs Revision'
  | 'Paused'
  | 'Rejected';

export type VerificationStatusTone = 'passed' | 'warning' | 'failed';

export interface SpecializedAgent {
  id: AgentId;
  name: string;
  shortName: string;
  roleTitle: string;
  iconKey: 'binoculars' | 'swords' | 'coins' | 'calendar' | 'shield' | 'crown';
  portraitUrl: string;
  nodeIconUrl: string;
  status: AgentLifecycleStatus;
  shortTask: string;
  responsibility: string;
  findings: string[];
  evidenceRef?: string;
  lastUpdatedLabel: string;
}

export interface AgentTimelineEvent {
  id: string;
  agentId: AgentId;
  agentName: string;
  nodeIconUrl: string;
  timestampLabel: string;
  description: string;
  status: AgentLifecycleStatus;
  details: string[];
  isNew?: boolean;
  isMock: boolean;
}

export interface AgentDiscussionMessage {
  id: string;
  agentId: AgentId;
  agentName: string;
  badgeColor: string;
  portraitUrl: string;
  summary: string;
  timestampLabel: string;
  isFinalVerdict?: boolean;
  details: string[];
}

export interface DecisionVerificationCheck {
  id: string;
  label: string;
  resultLabel: string;
  tone: VerificationStatusTone;
  explanation: string;
  evidenceRef?: string;
}

export interface DecisionVerificationSummary {
  confidencePct: number;
  confidenceSourceLabel: string;
  isMock: boolean;
  checks: DecisionVerificationCheck[];
}

export interface AgentFinalRecommendation {
  id: string;
  title: string;
  expectedStars: number;
  expectedResultLabel: string;
  confidencePct: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  executiveSummary: string;
  keySteps: string[];
  isMock: boolean;
}

export interface AgentExecutionLogEntry {
  id: string;
  taskId: string;
  agentId: AgentId;
  agentName: string;
  startedAt: string;
  completedAt: string;
  status: AgentLifecycleStatus;
  findings: string;
  errorMessage?: string;
  traceDetails: string[];
}

export interface DecisionFlowNode {
  id: string;
  agentId?: AgentId;
  label: string;
  subtitle: string;
  status: AgentLifecycleStatus;
  inputSummary: string;
  outputSummary: string;
  isMock: boolean;
}

export interface PastCollaborationRun {
  runId: string;
  timestampLabel: string;
  agentsInvolved: string[];
  recommendationTitle: string;
  reviewOutcome: HumanDecisionState;
  executionStatus: 'Completed' | 'Needs Revision' | 'Rejected' | 'Paused';
  confidencePct: number;
  summaryNote: string;
  isMock: boolean;
}

export interface AgentCollaborationData {
  runId: string;
  agents: SpecializedAgent[];
  timelineEvents: AgentTimelineEvent[];
  discussionMessages: AgentDiscussionMessage[];
  verification: DecisionVerificationSummary;
  finalRecommendation: AgentFinalRecommendation;
  humanDecision: HumanDecisionState;
  humanDecisionNote?: string;
  workflowPaused: boolean;
  logs: AgentExecutionLogEntry[];
  decisionFlow: DecisionFlowNode[];
  pastRuns: PastCollaborationRun[];
  isMockData: boolean;
  updatedAt: string;
}

export type HumanApprovalAction =
  | 'approve'
  | 'revision'
  | 'pause'
  | 'resume'
  | 'reject';
