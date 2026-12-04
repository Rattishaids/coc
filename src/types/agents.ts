/**
 * Provisional TypeScript interfaces for Autonomous Multi-Agent Collaboration.
 * Status: Awaiting backend API contract confirmation.
 */

export type AgentRole =
  | 'scout'
  | 'strategist'
  | 'architect'
  | 'critic'
  | 'chronicle';

export type AgentExecutionState =
  | 'idle'
  | 'analyzing'
  | 'verifying'
  | 'ready'
  | 'attention';

export interface AgentStatus {
  id: string;
  name: string;
  role: AgentRole;
  specialty: string;
  state: AgentExecutionState;
  currentTask: string;
  confidencePct: number;
  lastUpdated: string;
}
