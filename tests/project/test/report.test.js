import test from 'node:test';
import assert from 'node:assert/strict';
import { addBooking } from '../src/bookings.js';
import { buildReport } from '../src/report.js';
import { makeDataDir } from './helpers.js';

test('buildReport lists rows in order with a total', async (t) => {
  const dir = makeDataDir(t);
  await addBooking(dir, { date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'ng' });
  await addBooking(dir, { date: '2026-03-02', start: '09:00', end: '10:00', room: 'moon', name: 'mai' });
  await addBooking(dir, { date: '2026-04-01', start: '09:00', end: '10:00', room: 'sun', name: 'an' });
  const report = await buildReport(dir, '2026-03-01', '2026-03-31');
  assert.equal(report.rows.length, 2);
  assert.equal(report.totalCents, 9000 + 5500);
  const lines = report.text().trimEnd().split('\n');
  assert.equal(lines.length, 3);
  assert.equal(lines[0], 'Monday, 2 March 2026 09:00-10:00 moon mai $55.00');
  assert.equal(lines[1], 'Wednesday, 4 March 2026 10:00-12:00 sun ng $90.00');
  assert.equal(lines[2], 'total $145.00');
  assert.deepEqual(report.json().rows.map((row) => row.name), ['mai', 'ng']);
});

test('buildReport rejects a backwards range', async (t) => {
  const dir = makeDataDir(t);
  await assert.rejects(buildReport(dir, '2026-03-10', '2026-03-01'));
});
