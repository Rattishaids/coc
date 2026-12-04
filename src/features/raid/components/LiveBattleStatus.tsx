import { Clock, Star } from 'lucide-react';
import type { TroopQuantityItem } from '@/features/raid/types/raid';

export interface LiveBattleStatusProps {
  timeRemainingStr: string;
  destructionPct: number;
  starsCount: number;
  troops: TroopQuantityItem[];
}

export function LiveBattleStatus({
  timeRemainingStr,
  destructionPct,
  starsCount,
  troops,
}: LiveBattleStatusProps) {
  return (
    <section
      aria-label="Live Battle Status"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3.5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-2.5 w-2.5 rounded-full bg-[#49B77A] animate-ping" />
        <h2 className="text-base font-bold text-[#F8F1FF]">Live Battle Status</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/85 p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E45C55]/20 text-[#E45C55]">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#D3C0E6]">Time Left</p>
            <p className="text-base font-extrabold tabular-nums text-[#F8F1FF]">{timeRemainingStr}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/85 p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC247]/20 text-[#FFC247]">
            <Star className="h-5 w-5 fill-[#FFC247]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#D3C0E6]">Destruction</p>
            <div className="flex items-center gap-2">
              <p className="text-base font-extrabold tabular-nums text-[#FFC247]">{destructionPct}%</p>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`h-3 w-3 ${
                      starIdx <= starsCount
                        ? 'fill-[#FFC247] text-[#FFC247]'
                        : 'fill-transparent text-[#F8F1FF]/30'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#D3C0E6]">Troops & Spells Remaining</p>
        <div className="flex flex-wrap gap-2">
          {troops.slice(0, 5).map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-1.5 rounded-lg border border-[#B832D4]/30 bg-[#240A38] px-2 py-1 text-xs font-bold text-[#F8F1FF]"
            >
              <img src={t.iconUrl} alt={t.name} className="h-5 w-5 object-contain" />
              <span>x{t.count}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
