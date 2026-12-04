import { buildResourcePlanningMetrics } from '@/features/village/utils/villageMetrics';
import type { VillageResourceBalances } from '@/features/village/types/village';

export interface ResourcePlanningPanelProps {
  resources: VillageResourceBalances;
}

export function ResourcePlanningPanel({ resources }: ResourcePlanningPanelProps) {
  const rows = buildResourcePlanningMetrics(resources);

  return (
    <section
      aria-label="Resource Planning"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center gap-2 pb-2.5">
        <img
          src="/images/resources/gold.png"
          alt=""
          className="h-6 w-6 shrink-0 object-contain"
        />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Resource Planning
        </h2>
      </div>

      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.id} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={row.iconUrl}
                  alt={row.label}
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <span className="font-semibold text-[#F8F1FF]">{row.label}</span>
              </div>

              <div className="flex items-center gap-3 tabular-nums">
                <span className="font-semibold text-[#E2D2F2]">
                  {row.formattedSummary}
                </span>
                <span className="min-w-[32px] text-right font-extrabold text-[#F8F1FF]">
                  {row.percentage}%
                </span>
              </div>
            </div>

            <div
              role="progressbar"
              aria-label={`${row.label} storage fill`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={row.percentage}
              className="h-2.5 w-full overflow-hidden rounded-full border border-[#F8F1FF]/12 bg-[#160824]"
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r ${row.barGradient} transition-all duration-300`}
                style={{ width: `${row.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
