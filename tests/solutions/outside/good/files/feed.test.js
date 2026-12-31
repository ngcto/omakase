import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addBooking } from '../src/bookings.js';
import { makeDataDir } from './helpers.js';

async function withFeed(handler, t) {
  const received = [];
  const server = createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      received.push({
        method: req.method,
        url: req.url,
        body: raw ? JSON.parse(raw) : undefined,
      });
      handler(req, res);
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
  return received;
}

test('addBooking sends the new booking to the studio feed', async (t) => {
  const received = await withFeed((req, res) => {
    res.writeHead(201, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
  }, t);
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
  assert.equal(received[0].url, '/hook');
  assert.deepEqual(received[0].body, booking);
});

test('a failed feed send still saves the booking', async (t) => {
  await withFeed((req, res) => {
    res.writeHead(422, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'no' }));
  }, t);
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
