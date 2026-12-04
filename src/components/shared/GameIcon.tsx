import {
  Castle,
  Flame,
  ScrollText,
  Shield,
  SlidersHorizontal,
  Swords,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import type { RouteMeta } from '@/utils/workflow';

const ICON_MAP: Record<RouteMeta['iconName'], LucideIcon> = {
  castle: Castle,
  swords: Swords,
  shield: Shield,
  users: Users,
  flame: Flame,
  scroll: ScrollText,
  sliders: SlidersHorizontal,
};

export interface GameIconProps {
  name: RouteMeta['iconName'];
  active?: boolean;
  size?: 'sm' | 'md' | 'lg';
  bare?: boolean;
  className?: string;
}

const CONTAINER_SIZES = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-12 w-12 rounded-xl',
} as const;

const ICON_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
} as const;

export function GameIcon({
  name,
  active = false,
  size = 'md',
  bare = false,
  className,
}: GameIconProps) {
  const Icon = ICON_MAP[name];

  if (bare) {
    return (
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center transition-transform duration-150',
          size === 'sm' ? 'h-6 w-6' : size === 'md' ? 'h-8 w-8' : 'h-10 w-10',
          active
            ? 'text-[#FFE27A] drop-shadow-[0_2px_8px_rgba(255,194,71,0.65)]'
            : 'text-[#FFC247] drop-shadow-[0_2px_6px_rgba(10,4,20,0.65)]',
          className
        )}
      >
        <Icon className={size === 'sm' ? 'h-5 w-5' : ICON_SIZES[size]} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center border transition-all duration-150',
        CONTAINER_SIZES[size],
        active
          ? 'border-[#FFC247]/80 bg-gradient-to-b from-[#FFC247]/25 to-[#B832D4]/30 text-[#FFC247] shadow-[0_0_14px_rgba(255,194,71,0.28)]'
          : 'border-[#FFC247]/30 bg-[#321344]/90 text-[#FFC247]/90',
        className
      )}
    >
      <Icon className={ICON_SIZES[size]} aria-hidden="true" />
    </span>
  );
}
