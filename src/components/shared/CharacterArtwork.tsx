import * as React from 'react';
import { Crown } from 'lucide-react';
import { cn } from '@/utils/cn';

export type CharacterKey = 'commander' | 'archerQueen' | 'emblem';

const CHARACTER_ASSETS: Record<
  CharacterKey,
  { src: string; alt: string; label: string }
> = {
  commander: {
    src: '/images/characters/player-avatar.webp',
    alt: 'Sanjay24 Barbarian commander avatar',
    label: 'Clan Commander',
  },
  archerQueen: {
    src: '/images/characters/archer-queen.webp',
    alt: 'Royal Archer Queen character illustration',
    label: 'Archer Queen',
  },
  emblem: {
    src: '/images/icons/clanvyre-emblem.webp',
    alt: 'CLANVYRE golden shield and crown crest',
    label: 'CLANVYRE Crest',
  },
};

export interface CharacterArtworkProps {
  character: CharacterKey;
  size?: 'sm' | 'md' | 'lg';
  framed?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-10 w-10 rounded-xl',
  md: 'h-16 w-16 rounded-2xl',
  lg: 'h-28 w-28 rounded-2xl',
} as const;

export function CharacterArtwork({
  character,
  size = 'md',
  framed = true,
  className,
}: CharacterArtworkProps) {
  const [hasError, setHasError] = React.useState(false);
  const asset = CHARACTER_ASSETS[character];

  return (
    <div
      className={cn(
        'relative overflow-hidden shrink-0 bg-gradient-to-br from-[#481B59] via-[#321344] to-[#190D29]',
        framed && 'border-2 border-[#FFC247]/60 shadow-[0_4px_16px_rgba(255,194,71,0.2)]',
        SIZE_CLASSES[size],
        className
      )}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-label={asset.label}
          className="flex h-full w-full items-center justify-center text-[#FFC247]"
        >
          <Crown className="h-1/2 w-1/2" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
