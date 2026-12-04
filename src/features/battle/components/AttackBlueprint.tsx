import * as React from 'react';
import { ChevronRight, ScrollText } from 'lucide-react';
import { AttackPhaseCard } from '@/features/battle/components/AttackPhaseCard';
import type { AttackPhaseStep } from '@/features/battle/types/battle';

export interface AttackBlueprintProps {
  phases: AttackPhaseStep[];
  selectedPhaseId: string;
  onSelectPhase: (phaseId: string) => void;
}

export function AttackBlueprint({
  phases,
  selectedPhaseId,
  onSelectPhase,
}: AttackBlueprintProps) {
  return (
    <section
      aria-label="Attack Blueprint — Step by Step Execution"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/92 via-[#260C3A]/95 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC247]/55 bg-[#481B59] text-[#FFC247]">
            <ScrollText className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Attack Blueprint — Step by Step Execution
          </h2>
        </div>

        <span className="text-[11px] font-medium text-[#B89FD4]">
          Click any phase to focus layer & update completion
        </span>
      </div>

      {/* 5 Connected Execution Cards with Directional Connectors on Desktop */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-1.5">
        {phases.map((phase, idx) => (
          <React.Fragment key={phase.id}>
            <AttackPhaseCard
              phase={phase}
              selected={selectedPhaseId === phase.id}
              onSelect={() => onSelectPhase(phase.id)}
            />
            {idx < phases.length - 1 ? (
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center justify-center px-0.5 text-[#D3C0E6]"
              >
                <ChevronRight className="h-5 w-5 stroke-[2.5]" />
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
