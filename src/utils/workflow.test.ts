import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_ROUTES,
  getNextWorkflowStage,
  getRouteMetaByPath,
  isHumanApprovalReady,
} from './workflow';

test('APP_ROUTES registers all seven CLANVYRE pages', () => {
  assert.equal(APP_ROUTES.length, 7);
  const paths = APP_ROUTES.map((r) => r.path);
  assert.deepEqual(paths, [
    '/dashboard',
    '/battle',
    '/village',
    '/agents',
    '/raid',
    '/history',
    '/settings',
  ]);
});

test('getRouteMetaByPath resolves known routes and falls back to dashboard', () => {
  assert.equal(getRouteMetaByPath('/battle').title, 'Battle Intelligence');
  assert.equal(getRouteMetaByPath('/settings/').navLabel, 'Rules & Settings');
  assert.equal(getRouteMetaByPath('/unknown-route').path, '/dashboard');
});

test('workflow stage transitions and critic approval gate behave correctly', () => {
  assert.equal(getNextWorkflowStage('intake'), 'agent_dispatch');
  assert.equal(getNextWorkflowStage('archived'), 'archived');
  assert.equal(isHumanApprovalReady('structured_plan', true), false);
  assert.equal(isHumanApprovalReady('critic_verification', false), false);
  assert.equal(isHumanApprovalReady('critic_verification', true), true);
  assert.equal(isHumanApprovalReady('human_approval', true), true);
});
