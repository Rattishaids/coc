import { AgentCard } from '@/features/agents/components/AgentCard';
import type {
  AgentId,
  SpecializedAgent,
} from '@/features/agents/types/agents';

export interface AgentCommandCenterProps {
  agents: SpecializedAgent[];
  expandedAgentIds: AgentId[];
  onToggleExpand: (id: AgentId) => void;
  isMockData: boolean;
}

export function AgentCommandCenter({
  agents,
  expandedAgentIds,
  onToggleExpand,
  isMockData,
}: AgentCommandCenterProps) {
  return (
    <section
      aria-label="Agent Command Center — 6 Specialized Agents"
      className="rounded-2xl border-[1.5px] border-[#B832D4]/55 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-2.5 shadow-[0_0_28px_-6px_rgba(184,50,212,0.45)] sm:p-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/images/village/village-castle-icon.png"
            alt=""
            className="h-5 w-5 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-[17px]">
            Agent Command Center — {agents.length} Specialized Agents
          </h2>
        </div>

        {isMockData ? (
          <span
            title="Agent statuses and findings are structured demonstration mock data until backend SSE connects."
            className="rounded-md border border-[#A78BFA]/40 bg-[#2C1243]/90 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#C7B5FD]"
          >
            MOCK DATA · Click card to inspect
          </span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 items-start">
        {agents.map((agent) => (
          <AgentCard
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
