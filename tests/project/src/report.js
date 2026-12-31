import { loadRooms } from './rooms.js';
import { loadStore } from './store.js';
import { priceCents, sortBookings } from './bookings.js';
import { parseDateOnly } from './dates.js';

function rowText(booking, price) {
  const dayFormat = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const moneyFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });
  const [year, month, day] = booking.date.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const dayText = dayFormat.format(date);
  const moneyText = moneyFormat.format(price / 100);
  return `${dayText} ${booking.start}-${booking.end} ${booking.room} ${booking.name} ${moneyText}`;
}

function totalText(cents) {
  const moneyFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });
  return `total ${moneyFormat.format(cents / 100)}`;
}

export async function buildReport(dataDir, from, to) {
  parseDateOnly(from);
  parseDateOnly(to);
  if (to < from) {
    throw new Error('to must not be before from');
  }
  const [rooms, store] = await Promise.all([loadRooms(dataDir), loadStore(dataDir)]);
  const inRange = store.bookings.filter((booking) => booking.date >= from && booking.date <= to);
  const sorted = sortBookings(inRange);
  let totalCents = 0;
  const rows = sorted.map((booking) => {
    const price = priceCents(booking, rooms);
    totalCents += price;
    return { ...booking, priceCents: price };
  });
  return {
    from,
    to,
    rows,
    totalCents,
    text() {
      const lines = rows.map((row) => rowText(row, row.priceCents));
      lines.push(totalText(totalCents));
      return lines.join('\n') + '\n';
    },
    json() {
      return { from, to, rows, totalCents };
    },
  };
}
