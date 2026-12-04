import * as React from 'react';
import { GameIcon } from '@/components/shared/GameIcon';
import { cn } from '@/utils/cn';
import type { RouteMeta } from '@/utils/workflow';

export interface PageHeaderProps {
  title: string;
  subtitle: string;
  iconName: RouteMeta['iconName'];
  eyebrow?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  iconName,
  eyebrow,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'flex flex-col gap-4 border-b border-[#FFC247]/20 pb-6 md:flex-row md:items-center md:justify-between',
        className
      )}
    >
      <div className="flex items-start gap-4">
        <GameIcon name={iconName} active size="lg" className="mt-0.5" />
        <div className="space-y-1">
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-wider text-[#FFC247]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-2xl tracking-wide text-[#F8F1FF] sm:text-3xl cv-gold-text-shadow [text-wrap:balance]">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#D3C0E6]">
            {subtitle}
          </p>
        </div>
      </div>

      {actions ? (
        <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>
      ) : null}
    </section>
  );
}
