import {
  BarChart3,
  CheckCircle2,
  Crown,
  Eye,
  RotateCcw,
  Star,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { FinalBattleRecommendation } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface FinalRecommendationCardProps {
  recommendation: FinalBattleRecommendation;
  approvalEnabled: boolean;
  onViewAttackPlan: () => void;
  onRequestRevision: () => void;
  onApprove: () => void;
  onReject: () => void;
}

export function FinalRecommendationCard({
  recommendation,
  approvalEnabled,
  onViewAttackPlan,
  onRequestRevision,
  onApprove,
  onReject,
}: FinalRecommendationCardProps) {
  const {
    strategyName,
    expectedStars,
    expectedResultLabel,
    confidencePct,
    riskLevel,
    approvalStatus,
  } = recommendation;

  return (
    <section
      aria-label="Final Recommendation"
      className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#FFC247]/70 bg-gradient-to-b from-[#42155D]/95 via-[#2B0E42]/96 to-[#1C082D]/98 shadow-[0_0_28px_-6px_rgba(255,194,71,0.35),0_0_24px_-6px_rgba(184,50,212,0.45)]"
    >
      {/* Header Strip */}
      <div className="flex items-center justify-between gap-2 border-b border-[#FFC247]/25 bg-gradient-to-r from-[#571A76]/85 via-[#43145C]/85 to-[#331049]/85 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#FFC247]/65 bg-[#321344] text-[#FFC247]">
            <Crown className="h-3.5 w-3.5 fill-[#FFC247]" aria-hidden="true" />
          </span>
          <h2 className="text-sm font-bold text-[#F8F1FF] sm:text-[15px]">
            Final Recommendation
          </h2>
        </div>

        <span
          title="Confidence and expected star counts are illustrative demonstration values"
          className="text-[10px] font-semibold text-[#FFC247]/85 whitespace-nowrap"
        >
          Mock Estimate
        </span>
      </div>

      {/* Main Content */}
      <div className="p-3 space-y-2.5">
        <h3 className="text-center font-body text-base font-extrabold tracking-tight text-[#F8F1FF] sm:text-lg">
          {strategyName}
        </h3>

        {/* 3-Metric Strip Matching Reference */}
        <div className="grid grid-cols-3 divide-x divide-[#F8F1FF]/12 rounded-xl border border-[#B832D4]/30 bg-[#1B092B]/65 py-2 text-center">
          {/* Expected Result */}
          <div className="flex flex-col items-center px-1.5">
            <Trophy className="h-4 w-4 text-[#FFC247] mb-1" aria-hidden="true" />
            <span className="text-[10.5px] font-medium text-[#D3C0E6]">
              Expected Result
            </span>
            <div className="mt-1 flex items-center justify-center gap-0.5">
              {[1, 2, 3].map((starIdx) => (
                <Star
                  key={starIdx}
                  className={cn(
                    'h-3.5 w-3.5',
                    starIdx <= expectedStars
                      ? 'fill-[#FFC247] text-[#FFC247]'
                      : 'text-[#6A4A88]'
                  )}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-0.5 text-[11px] font-bold text-[#F8F1FF]">
                {expectedResultLabel}
              </span>
            </div>
          </div>

          {/* Confidence */}
          <div className="flex flex-col items-center px-1.5">
            <Target className="h-4 w-4 text-[#E45C55] mb-1" aria-hidden="true" />
            <span className="text-[10.5px] font-medium text-[#D3C0E6]">
              Confidence
            </span>
            <span className="mt-0.5 text-base font-extrabold tabular-nums text-[#F8F1FF]">
              {confidencePct}%
            </span>
          </div>

          {/* Risk Level */}
          <div className="flex flex-col items-center px-1.5">
            <BarChart3 className="h-4 w-4 text-[#FF9E42] mb-1" aria-hidden="true" />
            <span className="text-[10.5px] font-medium text-[#D3C0E6]">
              Risk Level
            </span>
            <span
              className={cn(
                'mt-0.5 text-base font-extrabold',
                riskLevel === 'Low'
                  ? 'text-[#F8F1FF]'
                  : riskLevel === 'Moderate'
                    ? 'text-[#FFC247]'
                    : 'text-[#E45C55]'
              )}
            >
              {riskLevel}
            </span>
          </div>
        </div>

        {/* Approval State Status Strip if Decided */}
        {approvalStatus !== 'pending_review' ? (
          <div
            role="status"
            className={cn(
              'rounded-lg border px-2.5 py-1.5 text-center text-[11px] font-bold',
              approvalStatus === 'approved'
                ? 'border-[#49B77A]/50 bg-[#1B3B2B]/80 text-[#7AE0A6]'
                : approvalStatus === 'rejected'
                  ? 'border-[#E45C55]/50 bg-[#3B1722]/80 text-[#F69893]'
                  : 'border-[#FFC247]/50 bg-[#3A2715]/80 text-[#FFE28A]'
            )}
          >
            {approvalStatus === 'approved'
              ? 'Approved by Player — Ready for Execution'
              : approvalStatus === 'rejected'
                ? 'Rejected by Player'
                : 'Revision Requested — Update Config & Re-run'}
          </div>
        ) : null}

        {/* Human-in-the-Loop Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="purple"
            size="sm"
            onClick={onViewAttackPlan}
            className="h-8 text-[11px]"
          >
            <Eye className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
            <span>View Attack Plan</span>
          </Button>

          <Button
            variant="purple"
            size="sm"
            onClick={onRequestRevision}
            className="h-8 text-[11px]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#F06ACB]" aria-hidden="true" />
            <span>Request Revision</span>
          </Button>

          <Button
            variant="gold"
            size="sm"
            disabled={!approvalEnabled}
            onClick={onApprove}
            title={
              approvalEnabled
                ? 'Approve this attack recommendation'
                : 'Complete AI Analysis to unlock approval review'
            }
            className="h-8 text-[11px]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Approve Recommendation</span>
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={onReject}
            disabled={approvalStatus === 'rejected'}
            className="h-8 text-[11px]"
          >
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reject Recommendation</span>
          </Button>
        </div>

        {!approvalEnabled && approvalStatus === 'pending_review' ? (
          <p className="text-center text-[10.5px] font-medium text-[#B89FD4]">
            Click <strong className="text-[#FFC247]">Start AI Analysis →</strong> to reach Stage 4 Review and unlock approval.
          </p>
        ) : null}
      </div>
    </section>
  );
}
