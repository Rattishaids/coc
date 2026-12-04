import { Crown, FileText, ShieldAlert, Star, Target, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type {
  AgentFinalRecommendation,
  HumanDecisionState,
  SpecializedAgent,
} from '@/features/agents/types/agents';
import { canShowFinalApprovedBadge } from '@/features/agents/utils/agentWorkflow';

export interface FinalRecommendationProps {
  recommendation: AgentFinalRecommendation;
  agents: SpecializedAgent[];
  humanDecision: HumanDecisionState;
  reportOpen: boolean;
  onOpenReport: (open: boolean) => void;
}

export function FinalRecommendation({
  recommendation,
  agents,
  humanDecision,
  reportOpen,
  onOpenReport,
}: FinalRecommendationProps) {
  const showApproved = canShowFinalApprovedBadge(agents, humanDecision);

  return (
    <section
      aria-label="Final Recommendation"
      className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#FFC247]/85 bg-gradient-to-b from-[#49195E]/95 via-[#321048]/96 to-[#210A33]/98 p-3 shadow-[0_0_30px_-4px_rgba(255,194,71,0.45),0_0_24px_-6px_rgba(184,50,212,0.6)]"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Crown className="h-5 w-5 shrink-0 text-[#FFC247]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Final Recommendation
          </h2>
        </div>

        {showApproved ? (
          <span className="rounded-md border border-[#7AE0A6]/60 bg-[#35945F] px-2 py-0.5 text-[10.5px] font-extrabold text-[#F8F1FF]">
            Approved
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onOpenReport(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#FFC247]/45 bg-[#2A0E42]/85 px-2 py-0.5 text-[10.5px] font-bold text-[#FFC247] hover:bg-[#3B1554] cursor-pointer"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>View Full Report</span>
          </button>
        )}
      </div>

      {/* Main Recommended Strategy Title */}
      <div className="py-1.5 text-center">
        <p className="text-xl font-extrabold tracking-tight text-[#F8F1FF] sm:text-[22px]">
          {recommendation.title}
        </p>
        {showApproved ? (
          <button
            type="button"
            onClick={() => onOpenReport(true)}
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC247] hover:underline cursor-pointer"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>View Full Report</span>
          </button>
        ) : null}
      </div>

      {/* 3 Metric Columns */}
      <div className="grid grid-cols-3 divide-x divide-[#F8F1FF]/15 pt-1 text-center">
        <div className="px-1.5">
          <Trophy
            className="mx-auto h-4.5 w-4.5 text-[#FFC247]"
            aria-hidden="true"
          />
          <p className="mt-1 text-[10.5px] font-semibold text-[#D7C4EB]">
            Expected Result
          </p>
          <div className="mt-0.5 flex items-center justify-center gap-0.5">
            {Array.from({ length: recommendation.expectedStars }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-[#FFC247] text-[#FFC247]"
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="text-[10px] font-bold text-[#F8F1FF]">(Illustrative)</p>
        </div>

        <div className="px-1.5">
          <Target
            className="mx-auto h-4.5 w-4.5 text-[#F06ACB]"
            aria-hidden="true"
          />
          <p className="mt-1 text-[10.5px] font-semibold text-[#D7C4EB]">
            Confidence
          </p>
          <p className="mt-0.5 text-lg font-extrabold tabular-nums text-[#F8F1FF] leading-tight">
            {recommendation.confidencePct}%
          </p>
          <p className="text-[9.5px] text-[#B89FD4]">(Illustrative)</p>
        </div>

        <div className="px-1.5">
          <ShieldAlert
            className="mx-auto h-4.5 w-4.5 text-[#FF9E42]"
            aria-hidden="true"
          />
          <p className="mt-1 text-[10.5px] font-semibold text-[#D7C4EB]">
            Risk Level
          </p>
          <p className="mt-0.5 text-lg font-extrabold text-[#F8F1FF] leading-tight">
            {recommendation.riskLevel}
          </p>
          <p className="text-[9.5px] text-[#B89FD4]">(Illustrative)</p>
        </div>
      </div>

      {/* Full Report Modal */}
      <Modal
        open={reportOpen}
        onOpenChange={onOpenReport}
        title={`${recommendation.title} — Full Collaboration Report`}
        description="Consolidated multi-agent report prepared for human review (Mock Demonstration Data)."
        footer={
          <Button variant="gold" onClick={() => onOpenReport(false)}>
            Close Report
          </Button>
        }
      >
        <div className="space-y-3 text-xs text-[#E2D2F2]">
          <p className="leading-relaxed">{recommendation.executiveSummary}</p>
          <div className="rounded-xl border border-[#B832D4]/40 bg-[#1B092B]/85 p-3 space-y-1.5">
            <p className="font-bold text-[#FFC247]">Execution Blueprint Steps</p>
            <ul className="space-y-1 list-disc pl-4">
              {recommendation.keySteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
          <p className="text-[11px] font-semibold text-[#C7B5FD]">
            Current Human Review Status: {humanDecision} ·{' '}
            {recommendation.isMock ? 'Illustrative Mock Output' : 'Live Run'}
          </p>
        </div>
      </Modal>
    </section>
  );
}
