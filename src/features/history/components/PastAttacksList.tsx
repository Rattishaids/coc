import { Star, Swords } from 'lucide-react';
import type { AttackRecord } from '@/features/history/types/history';
import { cn } from '@/utils/cn';

export interface PastAttacksListProps {
  attacks: AttackRecord[];
  selectedAttackId: string;
  onSelectAttack: (id: string) => void;
}

export function PastAttacksList({
  attacks,
  selectedAttackId,
  onSelectAttack,
}: PastAttacksListProps) {
  return (
    <section
      aria-label="Past Attacks (Recent)"
      className="flex h-full flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Swords className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Past Attacks (Recent)
        </h2>
      </div>

      <div className="space-y-2">
        {attacks.map((item) => {
          const isSelected = item.id === selectedAttackId;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectAttack(item.id)}
              className={cn(
                'w-full flex items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer',
                isSelected
                  ? 'border-[#FFC247] bg-gradient-to-r from-[#481B59] to-[#321344] shadow-[0_0_20px_rgba(255,194,71,0.35)] ring-2 ring-[#FFC247]/50'
                  : 'border-[#B832D4]/30 bg-[#1D092E]/85 hover:border-[#F06ACB] hover:bg-[#2A0E42]'
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={item.thumbnailUrl}
                  alt=""
                  className="h-11 w-11 shrink-0 rounded-lg border border-[#F8F1FF]/20 object-cover shadow"
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#F8F1FF] truncate">
                    {item.opponentName}
                  </p>
                  <p className="text-[11px] font-semibold text-[#D3C0E6]">
                    TH {item.townHallLevel}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0 gap-0.5">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-3 w-3 ${
                        s <= item.stars
                          ? 'fill-[#FFC247] text-[#FFC247]'
                          : 'fill-transparent text-[#F8F1FF]/30'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1 text-xs font-extrabold text-[#FFC247]">
                    {item.destructionPct}%
                  </span>
                </div>
                <span className="text-[10px] font-medium text-[#B89FD4]">
                  {item.timestampLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
