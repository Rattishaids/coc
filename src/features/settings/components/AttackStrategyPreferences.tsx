import { Check, Swords } from 'lucide-react';
import type { StrategyCardItem } from '@/features/settings/types/settings';
import { cn } from '@/utils/cn';

export interface AttackStrategyPreferencesProps {
  strategies: StrategyCardItem[];
  preferredId: string;
  onSelectStrategy: (id: string) => void;
}

export function AttackStrategyPreferences({
  strategies,
  preferredId,
  onSelectStrategy,
}: AttackStrategyPreferencesProps) {
  return (
    <section
      aria-label="Attack Strategy Preferences"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Swords className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Attack Strategy Preferences
          </h2>
          <p className="text-xs text-[#D3C0E6]">Choose your preferred attack strategies</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {strategies.map((strat) => {
          const isSelected = strat.id === preferredId;

          return (
            <button
              key={strat.id}
              type="button"
              onClick={() => onSelectStrategy(strat.id)}
              className={cn(
                'group relative flex flex-col items-center justify-between rounded-2xl border p-3.5 text-center transition-all cursor-pointer overflow-hidden',
                isSelected
                  ? 'border-[#F06ACB] bg-gradient-to-b from-[#481B59] to-[#2D0D42] shadow-[0_0_24px_rgba(240,106,203,0.45)] ring-2 ring-[#FFC247]/60'
                  : 'border-[#B832D4]/30 bg-[#1D092E]/85 hover:border-[#F06ACB]/70 hover:bg-[#2A0E42]'
              )}
            >
              {isSelected ? (
                <div className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#49B77A] text-[#190D29] shadow-md z-10">
                  <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                </div>
              ) : null}

              <div className="relative flex h-20 w-20 items-center justify-center rounded-xl bg-[#2A0E42]/80 p-2 shadow-inner">
                <img
                  src={strat.imageUrl}
                  alt={strat.name}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_4px_12px_rgba(10,4,20,0.8)] transition-transform group-hover:scale-105"
                />
              </div>

              <p className="mt-2 text-xs font-bold text-[#F8F1FF] leading-snug">{strat.name}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
