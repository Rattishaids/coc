import { AlertOctagon, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Unable to Reach War Room Service',
  description = 'An unexpected error prevented this module from loading. You can retry or switch to mock development mode.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-[#E45C55]/45 bg-[#321344]/90 px-6 py-12 text-center shadow-lg',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E45C55]/50 bg-[#E45C55]/15 text-[#F69893]">
        <AlertOctagon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-display text-lg text-[#F8F1FF]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#D3C0E6]">
        {description}
      </p>
      {onRetry ? (
        <Button variant="purple" size="sm" className="mt-5" onClick={onRetry}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Retry Request
        </Button>
      ) : null}
    </div>
  );
}
