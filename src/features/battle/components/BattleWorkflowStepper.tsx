import { Check, ChevronRight } from 'lucide-react';
import type { BattleWorkflowStage } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

const STAGES: readonly { id: BattleWorkflowStage; num: number; label: string }[] = [
  { id: 'setup', num: 1, label: 'Setup' },
  { id: 'analysis', num: 2, label: 'Analysis' },
  { id: 'strategy', num: 3, label: 'Strategy' },
  { id: 'review', num: 4, label: 'Review' },
] as const;

export interface BattleWorkflowStepperProps {
  currentStage: BattleWorkflowStage;
}

export function BattleWorkflowStepper({ currentStage }: BattleWorkflowStepperProps) {
  const currentIdx = STAGES.findIndex((s) => s.id === currentStage);

  return (
    <nav
      aria-label="Battle analysis workflow stages"
      className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#B832D4]/45 bg-[#2A0E42]/80 px-2 py-1.5 shadow-[0_8px_22px_rgba(10,4,20,0.55)] backdrop-blur-md"
    >
      {STAGES.map((stage, idx) => {
        const isActive = stage.id === currentStage;
        const isCompleted = idx < currentIdx;

        return (
          <div key={stage.id} className="flex items-center gap-1">
            <div
              aria-current={isActive ? 'step' : undefined}
              className={cn(
                'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11.5px] font-bold transition-all duration-200 whitespace-nowrap',
                isActive
                  ? 'border border-[#F06ACB]/85 bg-gradient-to-r from-[#D93DF2] via-[#B832D4] to-[#6E1A9E] text-[#F8F1FF] shadow-[0_0_18px_rgba(216,61,242,0.55)]'
                  : isCompleted
                    ? 'border border-[#49B77A]/50 bg-[#1B3A2C]/60 text-[#7AE0A6]'
                    : 'border border-[#F8F1FF]/12 bg-[#1D0A2E]/85 text-[#D3C0E6]'
              )}
            >
              <span
                className={cn(
                  'inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold tabular-nums',
                  isActive
                    ? 'bg-[#FFC247] text-[#190D29]'
                    : isCompleted
                      ? 'bg-[#49B77A] text-[#0E2418]'
                      : 'bg-[#3C1A59] text-[#D3C0E6]'
                )}
              >
                {isCompleted ? <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" /> : stage.num}
              </span>
              <span>{stage.label}</span>
            </div>

            {idx < STAGES.length - 1 ? (
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-[#9F86BA]"
                aria-hidden="true"
              />
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
