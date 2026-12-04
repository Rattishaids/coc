import type { DashboardBuilderLabSummary } from '@/features/dashboard/types/dashboard';

export interface BuilderLabSummaryProps {
  builderLab: DashboardBuilderLabSummary;
}

export function BuilderLabSummary({ builderLab }: BuilderLabSummaryProps) {
  const labPct = Math.max(0, Math.min(100, builderLab.labProgressPct));

  return (
    <section
      aria-label="Builders and Laboratory Status"
      className="grid h-full w-full grid-cols-1 gap-3.5 rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 px-4 py-3.5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)] sm:grid-cols-[auto_1fr] sm:items-center"
    >
      {/* Builders */}
      <div className="flex items-center gap-2.5 sm:border-r sm:border-[#F8F1FF]/10 sm:pr-3.5">
        <img
          src={builderLab.builderIconUrl}
          alt="Village Builder"
          className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
        />
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#D3C0E6]">Builders</p>
          <p className="text-xl font-extrabold tabular-nums text-[#F8F1FF] leading-tight whitespace-nowrap">
            {builderLab.activeBuilders} / {builderLab.totalBuilders}
          </p>
        </div>
      </div>

      {/* Laboratory */}
      <div className="flex items-center gap-2.5 min-w-0">
        <img
          src={builderLab.labIconUrl}
          alt="Laboratory Potion"
          className="h-11 w-10 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs font-medium text-[#D3C0E6] leading-none">
            Laboratory
          </p>
          <p className="text-sm font-bold text-[#F8F1FF] leading-tight whitespace-nowrap">
            {builderLab.labStatus}
          </p>
          <div
            role="progressbar"
            aria-label="Laboratory research progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={labPct}
            className="h-2 w-full overflow-hidden rounded-full bg-[#190D29]/90 border border-[#F8F1FF]/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B832D4] to-[#F06ACB] transition-all duration-300"
              style={{ width: `${labPct}%` }}
            />
          </div>
          <p className="text-[11px] font-semibold tabular-nums text-[#D3C0E6]">
            {builderLab.labLevelLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
