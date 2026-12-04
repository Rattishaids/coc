import type { SpecializedAgent } from '@/features/agents/types/agents';
import { getAgentStatusBadgeStyle } from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

export interface WorkflowNodeProps {
  agent: SpecializedAgent;
  selected: boolean;
  onSelect: () => void;
}

export function WorkflowNode({ agent, selected, onSelect }: WorkflowNodeProps) {
  const statusStyle = getAgentStatusBadgeStyle(agent.status);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Select ${agent.name} workflow step (${agent.status})`}
      className={cn(
        'group flex flex-col items-center gap-1.5 rounded-xl px-1.5 py-1 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC247]',
        selected ? 'bg-[#481B59]/55' : 'hover:bg-[#3B1554]/45'
      )}
    >
      <div
        className={cn(
          'relative flex h-12 w-12 items-center justify-center rounded-full border-2 bg-[#2B0E42] shadow-lg transition-transform duration-150 group-hover:scale-105',
          selected
            ? 'border-[#FFC247] shadow-[0_0_18px_rgba(255,194,71,0.55)]'
            : agent.status === 'Processing'
              ? 'border-[#C985FF] shadow-[0_0_14px_rgba(184,50,212,0.5)]'
              : 'border-[#F06ACB]/65'
        )}
      >
        <img
          src={agent.nodeIconUrl}
          alt=""
          className="h-9 w-9 rounded-full object-contain"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: statusStyle.dotColor }}
          className={cn(
            'absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#1B092B]',
            agent.status === 'Processing' && 'animate-pulse'
          )}
        />
      </div>

      <span
        className={cn(
          'text-center text-[11px] font-bold leading-tight whitespace-nowrap',
          selected ? 'text-[#FFC247]' : 'text-[#F8F1FF]'
        )}
      >
        {agent.shortName}
      </span>
    </button>
  );
}
