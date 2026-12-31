import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addBooking,
  BookingError,
  cancelBooking,
  hasOverlap,
  listBookings,
} from '../src/bookings.js';
import { makeDataDir } from './helpers.js';

test('addBooking stores a booking and assigns ids', async (t) => {
  const dir = makeDataDir(t);
  const first = await addBooking(dir, {
    date: '2026-03-04',
    start: '10:00',
    end: '12:00',
    room: 'sun',
    name: '  Ng  ',
  });
  assert.equal(first.id, 1);
  assert.equal(first.name, 'Ng');
  const second = await addBooking(dir, {
    date: '2026-03-04',
    start: '12:00',
    end: '13:00',
    room: 'sun',
    name: 'Mai',
  });
  assert.equal(second.id, 2);
  const rows = await listBookings(dir);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].priceCents, 9000);
  assert.equal(rows[1].priceCents, 4500);
});

test('addBooking rejects overlapping bookings in the same room', async (t) => {
  const dir = makeDataDir(t);
  await addBooking(dir, { date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'Ng' });
  await assert.rejects(
    addBooking(dir, { date: '2026-03-04', start: '11:00', end: '13:00', room: 'sun', name: 'Mai' }),
    (err) => err instanceof BookingError && err.code === 'conflict',
  );
  const otherRoom = await addBooking(dir, {
    date: '2026-03-04',
    start: '11:00',
    end: '13:00',
    room: 'moon',
    name: 'Mai',
  });
  assert.equal(otherRoom.id, 2);
});

test('addBooking rejects bad input', async (t) => {
  const dir = makeDataDir(t);
  await assert.rejects(
    addBooking(dir, { date: '2026-03-04', start: '12:00', end: '10:00', room: 'sun', name: 'Ng' }),
  );
  await assert.rejects(
    addBooking(dir, { date: '2026-03-04', start: '10:00', end: '11:00', room: 'attic', name: 'Ng' }),
  );
  await assert.rejects(
    addBooking(dir, { date: '2026-03-04', start: '10:00', end: '11:00', room: 'sun', name: '   ' }),
  );
});

test('cancelBooking removes one booking and reports missing ids', async (t) => {
  const dir = makeDataDir(t);
  const booking = await addBooking(dir, {
    date: '2026-03-04',
    start: '10:00',
    end: '11:00',
    room: 'sun',
    name: 'Ng',
  });
  const removed = await cancelBooking(dir, booking.id);
  assert.equal(removed.id, booking.id);
  assert.equal((await listBookings(dir)).length, 0);
  await assert.rejects(cancelBooking(dir, 99), (err) => err.code === 'not_found');
});

test('listBookings filters and sorts', async (t) => {
  const dir = makeDataDir(t);
  await addBooking(dir, { date: '2026-03-05', start: '09:00', end: '10:00', room: 'moon', name: 'An' });
  await addBooking(dir, { date: '2026-03-04', start: '14:00', end: '15:00', room: 'sun', name: 'Ng' });
  await addBooking(dir, { date: '2026-03-04', start: '09:00', end: '10:00', room: 'sun', name: 'Mai' });
  const all = await listBookings(dir);
  assert.deepEqual(all.map((row) => row.name), ['Mai', 'Ng', 'An']);
  const day = await listBookings(dir, { date: '2026-03-04' });
  assert.deepEqual(day.map((row) => row.name), ['Mai', 'Ng']);
  const room = await listBookings(dir, { room: 'moon' });
  assert.deepEqual(room.map((row) => row.name), ['An']);
});

test('hasOverlap treats touching slots as free', () => {
  const existing = [{ date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun' }];
  assert.equal(
    hasOverlap(existing, { date: '2026-03-04', start: '12:00', end: '13:00', room: 'sun' }),
    false,
  );
  assert.equal(
    hasOverlap(existing, { date: '2026-03-04', start: '11:00', end: '13:00', room: 'sun' }),
    true,
  );
});
