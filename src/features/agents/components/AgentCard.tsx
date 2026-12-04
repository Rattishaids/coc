import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronDown,
  Coins,
  Crown,
  Loader2,
  Pause,
  Shield,
  Swords,
  Target,
  XCircle,
} from 'lucide-react';
import type { SpecializedAgent } from '@/features/agents/types/agents';
import { getAgentStatusBadgeStyle } from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

function AgentRoleGlyph({ iconKey }: { iconKey: SpecializedAgent['iconKey'] }) {
  const iconClass = 'h-4 w-4 shrink-0 text-[#FFC247]';
  switch (iconKey) {
    case 'binoculars':
      return <Target className={iconClass} aria-hidden="true" />;
    case 'swords':
      return <Swords className={iconClass} aria-hidden="true" />;
    case 'coins':
      return <Coins className={iconClass} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'crown':
      return <Crown className={iconClass} aria-hidden="true" />;
  }
}

function StatusGlyph({ status }: { status: SpecializedAgent['status'] }) {
  if (status === 'Completed' || status === 'Approved') {
    return <Check className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (status === 'Processing') {
    return <Loader2 className="h-3 w-3 shrink-0 animate-spin" aria-hidden="true" />;
  }
  if (status === 'Needs Revision' || status === 'Reviewed') {
    return <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (status === 'Failed') {
    return <XCircle className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (status === 'Paused') {
    return <Pause className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  return null;
}

export interface AgentCardProps {
  agent: SpecializedAgent;
  expanded: boolean;
  onToggleExpand: () => void;
}

export function AgentCard({ agent, expanded, onToggleExpand }: AgentCardProps) {
  const badgeStyle = getAgentStatusBadgeStyle(agent.status);

  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border bg-gradient-to-b from-[#3E165A]/92 via-[#2B0E42]/95 to-[#1E0931]/98 transition-all duration-150',
        expanded
          ? 'border-[#FFC247]/70 shadow-[0_0_20px_-4px_rgba(255,194,71,0.4)]'
          : 'border-[#B832D4]/45 hover:border-[#F06ACB]/70'
      )}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        aria-label={`${agent.name} — ${agent.status}. Expand findings`}
        className="flex w-full flex-col p-2 text-left cursor-pointer"
      >
        {/* Top Row: Portrait + Status Badge */}
        <div className="flex items-start justify-between gap-2">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#B832D4]/55 bg-[#2A0E42] shadow-[0_6px_14px_rgba(10,4,20,0.65)]">
            <img
              src={agent.portraitUrl}
              alt={agent.name}
              className="h-full w-full object-cover"
            />
          </div>

          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold leading-tight shadow-sm',
              badgeStyle.bgClass,
              badgeStyle.textClass,
              badgeStyle.borderClass
            )}
          >
            <StatusGlyph status={agent.status} />
            <span>{agent.status}</span>
          </span>
        </div>

        {/* Agent Name + Role Icon */}
        <div className="mt-1.5 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <AgentRoleGlyph iconKey={agent.iconKey} />
            <h3 className="truncate text-[12.5px] font-extrabold text-[#F8F1FF]">
              {agent.name}
            </h3>
          </div>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 shrink-0 text-[#B89FD4] transition-transform',
              expanded && 'rotate-180 text-[#FFC247]'
            )}
            aria-hidden="true"
          />
        </div>

        {/* Short Task Description */}
        <p className="mt-0.5 text-[11px] leading-snug text-[#D7C4EB] line-clamp-2">
          {agent.shortTask}
        </p>
      </button>

      {/* Expandable Responsibility & Findings Drawer */}
      {expanded ? (
        <div className="border-t border-[#F8F1FF]/10 bg-[#180726]/85 px-2.5 py-2 text-[11px] text-[#D7C4EB] space-y-1.5 rounded-b-xl">
          <p className="font-semibold text-[#FFC247]">
            Role: <span className="font-normal text-[#E9DDF7]">{agent.responsibility}</span>
          </p>
          <ul className="space-y-1 list-disc pl-3.5">
            {agent.findings.map((finding, idx) => (
              <li key={idx} className="leading-snug">
                {finding}
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between pt-1 text-[10px] text-[#B89FD4]">
            <span>{agent.evidenceRef ?? 'Mock Evidence'}</span>
            <span>Updated {agent.lastUpdatedLabel}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
