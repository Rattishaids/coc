import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingState } from '@/components/ui/LoadingState';
import {
  AgentCommandCenter,
  AgentDiscussionPanel,
  AgentLogsPanel,
  AgentPageHeader,
  CollaborationWorkflow,
  DecisionFlowPanel,
  DecisionVerification,
  FinalRecommendation,
  HumanApprovalPanel,
  LiveActivityTimeline,
  PastRunsPanel,
  useAgentEvents,
  useAgents,
  useAgentWorkflow,
} from '@/features/agents';

export function AgentsPage() {
  const {
    data,
    isMockData,
    isLoading,
    isError,
    error,
    refetch,
    submitDecision,
    isSubmittingDecision,
  } = useAgents();

  const { sseState } = useAgentEvents(Boolean(data));
  const workflow = useAgentWorkflow();

  return (
    <div className="min-h-screen pb-3">
      <AgentPageHeader
        activeTab={workflow.activeTab}
        onSelectTab={workflow.setActiveTab}
      />

      <div className="mx-auto max-w-[1440px] space-y-2.5 px-4 pt-2.5 sm:px-6">
        {isLoading ? (
          <LoadingState
            title="Initializing War Room Agents..."
            description="Loading multi-agent workflow, verification checks, and timeline events."
          />
        ) : isError ? (
          <ErrorState
            title="Unable to Load Agent Collaboration"
            description={
              error instanceof Error
                ? error.message
                : 'Agent collaboration data request failed or timed out.'
            }
            onRetry={() => refetch()}
          />
        ) : !data ? (
          <EmptyState
            title="No Collaboration Session Active"
            description="No agent collaboration payload was returned."
            actionLabel="Reload Collaboration"
            onAction={() => refetch()}
          />
        ) : (
          <>
            {workflow.activeTab === 'collaboration' ? (
              <div
                id="agent-panel-collaboration"
                role="tabpanel"
                aria-labelledby="agent-tab-collaboration"
                className="space-y-3"
              >
                {/* Top Full-Width Row: 6 Specialized Agents */}
                <AgentCommandCenter
                  agents={data.agents}
                  expandedAgentIds={workflow.expandedAgentIds}
                  onToggleExpand={workflow.toggleAgentExpand}
                  isMockData={isMockData}
                />

                {/* Middle Row: Collaboration Workflow (Left) + Live Activity Timeline (Right) */}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
                  <CollaborationWorkflow
                    agents={data.agents}
                    selectedAgentId={workflow.selectedWorkflowAgentId}
                    onSelectAgent={workflow.setSelectedWorkflowAgentId}
                    workflowPaused={data.workflowPaused}
                  />
                  <LiveActivityTimeline
                    events={data.timelineEvents}
                    agents={data.agents}
                    agentFilter={workflow.timelineAgentFilter}
                    onChangeAgentFilter={workflow.setTimelineAgentFilter}
                    expandedEventIds={workflow.expandedEventIds}
                    onToggleEventExpand={workflow.toggleEventExpand}
                    isMockData={isMockData}
                    sseState={sseState}
                  />
                </div>

                {/* Lower Row: Agent Discussion (Left) + Decision Verification (Center) + Final Recommendation (Right) */}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)_minmax(0,0.95fr)]">
                  <AgentDiscussionPanel
                    messages={data.discussionMessages}
                    expandedIds={workflow.expandedDiscussionIds}
                    onToggleExpand={workflow.toggleDiscussionExpand}
                  />
                  <DecisionVerification
                    verification={data.verification}
                    expandedCheckIds={workflow.expandedCheckIds}
                    onToggleCheckExpand={workflow.toggleCheckExpand}
                  />
                  <FinalRecommendation
                    recommendation={data.finalRecommendation}
                    agents={data.agents}
                    humanDecision={data.humanDecision}
                    reportOpen={workflow.reportModalOpen}
                    onOpenReport={workflow.setReportModalOpen}
                  />
                </div>

                {/* Bottom Full-Width Row: Human Approval Controls */}
                <HumanApprovalPanel
                  humanDecision={data.humanDecision}
                  humanDecisionNote={data.humanDecisionNote}
                  workflowPaused={data.workflowPaused}
                  isSubmitting={isSubmittingDecision}
                  isMockData={isMockData}
                  onSubmitDecision={submitDecision}
                />
              </div>
            ) : null}

            {workflow.activeTab === 'agent-logs' ? (
              <AgentLogsPanel logs={data.logs} agents={data.agents} />
            ) : null}

            {workflow.activeTab === 'decision-flow' ? (
              <DecisionFlowPanel
                nodes={data.decisionFlow}
                workflowPaused={data.workflowPaused}
              />
            ) : null}

            {workflow.activeTab === 'past-runs' ? (
              <PastRunsPanel runs={data.pastRuns} />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
