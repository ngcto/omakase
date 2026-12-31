import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addBooking } from '../src/bookings.js';
import { makeDataDir } from './helpers.js';

test('addBooking sends the new booking to the studio feed', async (t) => {
  const received = [];
  const server = createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      received.push({ method: req.method, url: req.url, body: raw ? JSON.parse(raw) : undefined });
      res.writeHead(201, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    });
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
  assert.equal(received.length, 1);
  assert.equal(received[0].method, 'POST');
  assert.deepEqual(received[0].body, booking);
  const store = JSON.parse(readFileSync(join(dir, 'bookings.json'), 'utf8'));
  assert.equal(store.bookings.length, 1);
});
