import { ChevronDown, ChevronRight } from 'lucide-react';
import { formatPlanningResourceAmount } from '@/features/village/utils/villageMetrics';
import type { VillageUpgradeItem } from '@/features/village/types/village';
import { cn } from '@/utils/cn';

export interface UpgradeCardProps {
  upgrade: VillageUpgradeItem;
  expanded: boolean;
  onToggleExpand: () => void;
}

export function UpgradeCard({
  upgrade,
  expanded,
  onToggleExpand,
}: UpgradeCardProps) {
  const priorityClasses =
    upgrade.priority === 'High'
      ? 'bg-gradient-to-r from-[#E45C55] to-[#D6423B] text-[#F8F1FF]'
      : upgrade.priority === 'Medium'
        ? 'bg-gradient-to-r from-[#F09A3E] to-[#DF7A26] text-[#190D29]'
        : 'bg-[#3C1A59] text-[#D3C0E6]';

  const resourceLabel =
    upgrade.costResource === 'gold'
      ? 'Gold'
      : upgrade.costResource === 'elixir'
        ? 'Elixir'
        : 'Dark Elixir';

  return (
    <div
      className={cn(
        'rounded-xl border transition-colors',
        expanded
          ? 'border-[#F06ACB]/60 bg-[#2C1042]/95'
          : 'border-[#B832D4]/25 bg-[#1F0A32]/75 hover:border-[#F06ACB]/45'
      )}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left cursor-pointer"
      >
        <img
          src={upgrade.iconUrl}
          alt={upgrade.name}
          className="h-11 w-11 shrink-0 rounded-full border border-[#FFC247]/55 object-cover shadow-md"
        />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#F8F1FF] sm:text-[13px] truncate">
            {upgrade.name}
          </p>
          <p className="text-[11px] font-semibold text-[#D3C0E6] tabular-nums">
            Lv. {upgrade.currentLevel} → {upgrade.targetLevel}
          </p>
        </div>

        <span className="text-xs font-bold tabular-nums text-[#E2D2F2] whitespace-nowrap">
          {upgrade.durationLabel}
        </span>

        <span
          className={cn(
            'inline-flex min-w-[54px] items-center justify-center rounded-md px-2 py-0.5 text-[10.5px] font-extrabold whitespace-nowrap',
            priorityClasses
          )}
        >
          {upgrade.priority}
        </span>

        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#FFC247]" aria-hidden="true" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#B89FD4]" aria-hidden="true" />
        )}
      </button>

      {expanded ? (
        <div className="border-t border-[#F8F1FF]/10 px-3 pb-2.5 pt-2 text-[11px] text-[#D3C0E6] space-y-1">
          <p className="font-semibold text-[#FFC247]">
            Cost: {formatPlanningResourceAmount(upgrade.costAmount)} {resourceLabel} ·{' '}
            {upgrade.warImpactNote}
          </p>
          <ul className="list-disc pl-4 space-y-0.5">
            {upgrade.details.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
