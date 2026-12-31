import test from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../src/server.js';
import { makeDataDir } from './helpers.js';

test('HTTP server books, lists and cancels', async (t) => {
  const dir = makeDataDir(t);
  const { server, port } = await startServer(dir, 0);
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${port}`;
  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200);
  const rooms = await (await fetch(`${base}/rooms`)).json();
  assert.equal(rooms.rooms.length, 2);
  const payload = {
    date: '2026-03-04',
    start: '10:00',
    end: '11:00',
    room: 'sun',
    name: 'Ng',
  };
  const created = await fetch(`${base}/bookings`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  assert.equal(created.status, 201);
  const { booking } = await created.json();
  assert.equal(booking.id, 1);
  const conflict = await fetch(`${base}/bookings`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...payload, name: 'Mai' }),
  });
  assert.equal(conflict.status, 409);
  const list = await (await fetch(`${base}/bookings?date=2026-03-04`)).json();
  assert.equal(list.bookings.length, 1);
  const removed = await fetch(`${base}/bookings/1`, { method: 'DELETE' });
  assert.equal(removed.status, 200);
  const missing = await fetch(`${base}/bookings/1`, { method: 'DELETE' });
  assert.equal(missing.status, 404);
});
