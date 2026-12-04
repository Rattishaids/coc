import { useNavigate } from 'react-router-dom';
import { Castle, ChevronRight, Crown, Swords } from 'lucide-react';
import type { RecommendationItem } from '@/features/dashboard/types/dashboard';
import { cn } from '@/utils/cn';

export interface RecentRecommendationsPanelProps {
  recommendations: RecommendationItem[];
}

export function RecentRecommendationsPanel({
  recommendations,
}: RecentRecommendationsPanelProps) {
  const navigate = useNavigate();

  return (
    <section
      aria-label="Recent Recommendations"
      className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 p-5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)]"
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#FFC247]/50 bg-[#481B59] text-[#FFC247]">
          <Crown className="h-4 w-4 fill-[#FFC247]" aria-hidden="true" />
        </span>
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Recent Recommendations
        </h2>
      </div>

      <div className="mt-4 space-y-2.5">
        {recommendations.map((rec) => {
          const isApproved = rec.status === 'Approved';
          const Icon = rec.iconKind === 'swords' ? Swords : Castle;

          return (
            <button
              key={rec.id}
              type="button"
              onClick={() => navigate(rec.targetRoute)}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#F8F1FF]/10 bg-[#1B092B]/75 px-3.5 py-2.5 text-left transition-all duration-150 hover:border-[#FFC247]/55 hover:bg-[#3B1554]/85 cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className="h-4 w-4 shrink-0 text-[#FFC247]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-[#F8F1FF] truncate sm:text-sm">
                  {rec.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={cn(
                    'inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap',
                    isApproved
                      ? 'bg-[#49B77A] text-[#0E2418]'
                      : 'bg-[#FFC247] text-[#190D29]'
                  )}
                >
                  {rec.status}
                </span>
                <ChevronRight
                  className="h-4 w-4 text-[#D3C0E6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#FFC247]"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
