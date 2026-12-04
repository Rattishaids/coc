import { Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { AttackRecord } from '@/features/history/types/history';

export interface StrategyMemoryTabProps {
  attacks: AttackRecord[];
}

export function StrategyMemoryTab({ attacks }: StrategyMemoryTabProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-6 w-6 text-[#FFC247]" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[#F8F1FF]">Saved Strategy Memories</h2>
              <p className="text-xs text-[#D3C0E6]">
                Successful army compositions, deployment directions, and base layout patterns learned from past raids.
              </p>
            </div>
          </div>
          <span className="rounded-xl border border-[#49B77A]/40 bg-[#49B77A]/15 px-3 py-1 text-xs font-bold text-[#7AE0A6]">
            {attacks.length} Active Memories
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {attacks.map((att) => (
            <div
              key={att.id}
              className="flex flex-col justify-between rounded-xl border border-[#B832D4]/40 bg-[#1D092E]/90 p-4 space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#481B59] px-2 py-0.5 text-[10.5px] font-bold text-[#FFC247]">
                    TH {att.townHallLevel} Target
                  </span>
                  <span className="text-xs font-extrabold text-[#49B77A]">
                    {att.stars} Stars ({att.destructionPct}%)
                  </span>
                </div>
                <p className="text-sm font-extrabold text-[#F8F1FF]">{att.strategyUsed.name}</p>
                <p className="text-xs text-[#D3C0E6]">
                  Spells: {att.strategyUsed.spells.join(', ')} · Execution: {att.strategyUsed.executionTime}
                </p>
              </div>

              <div className="border-t border-[#F8F1FF]/10 pt-2 flex items-center justify-between text-xs">
                <span className="text-[#B89FD4]">{att.opponentName}</span>
                <Button
                  variant="purple"
                  onClick={() => alert(`Strategy memory "${att.strategyUsed.name}" inspected.`)}
                  className="h-7 px-2.5 text-[11px]"
                >
                  Inspect Pattern
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
