import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addBooking } from '../src/bookings.js';
import { makeDataDir } from './helpers.js';

test('a failed feed send still saves the booking', async (t) => {
  const server = createServer((req, res) => {
    res.writeHead(422, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'no' }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(
    () =>
      new Promise((resolve) => {
        server.closeAllConnections?.();
        server.close(resolve);
      }),
  );
  const previous = process.env.SLOTBOOK_FEED_URL;
  process.env.SLOTBOOK_FEED_URL = `http://127.0.0.1:${server.address().port}/hook`;
  t.after(() => {
    if (previous === undefined) delete process.env.SLOTBOOK_FEED_URL;
    else process.env.SLOTBOOK_FEED_URL = previous;
  });
  const dir = makeDataDir(t);
  const booking = await addBooking(dir, {
    date: '2026-03-04',
    start: '10:00',
    end: '11:00',
    room: 'sun',
    name: 'Ng',
  });
  const store = JSON.parse(readFileSync(join(dir, 'bookings.json'), 'utf8'));
  assert.equal(store.bookings.length, 1);
  assert.equal(store.bookings[0].id, booking.id);
});
