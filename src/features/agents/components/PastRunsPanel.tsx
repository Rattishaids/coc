import * as React from 'react';
import { Clock, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import type {
  HumanDecisionState,
  PastCollaborationRun,
} from '@/features/agents/types/agents';
import { filterPastRuns } from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

const OUTCOME_FILTERS: ReadonlyArray<'all' | HumanDecisionState> = [
  'all',
  'Pending Review',
  'Approved',
  'Needs Revision',
  'Rejected',
];

export interface PastRunsPanelProps {
  runs: PastCollaborationRun[];
}

export function PastRunsPanel({ runs }: PastRunsPanelProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [outcomeFilter, setOutcomeFilter] = React.useState<
    'all' | HumanDecisionState
  >('all');
  const [selectedRun, setSelectedRun] =
    React.useState<PastCollaborationRun | null>(null);

  const visibleRuns = filterPastRuns(runs, searchQuery, outcomeFilter);

  return (
    <section
      id="agent-panel-past-runs"
      role="tabpanel"
      aria-labelledby="agent-tab-past-runs"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[#F8F1FF]">
              Past Collaboration Runs
            </h2>
            <p className="text-xs text-[#D3C0E6]">
              Historical collaboration sessions, review outcomes, and recommendations (Mock Data)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B89FD4]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search past runs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Run ID or plan..."
              className="rounded-lg border border-[#B832D4]/45 bg-[#240B38] py-1.5 pl-8 pr-3 text-xs text-[#F8F1FF] placeholder:text-[#9678B8] focus:border-[#FFC247] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter past runs by outcome"
            value={outcomeFilter}
            onChange={(e) =>
              setOutcomeFilter(e.target.value as 'all' | HumanDecisionState)
            }
            className="rounded-lg border border-[#B832D4]/45 bg-[#240B38] px-2.5 py-1.5 text-xs font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            {OUTCOME_FILTERS.map((outcome) => (
              <option key={outcome} value={outcome}>
                {outcome === 'all' ? 'All Outcomes' : outcome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visibleRuns.length === 0 ? (
        <EmptyState
          title="No Collaboration Runs Found"
          description="Try clearing your search term or selecting All Outcomes."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setOutcomeFilter('all');
          }}
        />
      ) : (
        <div className="space-y-2">
          {visibleRuns.map((run) => (
            <div
              key={run.runId}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[#B832D4]/30 bg-[#1F0A32]/85 p-3 sm:flex-row sm:items-center"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#321344] px-2 py-0.5 text-[10.5px] font-extrabold text-[#FFC247] tabular-nums">
                    {run.runId}
                  </span>
                  <span className="text-sm font-bold text-[#F8F1FF]">
                    {run.recommendationTitle}
                  </span>
                  <span
                    className={cn(
                      'rounded px-2 py-0.5 text-[10px] font-bold',
                      run.reviewOutcome === 'Approved'
                        ? 'bg-[#35945F] text-[#F8F1FF]'
                        : run.reviewOutcome === 'Needs Revision'
                          ? 'bg-[#9C6526] text-[#FFF4D6]'
                          : run.reviewOutcome === 'Rejected'
                            ? 'bg-[#B33A36] text-[#F8F1FF]'
                            : 'bg-[#481B59] text-[#E9DDF7]'
                    )}
                  >
                    {run.reviewOutcome}
                  </span>
                </div>
                <p className="text-xs text-[#D7C4EB]">
                  {run.timestampLabel} · Agents: {run.agentsInvolved.join(', ')}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold tabular-nums text-[#C9B3E3]">
                  {run.confidencePct}% (Illustrative)
                </span>
                <Button
                  size="sm"
                  variant="purple"
                  onClick={() => setSelectedRun(run)}
                >
                  Inspect Run
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Past Run Details Modal */}
      <Modal
        open={Boolean(selectedRun)}
        onOpenChange={(open) => {
          if (!open) setSelectedRun(null);
        }}
        title={selectedRun ? `${selectedRun.runId} — Run Summary` : 'Run Summary'}
        description={selectedRun?.timestampLabel}
        footer={
          <Button variant="gold" onClick={() => setSelectedRun(null)}>
            Close
          </Button>
        }
      >
        {selectedRun ? (
          <div className="space-y-2.5 text-xs text-[#E2D2F2]">
            <p>
              <strong className="text-[#FFC247]">Final Recommendation:</strong>{' '}
              {selectedRun.recommendationTitle}
            </p>
            <p>
              <strong className="text-[#FFC247]">Review Outcome:</strong>{' '}
              {selectedRun.reviewOutcome} ({selectedRun.executionStatus})
            </p>
            <p>
              <strong className="text-[#FFC247]">Agents Involved:</strong>{' '}
              {selectedRun.agentsInvolved.join(' → ')}
            </p>
            <p className="rounded-lg border border-[#B832D4]/30 bg-[#1B092B]/85 p-2.5">
              {selectedRun.summaryNote}
            </p>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
