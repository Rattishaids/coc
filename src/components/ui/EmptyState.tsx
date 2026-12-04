import * as React from 'react';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl cv-surface-royal border border-[#F8F1FF]/12 px-6 py-12 text-center',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC247]/35 bg-[#321344] text-[#FFC247]">
        {icon ?? <Compass className="h-6 w-6" aria-hidden="true" />}
      </div>
      <h3 className="mt-4 font-display text-lg text-[#F8F1FF]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#D3C0E6]">
        {description}
      </p>
      {actionLabel && onAction ? (
        <Button variant="gold" size="sm" className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
