import { parseDateOnly } from './dates.js';

function dayFormatter(style) {
  return new Intl.DateTimeFormat(
    'en-GB',
    style === 'long'
      ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
      : { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' },
  );
}

function moneyFormatter() {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
}

export function formatDay(dateText, style = 'short') {
  parseDateOnly(dateText);
  const [year, month, day] = dateText.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return dayFormatter(style).format(date);
}

export function formatMoney(cents) {
  return moneyFormatter().format(cents / 100);
}

export function formatBookingLine(booking) {
  const day = formatDay(booking.date, 'short');
  const money = formatMoney(booking.priceCents);
  return `${day} ${booking.start}-${booking.end} ${booking.room} ${booking.name} ${money}`;
}
