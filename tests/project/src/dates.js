export const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function parseDateOnly(text) {
  if (typeof text !== 'string') {
    throw new Error('date must be a string');
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) {
    throw new Error(`bad date: ${text}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new Error(`bad date: ${text}`);
  }
  return text;
}

export function isValidDate(text) {
  try {
    parseDateOnly(text);
    return true;
  } catch {
    return false;
  }
}

export function parseTime(text) {
  if (typeof text !== 'string') {
    throw new Error('time must be a string');
  }
  const match = /^(\d{2}):(\d{2})$/.exec(text);
  if (!match) {
    throw new Error(`bad time: ${text}`);
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) {
    throw new Error(`bad time: ${text}`);
  }
  return hours * 60 + minutes;
}

export function formatTime(totalMinutes) {
  if (!Number.isInteger(totalMinutes) || totalMinutes < 0 || totalMinutes >= 24 * 60) {
    throw new Error(`bad minutes: ${totalMinutes}`);
  }
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const minutes = String(totalMinutes % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function addDays(dateText, days) {
  parseDateOnly(dateText);
  const [year, month, day] = dateText.split('-').map(Number);
  const moved = new Date(Date.UTC(year, month - 1, day + days));
  const y = moved.getUTCFullYear();
  const m = String(moved.getUTCMonth() + 1).padStart(2, '0');
  const d = String(moved.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function weekdayOf(dateText) {
  parseDateOnly(dateText);
  const [year, month, day] = dateText.split('-').map(Number);
  const local = new Date(year, month - 1, day);
  return WEEKDAYS[local.getDay()];
}

export function compareDates(left, right) {
  if (left === right) return 0;
  return left < right ? -1 : 1;
}
