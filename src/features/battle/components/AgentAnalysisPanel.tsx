import { Crown } from 'lucide-react';
import { AgentAnalysisCard } from '@/features/battle/components/AgentAnalysisCard';
import type { BattleAgentFinding } from '@/features/battle/types/battle';

export interface AgentAnalysisPanelProps {
  agents: BattleAgentFinding[];
  expandedAgentIds: string[];
  onToggleExpand: (agentId: string) => void;
}

export function AgentAnalysisPanel({
  agents,
  expandedAgentIds,
  onToggleExpand,
}: AgentAnalysisPanelProps) {
  return (
    <section
      aria-label="Agent Analysis"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC247]/55 bg-[#481B59] text-[#FFC247]">
            <Crown className="h-4 w-4 fill-[#FFC247]" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Agent Analysis
          </h2>
        </div>

        <span
          title="Simulated demonstration agent findings until backend service is connected"
          className="rounded-md border border-[#A78BFA]/35 bg-[#321344]/85 px-2 py-0.5 text-[10px] font-semibold text-[#C7B5FD] whitespace-nowrap"
        >
          Mock Demo
        </span>
      </div>

      <div className="space-y-1.5">
        {agents.map((agent) => (
          <AgentAnalysisCard
            key={agent.id}
            agent={agent}
            expanded={expandedAgentIds.includes(agent.id)}
            onToggleExpand={() => onToggleExpand(agent.id)}
          />
        ))}
      </div>
    </section>
  );
}
