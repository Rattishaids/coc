import { Shield } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  title = 'Preparing War Room',
  description = 'Synchronizing tactical modules and layout state.',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl cv-surface-royal border border-[#B832D4]/30 px-6 py-12 text-center',
        className
      )}
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFC247]/50 bg-[#321344] shadow-lg">
        <Shield className="h-7 w-7 text-[#FFC247] animate-pulse" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-display text-lg text-[#F8F1FF]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[#D3C0E6]">{description}</p>
    </div>
  );
}
