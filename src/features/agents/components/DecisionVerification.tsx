import { AlertTriangle, CheckCircle2, ChevronDown, ShieldCheck, XCircle } from 'lucide-react';
import { ConfidenceRing } from '@/features/agents/components/ConfidenceRing';
import type {
  DecisionVerificationCheck,
  DecisionVerificationSummary,
} from '@/features/agents/types/agents';
import { cn } from '@/utils/cn';

function CheckToneIcon({ tone }: { tone: DecisionVerificationCheck['tone'] }) {
  if (tone === 'passed') {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-[#49B77A]" aria-hidden="true" />;
  }
  if (tone === 'warning') {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-[#E6A84C]" aria-hidden="true" />;
  }
  return <XCircle className="h-4 w-4 shrink-0 text-[#E45C55]" aria-hidden="true" />;
}

function getResultColorClass(tone: DecisionVerificationCheck['tone']): string {
  if (tone === 'passed') return 'text-[#7AE0A6]';
  if (tone === 'warning') return 'text-[#FFC247]';
  return 'text-[#F28C87]';
}

export interface DecisionVerificationProps {
  verification: DecisionVerificationSummary;
  expandedCheckIds: string[];
  onToggleCheckExpand: (id: string) => void;
}

export function DecisionVerification({
  verification,
  expandedCheckIds,
  onToggleCheckExpand,
}: DecisionVerificationProps) {
  return (
    <section
      aria-label="Decision Verification"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)]"
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#FFC247]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Decision Verification
          </h2>
        </div>

        {verification.isMock ? (
          <span className="rounded border border-[#A78BFA]/35 bg-[#2A0E42]/90 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#C7B5FD]">
            Mock Data
          </span>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3.5">
        <ConfidenceRing
          confidencePct={verification.confidencePct}
          sourceLabel={verification.confidenceSourceLabel}
        />

        <div className="w-full min-w-0 flex-1 space-y-1.5">
          {verification.checks.map((check) => {
            const expanded = expandedCheckIds.includes(check.id);
            return (
              <div
                key={check.id}
                className="rounded-lg border border-[#B832D4]/25 bg-[#200A32]/85 transition-colors hover:border-[#F06ACB]/45"
              >
                <button
                  type="button"
                  onClick={() => onToggleCheckExpand(check.id)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-2 px-2 py-1.5 text-left text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <CheckToneIcon tone={check.tone} />
                    <span className="truncate font-semibold text-[#F1E6FC]">
                      {check.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className={cn(
                        'font-extrabold',
                        getResultColorClass(check.tone)
                      )}
                    >
                      {check.resultLabel}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-3 w-3 text-[#B89FD4] transition-transform',
                        expanded && 'rotate-180 text-[#FFC247]'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {expanded ? (
                  <div className="border-t border-[#F8F1FF]/10 px-2.5 py-1.5 text-[10.5px] text-[#D7C4EB] space-y-0.5">
                    <p>{check.explanation}</p>
                    {check.evidenceRef ? (
                      <p className="font-semibold text-[#FFC247]">
                        Evidence: {check.evidenceRef}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
