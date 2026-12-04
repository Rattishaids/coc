import { Check, ChevronDown, ChevronRight, Sparkles, X } from 'lucide-react';
import type { VillageAIRecommendation } from '@/features/village/types/village';
import { cn } from '@/utils/cn';

export interface AIRecommendationsPanelProps {
  recommendations: VillageAIRecommendation[];
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  onReview: (id: string, status: 'accepted' | 'dismissed') => void;
}

export function AIRecommendationsPanel({
  recommendations,
  expandedIds,
  onToggleExpand,
  onReview,
}: AIRecommendationsPanelProps) {
  return (
    <section
      aria-label="AI Recommendations"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC247]/55 bg-[#481B59] text-[#FFC247]">
            <Sparkles className="h-4 w-4 fill-[#FFC247]" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            AI Recommendations
          </h2>
        </div>

        <span
          title="Demonstration recommendations from structured mock data"
          className="rounded-md border border-[#A78BFA]/35 bg-[#321344]/85 px-2 py-0.5 text-[10px] font-semibold text-[#C7B5FD] whitespace-nowrap"
        >
          Mock Demo
        </span>
      </div>

      <div className="space-y-1.5">
        {recommendations.map((rec) => {
          const isExpanded = expandedIds.includes(rec.id);
          return (
            <div
              key={rec.id}
              className={cn(
                'rounded-xl border transition-colors',
                isExpanded
                  ? 'border-[#F06ACB]/60 bg-[#2C1042]/95'
                  : 'border-[#B832D4]/25 bg-[#1F0A32]/75 hover:border-[#F06ACB]/45'
              )}
            >
              <button
                type="button"
                onClick={() => onToggleExpand(rec.id)}
                aria-expanded={isExpanded}
                className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full shadow-md',
                    rec.reviewStatus === 'dismissed'
                      ? 'bg-[#6A4A88] text-[#F8F1FF]'
                      : 'bg-gradient-to-b from-[#66DA91] to-[#39A968] text-[#F8F1FF]'
                  )}
                >
                  {rec.reviewStatus === 'dismissed' ? (
                    <X className="h-4 w-4 stroke-[3]" />
                  ) : (
                    <Check className="h-4 w-4 stroke-[3]" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#F8F1FF] sm:text-[13px] truncate">
                    {rec.title}
                  </p>
                  <p className="text-[11px] leading-snug text-[#D3C0E6] line-clamp-1">
                    {rec.shortReason}
                  </p>
                </div>

                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#FFC247]" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#D3C0E6]" aria-hidden="true" />
                )}
              </button>

              {isExpanded ? (
                <div className="border-t border-[#F8F1FF]/10 px-3 pb-2.5 pt-2 text-[11px] text-[#D3C0E6] space-y-2">
                  <ul className="list-disc pl-4 space-y-1">
                    {rec.details.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <span className="text-[10px] font-semibold text-[#A78BFA]">
                      Category: {rec.impactCategory} ·{' '}
                      {rec.reviewStatus === 'accepted'
                        ? 'Accepted in plan'
                        : rec.reviewStatus === 'dismissed'
                          ? 'Dismissed'
                          : 'Awaiting player review'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onReview(rec.id, 'accepted')}
                        className="rounded-lg border border-[#49B77A]/60 bg-[#1B3A2C] px-2.5 py-1 text-[10.5px] font-bold text-[#7AE0A6] hover:bg-[#234B39] cursor-pointer"
                      >
                        Accept Plan
                      </button>
                      <button
                        type="button"
                        onClick={() => onReview(rec.id, 'dismissed')}
                        className="rounded-lg border border-[#F8F1FF]/20 bg-[#2A0E42] px-2.5 py-1 text-[10.5px] font-bold text-[#D3C0E6] hover:bg-[#3B1554] cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
