import * as React from 'react';
import { computeWarCountdown } from '@/features/village/utils/villageMetrics';
import type { VillageWarAwareness } from '@/features/village/types/village';

export interface WarAwarenessCardProps {
  warAwareness: VillageWarAwareness;
}

export function WarAwarenessCard({ warAwareness }: WarAwarenessCardProps) {
  const [nowMs, setNowMs] = React.useState(() => Date.now());

  React.useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = computeWarCountdown(warAwareness.startsAtIso, nowMs);

  return (
    <section
      aria-label="War Awareness"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-2">
          <img
            src="/images/icons/crossed-swords.png"
            alt=""
            className="h-6 w-6 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            War Awareness
          </h2>
        </div>

        <span className="inline-flex items-center gap-1 rounded-md border border-[#FFC247]/40 bg-[#3B1D12]/80 px-2 py-0.5 text-[10px] font-bold text-[#FFC247]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#49B77A]"
          />
          <span>{warAwareness.statusLabel}</span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2.5 rounded-xl border border-[#B832D4]/30 bg-[#1F0A32]/85 px-2.5 py-2.5">
          <img
            src={warAwareness.shieldIconUrl}
            alt="Clan War Shield"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#D3C0E6] truncate">
              {warAwareness.eventTitle}
            </p>
            <p className="text-sm font-extrabold text-[#F8F1FF] leading-tight">
              {warAwareness.roundLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-[#B832D4]/30 bg-[#1F0A32]/85 px-2.5 py-2.5">
          <img
            src={warAwareness.calendarIconUrl}
            alt="War Schedule Calendar"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#D3C0E6] truncate">
              Starts In
            </p>
            <p className="text-base font-extrabold tabular-nums text-[#F8F1FF] leading-tight">
              {countdown.formatted}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
