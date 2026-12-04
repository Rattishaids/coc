import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_AGENT_COLLABORATION_DATA } from '../data/agents.mock';
import {
  applyHumanDecisionTransition,
  canShowFinalApprovedBadge,
  filterAgentLogs,
  filterAgentTimeline,
  filterPastRuns,
  getAdjacentWorkflowSteps,
  validateDecisionFeedback,
} from './agentWorkflow';

test('canShowFinalApprovedBadge requires Chief Reviewer Approved AND Human Decision Approved', () => {
  assert.equal(
    canShowFinalApprovedBadge(
      INITIAL_AGENT_COLLABORATION_DATA.agents,
      INITIAL_AGENT_COLLABORATION_DATA.humanDecision
    ),
    false
  );

  const approvedState = applyHumanDecisionTransition(
    INITIAL_AGENT_COLLABORATION_DATA,
    'approve'
  );
  assert.equal(
    canShowFinalApprovedBadge(approvedState.agents, approvedState.humanDecision),
    true
  );
});

test('validateDecisionFeedback enforces non-empty minimum feedback length', () => {
  assert.equal(validateDecisionFeedback('   ').valid, false);
  assert.equal(validateDecisionFeedback('bad').valid, false);
  assert.equal(
    validateDecisionFeedback('Protect heroes before Funnel Zone entry').valid,
    true
  );
});

test('applyHumanDecisionTransition handles approve, revision, pause/resume, and reject', () => {
  const paused = applyHumanDecisionTransition(
    INITIAL_AGENT_COLLABORATION_DATA,
    'pause'
  );
  assert.equal(paused.workflowPaused, true);
  assert.equal(paused.humanDecision, 'Paused');

  const resumed = applyHumanDecisionTransition(paused, 'resume');
  assert.equal(resumed.workflowPaused, false);
  assert.equal(resumed.humanDecision, 'Pending Review');

  const revised = applyHumanDecisionTransition(
    INITIAL_AGENT_COLLABORATION_DATA,
    'revision',
    'Shift Rage Spell earlier near Eagle'
  );
  assert.equal(revised.humanDecision, 'Needs Revision');
  assert.equal(
    revised.agents.find((a) => a.id === 'chief-reviewer')?.status,
    'Needs Revision'
  );

  const rejected = applyHumanDecisionTransition(
    INITIAL_AGENT_COLLABORATION_DATA,
    'reject',
    'High risk of Inferno lock'
  );
  assert.equal(rejected.humanDecision, 'Rejected');
  assert.equal(rejected.timelineEvents[0]?.status, 'Failed');
});

test('timeline, logs, past runs filtering, and adjacent workflow lookup work deterministically', () => {
  const scoutEvents = filterAgentTimeline(
    INITIAL_AGENT_COLLABORATION_DATA.timelineEvents,
    'scout'
  );
  assert.ok(scoutEvents.length >= 1);
  assert.ok(scoutEvents.every((e) => e.agentId === 'scout'));

  const processingLogs = filterAgentLogs(
    INITIAL_AGENT_COLLABORATION_DATA.logs,
    'all',
    'Processing'
  );
  assert.ok(processingLogs.every((l) => l.status === 'Processing'));

  const filteredRuns = filterPastRuns(
    INITIAL_AGENT_COLLABORATION_DATA.pastRuns,
    'Hybrid',
    'Approved'
  );
  assert.ok(filteredRuns.every((r) => r.reviewOutcome === 'Approved'));

  const adj = getAdjacentWorkflowSteps(
    INITIAL_AGENT_COLLABORATION_DATA.agents,
    'economy'
  );
  assert.equal(adj.previous?.id, 'tactician');
  assert.equal(adj.current?.id, 'economy');
  assert.equal(adj.next?.id, 'war-schedule');
});
