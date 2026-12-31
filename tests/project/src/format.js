import { parseDateOnly } from './dates.js';

const dayFormatters = new Map();
const moneyFormatters = new Map();

export function clearFormatCache() {
  dayFormatters.clear();
  moneyFormatters.clear();
}

function dayFormatter(style) {
  let formatter = dayFormatters.get(style);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(
      'en-GB',
      style === 'long'
        ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
        : { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' },
    );
    dayFormatters.set(style, formatter);
  }
  return formatter;
}

function moneyFormatter() {
  let formatter = moneyFormatters.get('usd');
  if (!formatter) {
    formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
    moneyFormatters.set('usd', formatter);
  }
  return formatter;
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

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest}m`;
  if (rest === 0) return `${hours}h`;
  return `${hours}h ${rest}m`;
}

export function formatPercent(part, whole) {
  if (whole === 0) return '0%';
  return `${Math.round((part / whole) * 100)}%`;
}
