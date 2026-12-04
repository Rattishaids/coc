import { Coins, Droplets, Flame, Gem } from 'lucide-react';
import { cn } from '@/utils/cn';
import { formatCompactNumber } from '@/utils/formatters';

export type ResourceKind = 'gold' | 'elixir' | 'darkElixir' | 'gems';

const RESOURCE_CONFIG: Record<
  ResourceKind,
  {
    label: string;
    icon: typeof Coins;
    accentClass: string;
    borderClass: string;
  }
> = {
  gold: {
    label: 'Gold',
    icon: Coins,
    accentClass: 'text-[#FFC247]',
    borderClass: 'border-[#FFC247]/35',
  },
  elixir: {
    label: 'Elixir',
    icon: Droplets,
    accentClass: 'text-[#F06ACB]',
    borderClass: 'border-[#F06ACB]/35',
  },
  darkElixir: {
    label: 'Dark Elixir',
    icon: Flame,
    accentClass: 'text-[#A78BFA]',
    borderClass: 'border-[#A78BFA]/35',
  },
  gems: {
    label: 'Gems',
    icon: Gem,
    accentClass: 'text-[#49B77A]',
    borderClass: 'border-[#49B77A]/35',
  },
};

export interface ResourceDisplayProps {
  kind: ResourceKind;
  amount: number;
  capacity?: number;
  compact?: boolean;
  className?: string;
}

export function ResourceDisplay({
  kind,
  amount,
  capacity,
  compact = true,
  className,
}: ResourceDisplayProps) {
  const cfg = RESOURCE_CONFIG[kind];
  const Icon = cfg.icon;
  const formattedAmount = compact
    ? formatCompactNumber(amount)
    : amount.toLocaleString('en-US');

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border bg-[#270F38]/90 px-3 py-1.5',
        cfg.borderClass,
        className
      )}
    >
      <Icon className={cn('h-4 w-4 shrink-0', cfg.accentClass)} aria-hidden="true" />
      <div className="flex items-baseline gap-1.5 whitespace-nowrap">
        <span className="text-xs font-medium text-[#D3C0E6]">{cfg.label}</span>
        <span className="text-sm font-bold tabular-nums text-[#F8F1FF]">
          {formattedAmount}
        </span>
        {typeof capacity === 'number' && capacity > 0 ? (
          <span className="text-xs tabular-nums text-[#9F86BA]">
            / {formatCompactNumber(capacity)}
          </span>
        ) : null}
      </div>
    </div>
  );
}
