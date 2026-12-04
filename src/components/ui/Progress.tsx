import * as React from 'react';
import { cn } from '@/utils/cn';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: 'gold' | 'magenta' | 'success' | 'cyan';
  label?: string;
}

const BAR_STYLES = {
  gold: 'bg-gradient-to-r from-[#FF9E42] to-[#FFC247]',
  magenta: 'bg-gradient-to-r from-[#B832D4] to-[#F06ACB]',
  success: 'bg-gradient-to-r from-[#3A9B64] to-[#49B77A]',
  cyan: 'bg-gradient-to-r from-[#2D9FB0] to-[#43C7D9]',
} as const;

export function Progress({
  value,
  max = 100,
  tone = 'gold',
  label,
  className,
  ...props
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className={cn('w-full space-y-1.5', className)} {...props}>
      {label ? (
        <div className="flex items-center justify-between text-xs font-medium text-[#D3C0E6]">
          <span>{label}</span>
          <span className="tabular-nums text-[#F8F1FF]">{pct}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={Math.round(value)}
        aria-label={label ?? 'Progress'}
        className="h-2.5 w-full overflow-hidden rounded-full border border-[#F8F1FF]/10 bg-[#190D29]/90"
      >
        <div
          className={cn('h-full rounded-full transition-all duration-300', BAR_STYLES[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
