import { Plus } from 'lucide-react';
import type { VillageBuilderSlot } from '@/features/village/types/village';
import { cn } from '@/utils/cn';

export interface BuilderCardProps {
  builder: VillageBuilderSlot;
  selected: boolean;
  onSelect: () => void;
}

export function BuilderCard({ builder, selected, onSelect }: BuilderCardProps) {
  const isBusy = builder.status === 'Busy';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'flex flex-col items-center justify-between rounded-xl border px-2 py-2.5 text-center transition-all duration-150 cursor-pointer',
        selected
          ? 'border-[#FFC247] bg-[#481B59]/90 shadow-[0_0_16px_rgba(255,194,71,0.35)]'
          : 'border-[#B832D4]/35 bg-[#1E0A30]/85 hover:border-[#F06ACB]/65 hover:bg-[#2F1147]/90'
      )}
    >
      {isBusy ? (
        <img
          src={builder.portraitUrl}
          alt={builder.name}
          className="h-10 w-10 rounded-lg border border-[#F8F1FF]/25 object-cover shadow-md"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#66DA91] to-[#39A968] text-[#F8F1FF] shadow-[0_4px_12px_rgba(73,183,122,0.45)]"
        >
          <Plus className="h-5 w-5 stroke-[3]" />
        </span>
      )}

      <div className="mt-1.5 space-y-0.5 min-w-0 w-full">
        <p className="text-xs font-extrabold text-[#F8F1FF] truncate">
          {builder.name}
        </p>
        {isBusy ? (
          <>
            <p className="text-[10.5px] font-medium text-[#D3C0E6] truncate">
              {builder.assignedName}
            </p>
            <p className="inline-block border-b border-[#49B77A]/70 pb-0.5 text-[11px] font-bold tabular-nums text-[#7AE0A6]">
              {builder.remainingLabel}
            </p>
          </>
        ) : (
          <p className="text-[11px] font-semibold text-[#D3C0E6]">
            Available
          </p>
        )}
      </div>
    </button>
  );
}
