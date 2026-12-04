import { Swords } from 'lucide-react';
import type { UpcomingWarSummary } from '@/features/dashboard/types/dashboard';

export interface UpcomingWarPanelProps {
  upcomingWar: UpcomingWarSummary;
}

export function UpcomingWarPanel({ upcomingWar }: UpcomingWarPanelProps) {
  const blocks = [
    { value: upcomingWar.days, label: 'Days' },
    { value: upcomingWar.hours, label: 'Hours' },
    { value: upcomingWar.mins, label: 'Mins' },
  ];

  return (
    <section
      aria-label="Upcoming War Countdown"
      className="flex h-full w-full items-center justify-between gap-3 rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 p-5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)]"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC247]/50 bg-[#481B59] text-[#FFC247]">
            <Swords className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            {upcomingWar.title}
          </h2>
        </div>

        <p className="mt-2 text-xs font-medium text-[#D3C0E6]">
          {upcomingWar.subtitle}
        </p>

        <div className="mt-3.5 grid grid-cols-3 gap-2">
          {blocks.map((block) => (
            <div
              key={block.label}
              className="flex flex-col items-center justify-center rounded-xl border border-[#F8F1FF]/10 bg-[#1B092B]/85 px-2 py-2.5"
            >
              <span className="text-xl font-extrabold tabular-nums text-[#F8F1FF] leading-none sm:text-2xl">
                {block.value}
              </span>
              <span className="mt-1 text-[11px] font-medium text-[#D3C0E6]">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <img
        src={upcomingWar.bannerUrl}
        alt="Royal war league banner"
        className="h-24 w-auto shrink-0 object-contain drop-shadow-[0_8px_16px_rgba(10,4,20,0.7)] sm:h-28"
      />
    </section>
  );
}
