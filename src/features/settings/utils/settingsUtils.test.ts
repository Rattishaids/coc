import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateSpendingLimit,
  validateApprovalThreshold,
  reorderUpgradePriorities,
} from './settingsUtils';

test('validateSpendingLimit clamps negative values to 0', () => {
  assert.equal(validateSpendingLimit(-500), 0);
  assert.equal(validateSpendingLimit(1500000), 1500000);
  assert.equal(validateSpendingLimit(NaN), 0);
});

test('validateApprovalThreshold clamps between 0 and 100', () => {
  assert.equal(validateApprovalThreshold(80), 80);
  assert.equal(validateApprovalThreshold(150), 100);
  assert.equal(validateApprovalThreshold(-10), 0);
});

test('reorderUpgradePriorities moves items correctly', () => {
  const items = ['A', 'B', 'C'];
  const reordered = reorderUpgradePriorities(items, 0, 2);
  assert.deepEqual(reordered, ['B', 'C', 'A']);
});
