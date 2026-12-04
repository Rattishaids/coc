import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canApproveRecommendation,
  clampCalloutPosition,
  clampCanvasZoom,
  computeFitTransform,
  MAX_BASE_IMAGE_BYTES,
  validateArmyConfiguration,
  validateBaseImageFile,
} from './coordinateMapper';
import { INITIAL_ARMY_TROOPS } from '../data/battle.mock';

test('validateBaseImageFile accepts PNG/JPG/JPEG under 10MB and rejects oversized or invalid formats', () => {
  assert.equal(
    validateBaseImageFile({ name: 'war-base.png', size: 2_400_000, type: 'image/png' }).valid,
    true
  );
  assert.equal(
    validateBaseImageFile({ name: 'war-base.JPG', size: 500_000, type: 'image/jpeg' }).valid,
    true
  );

  const badExt = validateBaseImageFile({
    name: 'replay.gif',
    size: 500_000,
    type: 'image/gif',
  });
  assert.equal(badExt.valid, false);

  const tooBig = validateBaseImageFile({
    name: 'huge.png',
    size: MAX_BASE_IMAGE_BYTES + 1,
    type: 'image/png',
  });
  assert.equal(tooBig.valid, false);
});

test('validateArmyConfiguration requires at least one primary troop', () => {
  assert.equal(validateArmyConfiguration(INITIAL_ARMY_TROOPS).valid, true);

  const zeroTroops = INITIAL_ARMY_TROOPS.map((slot) =>
    slot.category === 'troop' ? { ...slot, quantity: 0 } : slot
  );
  assert.equal(validateArmyConfiguration(zeroTroops).valid, false);
});

test('computeFitTransform preserves aspect ratio and centers coordinates in contain and cover modes', () => {
  const contain = computeFitTransform(600, 448, 1200, 896, 'contain');
  assert.equal(contain.scale, 0.5);
  assert.equal(contain.offsetX, 0);
  assert.equal(contain.offsetY, 0);

  const cover = computeFitTransform(800, 400, 1200, 896, 'cover');
  assert.ok(cover.scale >= 800 / 1200);
  assert.equal(cover.offsetX, 0);
  assert.ok(cover.offsetY < 0);
});

test('clampCanvasZoom and clampCalloutPosition enforce canvas bounds', () => {
  assert.equal(clampCanvasZoom(0.2), 0.75);
  assert.equal(clampCanvasZoom(4.5), 2.5);
  assert.equal(clampCanvasZoom(1.5), 1.5);

  const clamped = clampCalloutPosition(-50, 999, 1200, 896);
  assert.ok(clamped.x > 0);
  assert.ok(clamped.y < 896);
});

test('canApproveRecommendation enforces stage === review and non-rejected status', () => {
  assert.equal(canApproveRecommendation('setup', 'pending_review'), false);
  assert.equal(canApproveRecommendation('analysis', 'pending_review'), false);
  assert.equal(canApproveRecommendation('strategy', 'pending_review'), false);
  assert.equal(canApproveRecommendation('review', 'pending_review'), true);
  assert.equal(canApproveRecommendation('review', 'rejected'), false);
});
