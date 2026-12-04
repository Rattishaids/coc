import { CheckCircle2, History } from 'lucide-react';
import type { GuidanceHistoryItem } from '@/features/raid/types/raid';

export interface GuidanceHistoryProps {
  history: GuidanceHistoryItem[];
}

export function GuidanceHistory({ history }: GuidanceHistoryProps) {
  return (
    <section
      aria-label="Guidance History"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2">
        <History className="h-5 w-5 text-[#43C7D9]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Guidance History
        </h2>
      </div>

      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-2 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/85 p-3 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-bold tabular-nums text-[#FFC247] shrink-0">
                {item.timestamp}
              </span>
              <span className="text-xs font-semibold text-[#F8F1FF] truncate">
                {item.instruction}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 self-start sm:self-center rounded-lg border border-[#49B77A]/40 bg-[#49B77A]/15 px-2.5 py-1 text-[11px] font-extrabold text-[#7AE0A6] shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.status}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
