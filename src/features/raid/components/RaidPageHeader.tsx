import { ChevronDown } from 'lucide-react';
import type { RaidMode } from '@/features/raid/types/raid';

export interface RaidPageHeaderProps {
  currentMode: RaidMode;
  onChangeMode: (mode: RaidMode) => void;
}

const MODES: RaidMode[] = ['Replay Mode', 'Live Guidance', 'Practice Raid'];

export function RaidPageHeader({ currentMode, onChangeMode }: RaidPageHeaderProps) {
  return (
    <section
      aria-label="Live Raid Mode Header"
      className="relative overflow-hidden border-b border-[#B832D4]/30 bg-[#190D29]"
    >
      {/* Fantasy Castle Twilight Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/backgrounds/war-room-castle-bg.png"
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(184,50,212,0.34)_0%,rgba(72,27,89,0.42)_50%,rgba(25,13,41,0.88)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0E42]/20 via-[#1D0B2E]/55 to-[#190D29]" />
      </div>

      {/* Left Barbarian Character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-0 z-10 hidden md:block"
      >
        <img
          src="/images/characters/barbarian.png"
          alt=""
          className="h-[108px] w-auto object-contain object-bottom lg:h-[124px] drop-shadow-[0_10px_24px_rgba(10,4,20,0.85)]"
        />
      </div>

      {/* Right Archer Queen Character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 right-0 z-10 hidden md:block"
      >
        <img
          src="/images/characters/archer-queen.png"
          alt=""
          className="h-[105px] w-auto object-contain object-bottom lg:h-[120px] drop-shadow-[0_10px_24px_rgba(10,4,20,0.85)]"
        />
      </div>

      {/* Title & Replay Mode Dropdown */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-4 pb-5 pt-16 sm:px-6 sm:pt-14 lg:flex-row lg:items-center lg:pl-[132px] lg:pr-[168px] lg:pt-12 lg:pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FFC247]/50 bg-gradient-to-br from-[#481B59] to-[#2B0E42] shadow-lg">
            <img
              src="/images/icons/crossed-swords.png"
              alt=""
              className="h-6 w-6 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl tracking-wide text-[#F8F1FF] leading-tight sm:text-[30px] drop-shadow-[0_3px_10px_rgba(10,4,20,0.9)]">
              Live Raid Mode
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2D2F2] sm:text-[13px] drop-shadow-[0_2px_6px_rgba(10,4,20,0.9)]">
              Real-time AI guidance for smarter and higher success attacks.
            </p>
          </div>
        </div>

        {/* Replay Mode Selector Dropdown */}
        <div className="relative shrink-0">
          <select
            id="raid-mode-select"
            aria-label="Replay Mode"
            value={currentMode}
            onChange={(e) => onChangeMode(e.target.value as RaidMode)}
            className="appearance-none rounded-xl border border-[#FFC247]/60 bg-[#321344]/95 py-2 pl-4 pr-10 text-xs font-bold text-[#FFC247] shadow-[0_4px_16px_rgba(10,4,20,0.6)] transition-colors hover:border-[#F06ACB] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            {MODES.map((m) => (
              <option key={m} value={m} className="bg-[#190D29] text-[#F8F1FF]">
                {m}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFC247]"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
