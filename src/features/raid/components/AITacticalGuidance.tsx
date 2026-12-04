import { CheckCircle2, Sparkles, Target, Zap } from 'lucide-react';
import type { RaidSessionData } from '@/features/raid/types/raid';

export interface AITacticalGuidanceProps {
  guidance: RaidSessionData['currentGuidance'];
}

export function AITacticalGuidance({ guidance }: AITacticalGuidanceProps) {
  return (
    <section
      aria-label="AI Tactical Guidance"
      className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#F06ACB]/60 bg-gradient-to-b from-[#481B59]/95 via-[#2D0D42]/96 to-[#1A0829]/98 p-4 shadow-[0_0_32px_-4px_rgba(240,106,203,0.35)] space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#F06ACB]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            AI Tactical Guidance
          </h2>
        </div>
        <span className="rounded-full border border-[#49B77A]/50 bg-[#49B77A]/20 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#7AE0A6] animate-pulse">
          {guidance.actionBadge}
        </span>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#B832D4]/40 bg-[#1F0A32]/90 p-3">
        <img
          src={guidance.avatarUrl}
          alt={guidance.agentName}
          className="h-12 w-12 shrink-0 rounded-xl border border-[#FFC247]/60 object-cover shadow-md"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs font-bold text-[#FFC247]">
            {guidance.agentName} Recommendation
          </p>
          <p className="text-sm font-extrabold text-[#F8F1FF] leading-snug">
            {guidance.actionText}
          </p>
          <p className="text-xs text-[#D3C0E6]">{guidance.strategicReason}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="inline-flex items-center gap-1 rounded-lg border border-[#49B77A]/40 bg-[#49B77A]/15 px-2.5 py-1 text-xs font-bold text-[#7AE0A6]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>High Value</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg border border-[#FFC247]/40 bg-[#FFC247]/15 px-2.5 py-1 text-xs font-bold text-[#FFC247]">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Maintains Funnel</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg border border-[#43C7D9]/40 bg-[#43C7D9]/15 px-2.5 py-1 text-xs font-bold text-[#43C7D9]">
          <Target className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Increases 3★ Chance ({guidance.successProbability})</span>
        </span>
      </div>
    </section>
  );
}
