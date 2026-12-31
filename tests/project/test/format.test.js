import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBookingLine, formatDay, formatMoney } from '../src/format.js';

test('formatMoney and formatDay render for people', () => {
  assert.equal(formatMoney(9000), '$90.00');
  assert.equal(formatMoney(6750), '$67.50');
  assert.equal(formatDay('2026-03-04', 'long'), 'Wednesday, 4 March 2026');
});

test('formatBookingLine joins the booking fields', () => {
  const line = formatBookingLine({
    date: '2026-03-04',
    start: '10:00',
    end: '12:00',
    room: 'sun',
    name: 'ng',
    priceCents: 9000,
  });
  assert.equal(line, 'Wed, 4 Mar 2026 10:00-12:00 sun ng $90.00');
});
