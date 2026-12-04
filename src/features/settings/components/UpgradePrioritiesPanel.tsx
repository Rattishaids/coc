import { ArrowDown, ArrowUp, Layers } from 'lucide-react';
import type { UpgradePriorityItem } from '@/features/settings/types/settings';

export interface UpgradePrioritiesPanelProps {
  priorities: UpgradePriorityItem[];
  onReorder: (index: number, direction: 'up' | 'down') => void;
}

export function UpgradePrioritiesPanel({ priorities, onReorder }: UpgradePrioritiesPanelProps) {
  return (
    <section
      aria-label="Upgrade Priorities"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Layers className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Upgrade Priorities
          </h2>
          <p className="text-xs text-[#D3C0E6]">Set upgrade order for your village</p>
        </div>
      </div>

      <div className="space-y-2">
        {priorities.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B832D4] text-xs font-extrabold text-[#F8F1FF]">
                {idx + 1}
              </span>
              <span className="text-xs font-bold text-[#F8F1FF]">{item.label}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onReorder(idx, 'up')}
                aria-label={`Move ${item.label} up`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#B832D4]/40 bg-[#2A0E42] text-[#D3C0E6] hover:text-[#FFC247] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === priorities.length - 1}
                onClick={() => onReorder(idx, 'down')}
                aria-label={`Move ${item.label} down`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#B832D4]/40 bg-[#2A0E42] text-[#D3C0E6] hover:text-[#FFC247] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
