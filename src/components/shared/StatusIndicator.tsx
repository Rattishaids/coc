import { AlertTriangle, CheckCircle2, Clock, Cpu, ShieldCheck } from 'lucide-react';
import type { AgentExecutionState } from '@/types/agents';
import { cn } from '@/utils/cn';

const STATE_CONFIG: Record<
  AgentExecutionState,
  {
    label: string;
    icon: typeof CheckCircle2;
    textClass: string;
    bgClass: string;
  }
> = {
  idle: {
    label: 'Standby',
    icon: Clock,
    textClass: 'text-[#D3C0E6]',
    bgClass: 'bg-[#481B59]/70 border-[#A78BFA]/30',
  },
  analyzing: {
    label: 'Analyzing',
    icon: Cpu,
    textClass: 'text-[#7DE2EF]',
    bgClass: 'bg-[#43C7D9]/15 border-[#43C7D9]/45',
  },
  verifying: {
    label: 'Verifying',
    icon: ShieldCheck,
    textClass: 'text-[#FFC247]',
    bgClass: 'bg-[#FFC247]/15 border-[#FFC247]/45',
  },
  ready: {
    label: 'Ready',
    icon: CheckCircle2,
    textClass: 'text-[#7AE0A6]',
    bgClass: 'bg-[#49B77A]/15 border-[#49B77A]/45',
  },
  attention: {
    label: 'Needs Review',
    icon: AlertTriangle,
    textClass: 'text-[#F5C77B]',
    bgClass: 'bg-[#E6A84C]/15 border-[#E6A84C]/45',
  },
};

export interface StatusIndicatorProps {
  state: AgentExecutionState;
  labelOverride?: string;
  className?: string;
}

export function StatusIndicator({
  state,
  labelOverride,
  className,
}: StatusIndicatorProps) {
  const cfg = STATE_CONFIG[state];
  const Icon = cfg.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0',
        cfg.bgClass,
        cfg.textClass,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{labelOverride ?? cfg.label}</span>
    </span>
  );
}
