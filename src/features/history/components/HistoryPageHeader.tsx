import type { HistoryTabId } from '@/features/history/types/history';
import { cn } from '@/utils/cn';

export interface HistoryPageHeaderProps {
  activeTab: HistoryTabId;
  onSelectTab: (tab: HistoryTabId) => void;
}

const TABS: HistoryTabId[] = ['Attack History', 'Strategy Memory', 'Agent Memory', 'Insights'];

export function HistoryPageHeader({ activeTab, onSelectTab }: HistoryPageHeaderProps) {
  return (
    <section
      aria-label="History & Memory Header"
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

      {/* Title & 4 Navigation Tabs */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-4 pb-5 pt-16 sm:px-6 sm:pt-14 lg:flex-row lg:items-center lg:pl-[132px] lg:pr-[168px] lg:pt-12 lg:pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FFC247]/50 bg-gradient-to-br from-[#481B59] to-[#2B0E42] shadow-lg">
            <img
              src="/images/village/calendar-icon.png"
              alt=""
              className="h-6 w-6 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl tracking-wide text-[#F8F1FF] leading-tight sm:text-[30px] drop-shadow-[0_3px_10px_rgba(10,4,20,0.9)]">
              History & Memory
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2D2F2] sm:text-[13px] drop-shadow-[0_2px_6px_rgba(10,4,20,0.9)]">
              Past attacks, strategies and agent memory for smarter future decisions.
            </p>
          </div>
        </div>

        {/* 4 Navigation Tabs */}
        <div role="tablist" aria-label="History & Memory sections" className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#B832D4]/45 bg-[#1B092B]/85 p-1.5 shadow-lg backdrop-blur-md">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab)}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer',
                  isActive
                    ? 'bg-gradient-to-r from-[#B832D4] to-[#F06ACB] text-[#F8F1FF] shadow-[0_0_14px_rgba(184,50,212,0.5)]'
                    : 'text-[#D3C0E6] hover:text-[#F8F1FF] hover:bg-[#2A0E42]'
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
