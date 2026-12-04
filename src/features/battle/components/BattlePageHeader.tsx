import { BattleWorkflowStepper } from '@/features/battle/components/BattleWorkflowStepper';
import type { BattleWorkflowStage } from '@/features/battle/types/battle';

export interface BattlePageHeaderProps {
  currentStage: BattleWorkflowStage;
}

export function BattlePageHeader({ currentStage }: BattlePageHeaderProps) {
  return (
    <section
      aria-label="Battle Intelligence Header"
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

      {/* Centered-Left Heading + 4-Stage Stepper */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-2.5 px-4 pb-4 pt-14 sm:px-6 lg:flex-row lg:items-center lg:pl-[132px] lg:pr-[168px] lg:pt-12 lg:pb-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/images/icons/crossed-swords.png"
            alt=""
            className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(10,4,20,0.75)] sm:h-12 sm:w-12"
          />
          <div className="min-w-0">
            <h1 className="font-display text-2xl tracking-wide text-[#F8F1FF] leading-tight sm:text-[30px] drop-shadow-[0_3px_10px_rgba(10,4,20,0.9)]">
              Battle Intelligence
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2D2F2] sm:text-[13px] drop-shadow-[0_2px_6px_rgba(10,4,20,0.9)]">
              AI-powered enemy base analysis and attack strategy
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <BattleWorkflowStepper currentStage={currentStage} />
        </div>
      </div>
    </section>
  );
}
