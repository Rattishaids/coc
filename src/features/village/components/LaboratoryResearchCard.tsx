import { ChevronDown, ChevronRight } from 'lucide-react';
import { formatPlanningResourceAmount } from '@/features/village/utils/villageMetrics';
import type { VillageLabResearch } from '@/features/village/types/village';

export interface LaboratoryResearchCardProps {
  laboratory: VillageLabResearch;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

export function LaboratoryResearchCard({
  laboratory,
  detailsOpen,
  onToggleDetails,
}: LaboratoryResearchCardProps) {
  const pct = Math.max(0, Math.min(100, laboratory.progressPct));

  return (
    <section
      aria-label="Laboratory Research"
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <img
            src="/images/resources/laboratory.png"
            alt=""
            className="h-6 w-6 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Laboratory Research
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
          className="inline-flex items-center gap-1 rounded-lg border border-[#B832D4]/40 bg-[#2A0E42]/80 px-2 py-0.5 text-[10.5px] font-semibold text-[#D3C0E6] hover:border-[#FFC247]/50 hover:text-[#FFC247] cursor-pointer"
        >
          <span>Inspect</span>
          {detailsOpen ? (
            <ChevronDown className="h-3 w-3" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Main Electro Dragon Research Strip */}
      <div className="relative flex items-center gap-3">
        <img
          src={laboratory.iconUrl}
          alt={laboratory.troopName}
          className="h-16 w-16 shrink-0 rounded-xl border border-[#F06ACB]/55 object-cover shadow-lg"
        />

        <div className="min-w-0 flex-1 space-y-1.5 pr-16 sm:pr-20">
          <div>
            <p className="text-sm font-extrabold text-[#F8F1FF] sm:text-base leading-tight truncate">
              {laboratory.troopName}
            </p>
            <p className="text-xs font-bold tabular-nums text-[#E2D2F2]">
              Lv. {laboratory.currentLevel} →{' '}
              <span className="text-[#7AE0A6]">{laboratory.targetLevel}</span>
            </p>
          </div>

          <div
            role="progressbar"
            aria-label={`${laboratory.troopName} research progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="h-3 w-full overflow-hidden rounded-full border border-[#F8F1FF]/15 bg-[#160824]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B832D4] via-[#E14BE8] to-[#F57EE0] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <p className="text-center text-xs font-extrabold tabular-nums text-[#F8F1FF]">
            {laboratory.remainingLabel}
          </p>
        </div>

        {/* Right-side Dragon Art */}
        <img
          src={laboratory.renderUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -right-2 h-24 w-auto object-contain opacity-95 drop-shadow-[0_6px_14px_rgba(10,4,20,0.85)]"
        />
      </div>

      {detailsOpen ? (
        <div className="mt-2.5 border-t border-[#F8F1FF]/10 pt-2 text-[11px] text-[#D3C0E6] space-y-1">
          <p className="font-semibold text-[#FFC247]">
            Status: {laboratory.statusLabel} · Cost:{' '}
            {formatPlanningResourceAmount(laboratory.costAmount)} Elixir
          </p>
          {laboratory.details.map((line, i) => (
            <p key={i} className="leading-snug">
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
