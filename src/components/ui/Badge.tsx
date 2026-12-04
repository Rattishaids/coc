import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 border',
  {
    variants: {
      tone: {
        gold: 'bg-[#FFC247]/15 text-[#FFC247] border-[#FFC247]/40',
        success: 'bg-[#49B77A]/15 text-[#7AE0A6] border-[#49B77A]/40',
        critical: 'bg-[#E45C55]/15 text-[#F69893] border-[#E45C55]/45',
        warning: 'bg-[#E6A84C]/15 text-[#F5C77B] border-[#E6A84C]/45',
        cyan: 'bg-[#43C7D9]/15 text-[#7DE2EF] border-[#43C7D9]/40',
        purple: 'bg-[#A78BFA]/15 text-[#C7B5FD] border-[#A78BFA]/40',
      },
    },
    defaultVariants: {
      tone: 'gold',
    },
  }
);

const TONE_ICONS = {
  gold: Sparkles,
  success: CheckCircle2,
  critical: ShieldAlert,
  warning: AlertTriangle,
  cyan: Info,
  purple: Info,
} as const;

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  showIcon?: boolean;
}

export function Badge({
  className,
  tone = 'gold',
  showIcon = true,
  children,
  ...props
}: BadgeProps) {
  const Icon = TONE_ICONS[tone ?? 'gold'];
  return (
    <span className={cn(badgeVariants({ tone, className }))} {...props}>
      {showIcon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
