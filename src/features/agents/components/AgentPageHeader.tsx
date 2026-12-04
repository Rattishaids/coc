import { AgentNavigationTabs } from '@/features/agents/components/AgentNavigationTabs';
import type { AgentCollaborationTabId } from '@/features/agents/types/agents';

export interface AgentPageHeaderProps {
  activeTab: AgentCollaborationTabId;
  onSelectTab: (tab: AgentCollaborationTabId) => void;
}

export function AgentPageHeader({
  activeTab,
  onSelectTab,
}: AgentPageHeaderProps) {
  return (
    <section
      aria-label="Agent Collaboration Header"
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

      {/* Title & 4-Tab Bar */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-2.5 px-4 pb-4 pt-16 sm:px-6 sm:pt-14 lg:flex-row lg:items-center lg:pl-[132px] lg:pr-[180px] lg:pt-11 lg:pb-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/images/agents/team-header-icon.png"
            alt=""
            className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(10,4,20,0.75)] sm:h-11"
          />
          <div className="min-w-0">
            <h1 className="font-display text-2xl tracking-wide text-[#F8F1FF] leading-tight sm:text-[30px] drop-shadow-[0_3px_10px_rgba(10,4,20,0.9)]">
              Agent Collaboration
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2D2F2] sm:text-[13px] drop-shadow-[0_2px_6px_rgba(10,4,20,0.9)]">
              Multi-agent teamwork for a verified and optimal strategy
            </p>
          </div>
        </div>

        <div className="max-w-full shrink-0">
          <AgentNavigationTabs activeTab={activeTab} onSelectTab={onSelectTab} />
        </div>
      </div>
    </section>
  );
}
