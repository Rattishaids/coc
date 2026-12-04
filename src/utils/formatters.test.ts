import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCompactNumber,
  formatRelativeTime,
  formatStorageCapacity,
} from './formatters';

test('formatCompactNumber formats millions, thousands, and small numbers', () => {
  assert.equal(formatCompactNumber(14_250_000), '14.25M');
  assert.equal(formatCompactNumber(22_000_000), '22M');
  assert.equal(formatCompactNumber(265_000), '265K');
  assert.equal(formatCompactNumber(1_500), '1.5K');
  assert.equal(formatCompactNumber(840), '840');
});

test('formatStorageCapacity computes percentage and clamped bounds', () => {
  assert.deepEqual(formatStorageCapacity(11_000_000, 22_000_000), {
    label: '11M / 22M',
    percentage: 50,
  });
  assert.deepEqual(formatStorageCapacity(30_000_000, 22_000_000), {
    label: '30M / 22M',
    percentage: 100,
  });
  assert.deepEqual(formatStorageCapacity(100, 0), {
    label: '100 / 0',
    percentage: 0,
  });
});

test('formatRelativeTime formats minutes, hours, and days deterministically', () => {
  const now = Date.parse('2026-12-04T12:00:00.000Z');
  assert.equal(formatRelativeTime('2026-12-04T11:59:30.000Z', now), 'Just now');
  assert.equal(formatRelativeTime('2026-12-04T11:45:00.000Z', now), '15m ago');
  assert.equal(formatRelativeTime('2026-12-04T09:00:00.000Z', now), '3h ago');
  assert.equal(formatRelativeTime('2026-12-02T12:00:00.000Z', now), '2d ago');
});
