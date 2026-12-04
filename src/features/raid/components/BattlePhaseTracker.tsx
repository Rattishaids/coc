import { CheckCircle2, Flag } from 'lucide-react';
import type { RaidPhase } from '@/features/raid/types/raid';
import { cn } from '@/utils/cn';

export interface BattlePhaseTrackerProps {
  phases: RaidPhase[];
}

export function BattlePhaseTracker({ phases }: BattlePhaseTrackerProps) {
  return (
    <section
      aria-label="Battle Phase Tracker"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3.5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-2.5"
    >
      <div className="flex items-center gap-2 pb-1">
        <Flag className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF]">Battle Phase Tracker</h2>
      </div>

      <div className="space-y-2">
        {phases.map((phase) => {
          const isCompleted = phase.status === 'Completed';
          const isCurrent = phase.status === 'Current';

          return (
            <div
              key={phase.id}
              className={cn(
                'flex items-center justify-between rounded-xl border p-2.5 transition-colors',
                isCurrent
                  ? 'border-[#B832D4] bg-[#481B59]/85 shadow-[0_0_16px_rgba(184,50,212,0.35)]'
                  : isCompleted
                  ? 'border-[#49B77A]/40 bg-[#1B092B]/85'
                  : 'border-[#F8F1FF]/10 bg-[#160722]/60'
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold',
                    isCurrent
                      ? 'bg-[#B832D4] text-[#F8F1FF]'
                      : isCompleted
                      ? 'bg-[#49B77A] text-[#190D29]'
                      : 'bg-[#2A0E42] text-[#D3C0E6]'
                  )}
                >
                  {isCompleted ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : phase.id}
                </span>
                <span
                  className={cn(
                    'text-xs font-bold',
                    isCurrent ? 'text-[#FFC247]' : isCompleted ? 'text-[#F8F1FF]' : 'text-[#D3C0E6]'
                  )}
                >
                  {phase.name}
                </span>
              </div>

              <span className="text-[11px] font-semibold tabular-nums text-[#D3C0E6]">
                {phase.timeWindow}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
