import { Check, ChevronDown, ChevronRight, Clock, Loader2, RotateCcw, ShieldAlert } from 'lucide-react';
import type {
  BattleAgentFinding,
  BattleAgentFindingStatus,
} from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

const STATUS_BADGE_STYLES: Record<
  BattleAgentFindingStatus,
  { classes: string; Icon: typeof Check }
> = {
  Complete: {
    classes: 'bg-[#49B77A] text-[#0C2115]',
    Icon: Check,
  },
  Reviewed: {
    classes: 'bg-[#49B77A] text-[#0C2115]',
    Icon: Check,
  },
  Approved: {
    classes: 'bg-[#49B77A] text-[#0C2115]',
    Icon: Check,
  },
  Processing: {
    classes: 'bg-[#FFC247] text-[#190D29]',
    Icon: Loader2,
  },
  Pending: {
    classes: 'bg-[#3C1A59] text-[#D3C0E6] border border-[#F8F1FF]/15',
    Icon: Clock,
  },
  'Needs Revision': {
    classes: 'bg-[#E6A84C] text-[#190D29]',
    Icon: RotateCcw,
  },
  Failed: {
    classes: 'bg-[#E45C55] text-[#F8F1FF]',
    Icon: ShieldAlert,
  },
};

export interface AgentAnalysisCardProps {
  agent: BattleAgentFinding;
  expanded: boolean;
  onToggleExpand: () => void;
}

export function AgentAnalysisCard({
  agent,
  expanded,
  onToggleExpand,
}: AgentAnalysisCardProps) {
  const badgeConfig = STATUS_BADGE_STYLES[agent.status];
  const StatusIcon = badgeConfig.Icon;

  return (
    <div
      className={cn(
        'rounded-xl border transition-colors',
        expanded
          ? 'border-[#F06ACB]/60 bg-[#2C1042]/95'
          : 'border-[#B832D4]/30 bg-[#1F0A32]/88 hover:border-[#F06ACB]/50'
      )}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left cursor-pointer"
      >
        <img
          src={agent.iconUrl}
          alt=""
          className="h-9 w-9 shrink-0 rounded-full border border-[#FFC247]/45 object-cover shadow-md"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#F8F1FF] sm:text-[13px] truncate">
              {agent.name}
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] font-extrabold whitespace-nowrap shrink-0',
                badgeConfig.classes
              )}
            >
              <StatusIcon
                className={cn(
                  'h-3 w-3 shrink-0',
                  agent.status === 'Processing' && 'animate-spin'
                )}
                aria-hidden="true"
              />
              <span>{agent.status}</span>
            </span>
          </div>

          <p className="mt-0.5 text-[11px] leading-snug text-[#D3C0E6] line-clamp-2">
            {agent.shortFinding}
          </p>
        </div>

        {expanded ? (
          <ChevronDown
            className="h-4 w-4 shrink-0 text-[#FFC247]"
            aria-hidden="true"
          />
        ) : (
          <ChevronRight
            className="h-4 w-4 shrink-0 text-[#D3C0E6]"
            aria-hidden="true"
          />
        )}
      </button>

      {expanded ? (
        <div className="border-t border-[#F8F1FF]/10 px-3 pb-2.5 pt-2 text-[11px] text-[#D3C0E6] space-y-1.5">
          <p className="font-semibold text-[#FFC247]">{agent.responsibility}</p>
          <ul className="space-y-1 list-disc pl-4">
            {agent.details.map((detail, idx) => (
              <li key={idx} className="leading-relaxed">
                {detail}
              </li>
            ))}
          </ul>
          {typeof agent.confidenceScore === 'number' ? (
            <p className="text-[10.5px] text-[#9F86BA] tabular-nums">
              Mock confidence score: {agent.confidenceScore}% (demonstration value)
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
