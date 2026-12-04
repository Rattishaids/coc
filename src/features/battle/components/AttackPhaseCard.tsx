import { CheckCircle2 } from 'lucide-react';
import type { AttackPhaseStep } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface AttackPhaseCardProps {
  phase: AttackPhaseStep;
  selected: boolean;
  onSelect: () => void;
}

export function AttackPhaseCard({
  phase,
  selected,
  onSelect,
}: AttackPhaseCardProps) {
  const isCompleted = phase.status === 'completed';
  const isActive = phase.status === 'active';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-150 cursor-pointer',
        selected || isActive
          ? 'border-[#F06ACB]/80 bg-gradient-to-br from-[#4D1B6E]/90 via-[#32124A]/95 to-[#200A31]/98 shadow-[0_0_20px_-4px_rgba(216,61,242,0.5)]'
          : 'border-[#B832D4]/35 bg-gradient-to-br from-[#34124C]/85 to-[#1E092F]/95 hover:border-[#FFC247]/55 hover:bg-[#3F165D]/85'
      )}
    >
      {/* Circular Gold-Framed Artwork */}
      <div className="relative shrink-0">
        <img
          src={phase.artworkUrl}
          alt={phase.title}
          className="h-14 w-14 rounded-full border-2 border-[#FFC247]/75 object-cover shadow-[0_4px_12px_rgba(10,4,20,0.75)] transition-transform duration-150 group-hover:scale-105"
        />
        {isCompleted ? (
          <span
            aria-label="Phase completed"
            className="absolute -bottom-0.5 -right-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#190D29] bg-[#49B77A] text-[#0D2317]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      {/* Phase Details */}
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFD46B] to-[#FF9E42] text-[11px] font-extrabold tabular-nums text-[#190D29]">
            {phase.phaseNumber}
          </span>
          <span className="text-xs font-extrabold text-[#F8F1FF] sm:text-sm whitespace-nowrap">
            {phase.title}
          </span>
        </div>

        <p className="text-[11px] font-bold tabular-nums text-[#FFC247] leading-tight">
          {phase.timing}
        </p>

        <p className="text-[11px] leading-snug text-[#D3C0E6] line-clamp-2">
          {phase.instruction}
        </p>
      </div>
    </button>
  );
}
