import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Crown } from 'lucide-react';
import type {
  DashboardAgentItem,
  DashboardAgentState,
} from '@/features/dashboard/types/dashboard';
import { cn } from '@/utils/cn';

const AGENT_STATUS_STYLES: Record<DashboardAgentState, string> = {
  Active: 'text-[#49B77A]',
  Idle: 'text-[#F06ACB]',
  Reviewing: 'text-[#FFC247]',
  Ready: 'text-[#D3C0E6]',
};

export interface ActiveAgentsPanelProps {
  agents: DashboardAgentItem[];
  statusSummary: string;
}

export function ActiveAgentsPanel({
  agents,
  statusSummary,
}: ActiveAgentsPanelProps) {
  const navigate = useNavigate();

  return (
    <section
      aria-label="Active AI Agents"
      className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 p-5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#FFC247]/50 bg-[#481B59] text-[#FFC247]">
            <Crown className="h-4 w-4 fill-[#FFC247]" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Active Agents
          </h2>
        </div>

        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#49B77A]"
          title="Demonstration agent states from mock configuration"
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{statusSummary}</span>
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-2">
        {agents.map((agent) => (
          <button
            key={agent.id}
            type="button"
            onClick={() => navigate(agent.targetRoute)}
            aria-label={`${agent.name} agent — ${agent.status}. Open Agent Collaboration`}
            className="group flex flex-col items-center rounded-xl border border-transparent p-1.5 text-center transition-all duration-150 hover:border-[#B832D4]/45 hover:bg-[#481B59]/55 cursor-pointer"
          >
            <img
              src={agent.iconUrl}
              alt=""
              className="h-12 w-12 rounded-full border border-[#FFC247]/35 object-cover shadow-md transition-transform duration-150 group-hover:scale-105"
            />
            <span className="mt-2 text-xs font-bold text-[#F8F1FF] leading-tight whitespace-nowrap">
              {agent.name}
            </span>
            <span
              className={cn(
                'mt-0.5 text-[11px] font-semibold',
                AGENT_STATUS_STYLES[agent.status]
              )}
            >
              {agent.status}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
