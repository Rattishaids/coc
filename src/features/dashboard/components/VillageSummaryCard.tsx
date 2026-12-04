import type { DashboardVillageSummary } from '@/features/dashboard/types/dashboard';

export interface VillageSummaryCardProps {
  village: DashboardVillageSummary;
}

export function VillageSummaryCard({ village }: VillageSummaryCardProps) {
  const pct = Math.max(0, Math.min(100, village.upgradeProgressPct));

  return (
    <section
      aria-label="Your Village Summary"
      className="flex h-full w-full items-center gap-4 rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 px-4 py-3.5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)]"
    >
      <img
        src={village.townHallIconUrl}
        alt={`Town Hall Level ${village.townHallLevel}`}
        className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(10,4,20,0.7)]"
      />

      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="text-xs font-medium text-[#D3C0E6]">Your Village</p>
        <p className="text-2xl font-extrabold tracking-tight text-[#F8F1FF] tabular-nums leading-none">
          TH {village.townHallLevel}
        </p>
        <div
          role="progressbar"
          aria-label="Town Hall upgrade completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#190D29]/90 border border-[#F8F1FF]/10"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#B832D4] via-[#F06ACB] to-[#FFC247] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
