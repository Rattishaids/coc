import { Calendar, Star, Swords, Target } from 'lucide-react';
import type { HistoryStats } from '@/features/history/types/history';

export interface HistoryStatsRowProps {
  stats: HistoryStats;
}

export function HistoryStatsRow({ stats }: HistoryStatsRowProps) {
  return (
    <section
      aria-label="History Statistics Row"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
    >
      {/* 1. Total Attacks */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC247]/20 text-[#FFC247]">
          <Swords className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">Total Attacks</p>
          <p className="text-lg font-extrabold tabular-nums text-[#F8F1FF]">{stats.totalAttacks}</p>
        </div>
      </div>

      {/* 2. 3-Star Wins */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC247]/20 text-[#FFC247]">
          <Star className="h-5 w-5 fill-[#FFC247]" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">3-Star Wins</p>
          <p className="text-sm font-extrabold text-[#F8F1FF]">
            {stats.threeStarWins}{' '}
            <span className="text-[11px] font-bold text-[#49B77A]">— {stats.threeStarPct}%</span>
          </p>
        </div>
      </div>

      {/* 3. 2-Star Wins */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A78BFA]/20 text-[#A78BFA]">
          <div className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-[#A78BFA] text-[#A78BFA]" aria-hidden="true" />
            <Star className="h-3.5 w-3.5 fill-[#A78BFA] text-[#A78BFA]" aria-hidden="true" />
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">2-Star Wins</p>
          <p className="text-sm font-extrabold text-[#F8F1FF]">
            {stats.twoStarWins}{' '}
            <span className="text-[11px] font-bold text-[#A78BFA]">— {stats.twoStarPct}%</span>
          </p>
        </div>
      </div>

      {/* 4. 1-Star Wins */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6A84C]/20 text-[#E6A84C]">
          <Star className="h-4 w-4 fill-[#E6A84C] text-[#E6A84C]" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">1-Star Wins</p>
          <p className="text-sm font-extrabold text-[#F8F1FF]">
            {stats.oneStarWins}{' '}
            <span className="text-[11px] font-bold text-[#E6A84C]">— {stats.oneStarPct}%</span>
          </p>
        </div>
      </div>

      {/* 5. Success Rate */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#43C7D9]/20 text-[#43C7D9]">
          <Target className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">Success Rate</p>
          <p className="text-sm font-extrabold text-[#F8F1FF]">
            {stats.successRatePct}%{' '}
            <span className="text-[11px] font-bold text-[#49B77A]">{stats.successRateDelta}</span>
          </p>
        </div>
      </div>

      {/* 6. Last Attack */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_8px_20px_-6px_rgba(10,4,20,0.8)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F06ACB]/20 text-[#F06ACB]">
          <Calendar className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#D3C0E6]">Last Attack</p>
          <p className="text-xs font-extrabold text-[#F8F1FF] truncate">{stats.lastAttackLabel}</p>
        </div>
      </div>
    </section>
  );
}
