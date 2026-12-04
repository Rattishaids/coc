import { CalendarClock, CheckCircle2 } from 'lucide-react';
import type {
  VillageBuilderSlot,
  VillageWarAwareness,
} from '@/features/village/types/village';
import { computeWarCountdown } from '@/features/village/utils/villageMetrics';

export interface UpgradeTimelineProps {
  builders: VillageBuilderSlot[];
  warAwareness: VillageWarAwareness;
}

const HORIZON_HOURS = 168; // 7-day planning horizon
const DAY_TICKS = ['Now', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];

export function UpgradeTimeline({ builders, warAwareness }: UpgradeTimelineProps) {
  const warCountdown = computeWarCountdown(warAwareness.startsAtIso);
  const warMarkerPct = Math.min(
    100,
    Math.max(4, Math.round((warCountdown.remainingHours / HORIZON_HOURS) * 100))
  );

  return (
    <section
      aria-label="Builder 7-Day Gantt Timeline"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <CalendarClock className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
          <h3 className="text-base font-bold text-[#F8F1FF]">
            7-Day Builder Schedule & War Horizon (Planning Preview)
          </h3>
        </div>
        <span className="rounded-lg border border-[#FFC247]/45 bg-[#3A2715]/70 px-2.5 py-1 text-[11px] font-bold text-[#FFE28A]">
          {warAwareness.eventTitle} {warAwareness.roundLabel}: {warCountdown.formatted}
        </span>
      </div>

      {/* Timeline Header Axis */}
      <div className="relative mb-2 hidden sm:grid grid-cols-7 pl-[138px] text-[10.5px] font-semibold text-[#B89FD4]">
        {DAY_TICKS.slice(0, 7).map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      {/* Builder Rows */}
      <div className="relative space-y-2">
        {builders.map((builder) => {
          const isBusy = builder.status === 'Busy';
          const hours = builder.remainingHours ?? 0;
          const barWidthPct = isBusy
            ? Math.max(14, Math.min(100, Math.round((hours / HORIZON_HOURS) * 100)))
            : 0;

          return (
            <div
              key={builder.id}
              className="grid grid-cols-1 gap-2 rounded-xl border border-[#B832D4]/25 bg-[#1D092E]/85 p-2.5 sm:grid-cols-[130px_1fr] sm:items-center"
            >
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={builder.portraitUrl}
                  alt={builder.name}
                  className="h-7 w-7 rounded-md border border-[#F8F1FF]/20 object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#F8F1FF] truncate">{builder.name}</p>
                  <p className="text-[10px] text-[#D3C0E6] truncate">
                    {isBusy ? builder.remainingLabel : 'Available'}
                  </p>
                </div>
              </div>

              <div className="relative h-7 w-full overflow-hidden rounded-lg border border-[#F8F1FF]/10 bg-[#140720]">
                {/* War Kickoff Reference Line */}
                <div
                  title={`War Kickoff (${warCountdown.formatted})`}
                  style={{ left: `${warMarkerPct}%` }}
                  className="absolute inset-y-0 z-10 w-0.5 bg-[#FFC247]/80"
                />

                {isBusy ? (
                  <div
                    style={{ width: `${barWidthPct}%` }}
                    className="flex h-full items-center justify-between rounded-lg bg-gradient-to-r from-[#B832D4] via-[#D93DF2] to-[#FFC247] px-2.5 text-[11px] font-bold text-[#F8F1FF] shadow-inner"
                  >
                    <span className="truncate">{builder.assignedName}</span>
                    <span className="ml-2 shrink-0 text-[10px] tabular-nums text-[#190D29] font-extrabold bg-[#FFE28A]/90 rounded px-1">
                      {builder.remainingLabel}
                    </span>
                  </div>
                ) : (
                  <div className="flex h-full items-center gap-1.5 px-3 text-[11px] font-semibold text-[#7AE0A6]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Available for immediate war prep or wall sink</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
