import assert from 'node:assert/strict';
import test from 'node:test';

import {
  computeDemoOffsetMs,
  computeSnapshot,
  getTargetTimestamp,
} from './clock.ts';

test('getTargetTimestamp returns exact 2027-01-01T00:00:00+08:00 for utc8', () => {
  assert.equal(getTargetTimestamp('utc8'), Date.parse('2027-01-01T00:00:00+08:00'));
});

test('computeSnapshot returns countdown phase before final 10 seconds', () => {
  const now = Date.parse('2026-12-31T22:30:15+08:00');
  const snap = computeSnapshot(now, 'utc8');

  assert.equal(snap.phase, 'countdown');
  assert.equal(snap.hours, '01');
  assert.equal(snap.minutes, '29');
  assert.equal(snap.seconds, '45');
  assert.equal(snap.yearLabel, '2026');
  assert.equal(snap.dayOfYear, 365);
  assert.ok(snap.yearProgressPct > 99.9 && snap.yearProgressPct < 100);
});

test('computeSnapshot switches to final10 phase within last 10 seconds', () => {
  const now = Date.parse('2026-12-31T23:59:55+08:00');
  const snap = computeSnapshot(now, 'utc8');

  assert.equal(snap.phase, 'final10');
  assert.equal(snap.hours, '00');
  assert.equal(snap.minutes, '00');
  assert.equal(snap.seconds, '05');
  assert.equal(snap.yearLabel, '2026');
});

test('computeSnapshot switches to celebration phase at and after 2027 midnight', () => {
  const now = Date.parse('2027-01-01T00:01:05.400+08:00');
  const snap = computeSnapshot(now, 'utc8');

  assert.equal(snap.phase, 'celebration');
  assert.equal(snap.hours, '00');
  assert.equal(snap.minutes, '01');
  assert.equal(snap.seconds, '05');
  assert.equal(snap.deciseconds, '.4');
  assert.equal(snap.totalSeconds, 65);
  assert.equal(snap.yearProgressPct, 100);
  assert.equal(snap.yearLabel, '2027');
});

test('computeDemoOffsetMs shifts time into final10 and 2027 phases accurately', () => {
  const baseNow = Date.parse('2026-12-31T23:00:00+08:00');

  const final10Offset = computeDemoOffsetMs('final10', 'utc8', baseNow);
  assert.equal(computeSnapshot(baseNow + final10Offset, 'utc8').phase, 'final10');

  const celebrationOffset = computeDemoOffsetMs('2027', 'utc8', baseNow);
  assert.equal(computeSnapshot(baseNow + celebrationOffset, 'utc8').phase, 'celebration');
});
