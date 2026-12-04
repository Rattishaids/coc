import { CheckCircle2, ChevronDown } from 'lucide-react';
import type { AgentDiscussionMessage } from '@/features/agents/types/agents';
import { cn } from '@/utils/cn';

export interface AgentDiscussionItemProps {
  message: AgentDiscussionMessage;
  expanded: boolean;
  onToggleExpand: () => void;
}

export function AgentDiscussionItem({
  message,
  expanded,
  onToggleExpand,
}: AgentDiscussionItemProps) {
  return (
    <div
      className={cn(
        'rounded-xl border transition-all duration-150',
        message.isFinalVerdict
          ? 'border-[#FFC247]/80 bg-gradient-to-r from-[#4B1D4E]/95 via-[#3B154A]/95 to-[#2D103D]/95 shadow-[0_0_18px_-4px_rgba(255,194,71,0.45)]'
          : 'border-[#B832D4]/30 bg-[#230B36]/85 hover:border-[#F06ACB]/55'
      )}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-2 px-2 py-1.5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <img
            src={message.portraitUrl}
            alt={message.agentName}
            className="h-7 w-7 shrink-0 rounded-full border border-[#F06ACB]/45 object-cover"
          />

          <span
            style={{ backgroundColor: message.badgeColor }}
            className="shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold text-[#F8F1FF] shadow-sm"
          >
            {message.agentName}
          </span>

          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            {message.isFinalVerdict ? (
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#49B77A]"
                aria-hidden="true"
              />
            ) : null}
            <p className="truncate text-[11.5px] font-medium text-[#F1E6FC]">
              {message.summary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] font-semibold tabular-nums text-[#C9B3E3]">
            {message.timestampLabel}
          </span>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 text-[#B89FD4] transition-transform',
              expanded && 'rotate-180 text-[#FFC247]'
            )}
            aria-hidden="true"
          />
        </div>
      </button>

      {expanded ? (
        <div className="border-t border-[#F8F1FF]/10 bg-[#170725]/80 px-3 py-2 text-[11px] text-[#D7C4EB] space-y-1 rounded-b-xl">
          {message.details.map((line, i) => (
            <p key={i} className="leading-snug">
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
