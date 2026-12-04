import * as React from 'react';
import { ArrowRight, PauseCircle, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { WorkflowNode } from '@/features/agents/components/WorkflowNode';
import type {
  AgentId,
  SpecializedAgent,
} from '@/features/agents/types/agents';
import {
  getAdjacentWorkflowSteps,
  getAgentStatusBadgeStyle,
} from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

export interface CollaborationWorkflowProps {
  agents: SpecializedAgent[];
  selectedAgentId: AgentId;
  onSelectAgent: (id: AgentId) => void;
  workflowPaused: boolean;
}

export function CollaborationWorkflow({
  agents,
  selectedAgentId,
  onSelectAgent,
  workflowPaused,
}: CollaborationWorkflowProps) {
  const { current, previous, next } = getAdjacentWorkflowSteps(
    agents,
    selectedAgentId
  );
  const currentStyle = current ? getAgentStatusBadgeStyle(current.status) : null;

  return (
    <section
      aria-label="Collaboration Workflow"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <Wrench className="h-4.5 w-4.5 text-[#FFC247]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Collaboration Workflow
          </h2>
        </div>

        {workflowPaused ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#FFC247]/50 bg-[#3A2715]/80 px-2.5 py-0.5 text-[10.5px] font-bold text-[#FFC247]">
            <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Paused by Reviewer</span>
          </span>
        ) : (
          <span className="text-[11px] font-medium text-[#B89FD4]">
            Click node to inspect handoff
          </span>
        )}
      </div>

      {/* Connected 6-Node Horizontal Pipeline */}
      <div className="flex items-center justify-between gap-1 overflow-x-auto py-1 no-scrollbar">
        {agents.map((agent, idx) => (
          <React.Fragment key={agent.id}>
            <WorkflowNode
              agent={agent}
              selected={agent.id === selectedAgentId}
              onSelect={() => onSelectAgent(agent.id)}
            />
            {idx < agents.length - 1 ? (
              <div
                aria-hidden="true"
                className="relative flex shrink-0 items-center px-0.5"
              >
                <motion.div
                  animate={
                    workflowPaused
                      ? { opacity: 0.45, x: 0 }
                      : { opacity: [0.55, 1, 0.55], x: [0, 3, 0] }
                  }
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: idx * 0.2,
                  }}
                >
                  <ArrowRight className="h-4 w-4 text-[#F06ACB]" />
                </motion.div>
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>

      {/* Selected Step Detail Bar */}
      {current && currentStyle ? (
        <div className="mt-1.5 rounded-xl border border-[#B832D4]/35 bg-[#1D092E]/85 px-2.5 py-1.5 text-[11px]">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="shrink-0 font-extrabold text-[#FFC247]">
                {current.name}
              </span>
              <span
                className={cn(
                  'shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold border',
                  currentStyle.bgClass,
                  currentStyle.textClass,
                  currentStyle.borderClass
                )}
              >
                {current.status}
              </span>
              <span className="truncate text-[#E9DDF7]">
                — {current.findings[0] ?? current.shortTask}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[10.5px] font-semibold shrink-0 whitespace-nowrap">
              {previous ? (
                <button
                  type="button"
                  onClick={() => onSelectAgent(previous.id)}
                  className="text-[#B89FD4] hover:text-[#FFC247] cursor-pointer"
                >
                  ← {previous.shortName}
                </button>
              ) : null}
              {next ? (
                <button
                  type="button"
                  onClick={() => onSelectAgent(next.id)}
                  className="text-[#F06ACB] hover:text-[#FFC247] cursor-pointer"
                >
                  {next.shortName} →
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
