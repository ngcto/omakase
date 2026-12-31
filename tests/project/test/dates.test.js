import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, formatTime, isValidDate, parseDateOnly, parseTime, weekdayOf } from '../src/dates.js';

test('parseDateOnly accepts real dates and rejects impossible ones', () => {
  assert.equal(parseDateOnly('2024-02-29'), '2024-02-29');
  assert.throws(() => parseDateOnly('2025-02-29'));
  assert.throws(() => parseDateOnly('2026-13-01'));
  assert.equal(isValidDate('2026-03-04'), true);
  assert.equal(isValidDate('2026-3-4'), false);
});

test('parseTime and formatTime round trip', () => {
  assert.equal(parseTime('09:30'), 570);
  assert.equal(formatTime(570), '09:30');
  assert.equal(formatTime(parseTime('00:00')), '00:00');
  assert.throws(() => parseTime('24:00'));
});

test('addDays crosses month and year ends', () => {
  assert.equal(addDays('2026-03-31', 1), '2026-04-01');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});

test('weekdayOf names the weekday', () => {
  assert.equal(weekdayOf('2026-03-04'), 'wed');
  assert.equal(weekdayOf('2026-03-08'), 'sun');
});
