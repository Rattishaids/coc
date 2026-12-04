import * as React from 'react';
import { Check, Pause, Play, RefreshCw, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type {
  HumanApprovalAction,
  HumanDecisionState,
} from '@/features/agents/types/agents';
import { validateDecisionFeedback } from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

export interface HumanApprovalPanelProps {
  humanDecision: HumanDecisionState;
  humanDecisionNote?: string;
  workflowPaused: boolean;
  isSubmitting: boolean;
  isMockData: boolean;
  onSubmitDecision: (payload: {
    action: HumanApprovalAction;
    note?: string;
  }) => Promise<unknown>;
}

export function HumanApprovalPanel({
  humanDecision,
  humanDecisionNote,
  workflowPaused,
  isSubmitting,
  isMockData,
  onSubmitDecision,
}: HumanApprovalPanelProps) {
  const [revisionOpen, setRevisionOpen] = React.useState(false);
  const [revisionNote, setRevisionNote] = React.useState('');
  const [revisionError, setRevisionError] = React.useState<string | null>(null);

  const [rejectOpen, setRejectOpen] = React.useState(false);
  const [rejectReason, setRejectReason] = React.useState('');
  const [rejectError, setRejectError] = React.useState<string | null>(null);

  const handleRevisionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateDecisionFeedback(revisionNote);
    if (!check.valid) {
      setRevisionError(check.error ?? 'Please enter revision notes.');
      return;
    }
    setRevisionError(null);
    await onSubmitDecision({ action: 'revision', note: revisionNote.trim() });
    setRevisionNote('');
    setRevisionOpen(false);
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateDecisionFeedback(rejectReason);
    if (!check.valid) {
      setRejectError(check.error ?? 'Rejection reason is required.');
      return;
    }
    setRejectError(null);
    await onSubmitDecision({ action: 'reject', note: rejectReason.trim() });
    setRejectReason('');
    setRejectOpen(false);
  };

  return (
    <section
      aria-label="Human Approval"
      className="rounded-2xl border border-[#B832D4]/55 bg-gradient-to-r from-[#34124C]/95 via-[#280D3E]/96 to-[#210A33]/98 px-4 py-2.5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.85)]"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3 min-w-0">
          <img
            src="/images/agents/team-header-icon.png"
            alt=""
            className="mt-0.5 h-8 w-auto shrink-0 object-contain"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
                Human Approval
              </h2>
              <span
                role="status"
                className={cn(
                  'rounded-full border px-2 py-0.5 text-[10.5px] font-bold',
                  humanDecision === 'Approved'
                    ? 'border-[#7AE0A6]/60 bg-[#35945F]/90 text-[#F8F1FF]'
                    : humanDecision === 'Needs Revision'
                      ? 'border-[#FFC247]/60 bg-[#9C6526]/85 text-[#FFF4D6]'
                      : humanDecision === 'Rejected'
                        ? 'border-[#F28C87]/60 bg-[#B33A36]/90 text-[#F8F1FF]'
                        : humanDecision === 'Paused'
                          ? 'border-[#A78BFA]/60 bg-[#3A1E57] text-[#E6DAFF]'
                          : 'border-[#B832D4]/45 bg-[#2A0E42] text-[#D7C4EB]'
                )}
              >
                {humanDecision}
                {isMockData ? ' · Local Demo' : ''}
              </span>
            </div>
            <p className="text-xs text-[#D7C4EB]">
              {humanDecisionNote
                ? humanDecisionNote
                : 'Review the agent collaboration result and take the final decision.'}
            </p>
          </div>
        </div>

        {/* 4 Action Buttons */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center shrink-0">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => onSubmitDecision({ action: 'approve' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#7AE0A6]/60 bg-gradient-to-b from-[#49B77A] to-[#2F8F5A] px-4 text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_16px_rgba(73,183,122,0.4)] transition-all hover:brightness-110 disabled:opacity-50 cursor-pointer"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Approve Plan</span>
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setRevisionOpen(true)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F06ACB]/70 bg-gradient-to-b from-[#7B28A8] to-[#521678] px-4 text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_14px_rgba(184,50,212,0.35)] transition-all hover:brightness-110 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Request Revision</span>
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() =>
              onSubmitDecision({ action: workflowPaused ? 'resume' : 'pause' })
            }
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#A78BFA]/45 bg-[#33134F] px-4 text-xs font-extrabold text-[#F8F1FF] transition-all hover:border-[#FFC247]/60 hover:bg-[#461A6B] disabled:opacity-50 cursor-pointer"
          >
            {workflowPaused ? (
              <Play className="h-3.5 w-3.5 shrink-0 text-[#7AE0A6]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 shrink-0 text-[#D7C4EB]" aria-hidden="true" />
            )}
            <span>{workflowPaused ? 'Resume Workflow' : 'Pause & Review'}</span>
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setRejectOpen(true)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F28C87]/55 bg-gradient-to-b from-[#E45C55] to-[#BD3D37] px-4 text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_14px_rgba(228,92,85,0.35)] transition-all hover:brightness-110 disabled:opacity-50 cursor-pointer"
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reject Plan</span>
          </button>
        </div>
      </div>

      {/* Request Revision Modal */}
      <Modal
        open={revisionOpen}
        onOpenChange={(open) => {
          setRevisionOpen(open);
          if (!open) setRevisionError(null);
        }}
        title="Request Strategy Revision"
        description="Provide reviewer feedback to mark this recommendation as Needs Revision (Local Demonstration Action)."
      >
        <form onSubmit={handleRevisionSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="revision-feedback-input"
              className="block text-xs font-bold text-[#FFC247]"
            >
              Revision Feedback
            </label>
            <textarea
              id="revision-feedback-input"
              rows={3}
              value={revisionNote}
              onChange={(e) => setRevisionNote(e.target.value)}
              placeholder="e.g. Shift Rage Spell timing earlier and reinforce Funnel Zone against Skeleton Traps."
              className="w-full rounded-xl border border-[#B832D4]/55 bg-[#1B092B] p-2.5 text-xs text-[#F8F1FF] placeholder:text-[#9678B8] focus:border-[#FFC247] focus:outline-none"
            />
            {revisionError ? (
              <p role="alert" className="text-xs font-semibold text-[#F69893]">
                {revisionError}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="purple" onClick={() => setRevisionOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" disabled={isSubmitting}>
              Submit Revision Request
            </Button>
          </div>
        </form>
      </Modal>

      {/* Reject Plan Confirmation Modal */}
      <Modal
        open={rejectOpen}
        onOpenChange={(open) => {
          setRejectOpen(open);
          if (!open) setRejectError(null);
        }}
        title="Confirm Plan Rejection"
        description="Rejecting blocks this strategy from approval. Please enter a rejection reason (Local Demonstration Action)."
      >
        <form onSubmit={handleRejectSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="reject-reason-input"
              className="block text-xs font-bold text-[#F28C87]"
            >
              Rejection Reason (Required)
            </label>
            <textarea
              id="reject-reason-input"
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Unacceptable Multi-Inferno exposure on South-West entry."
              className="w-full rounded-xl border border-[#E45C55]/55 bg-[#1B092B] p-2.5 text-xs text-[#F8F1FF] placeholder:text-[#9678B8] focus:border-[#F28C87] focus:outline-none"
            />
            {rejectError ? (
              <p role="alert" className="text-xs font-semibold text-[#F69893]">
                {rejectError}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="purple" onClick={() => setRejectOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="destructive" disabled={isSubmitting}>
              Confirm Reject Plan
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
