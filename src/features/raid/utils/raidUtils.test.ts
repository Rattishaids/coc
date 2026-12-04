import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRaidTime,
  calculateDestructionProgress,
  validateRaidEndConfirmation,
} from './raidUtils';

test('formatRaidTime formats seconds into mm:ss correctly', () => {
  assert.equal(formatRaidTime(96), '1:36');
  assert.equal(formatRaidTime(180), '3:00');
  assert.equal(formatRaidTime(5), '0:05');
  assert.equal(formatRaidTime(0), '0:00');
});

test('calculateDestructionProgress computes progressive destruction', () => {
  assert.equal(calculateDestructionProgress(0, 180), 15);
  assert.equal(calculateDestructionProgress(180, 180), 100);
});

test('validateRaidEndConfirmation verifies confirmation text', () => {
  assert.equal(validateRaidEndConfirmation('end raid'), true);
  assert.equal(validateRaidEndConfirmation('END RAID'), true);
  assert.equal(validateRaidEndConfirmation('continue'), false);
});
