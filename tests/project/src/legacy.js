import { formatTime, parseTime } from './dates.js';

export function escapeCsv(value) {
  const text = String(value ?? '');
  if (/[",\n]/.test(text)) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

export function exportBookingsCsv(bookings) {
  const header = 'id,date,start,end,room,name';
  const lines = bookings.map((booking) =>
    [booking.id, booking.date, booking.start, booking.end, booking.room, booking.name]
      .map(escapeCsv)
      .join(','),
  );
  return [header, ...lines].join('\n') + '\n';
}

export function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      cells.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells;
}

export function formatIcsDate(dateText, timeText) {
  const compactDate = dateText.replace(/-/g, '');
  const minutes = parseTime(timeText);
  const compactTime = formatTime(minutes).replace(':', '') + '00';
  return `${compactDate}T${compactTime}`;
}

export function buildMonthlySummary(bookings) {
  const months = new Map();
  for (const booking of bookings) {
    const key = booking.date.slice(0, 7);
    if (!months.has(key)) {
      months.set(key, { month: key, count: 0, minutes: 0 });
    }
    const row = months.get(key);
    row.count += 1;
    row.minutes += parseTime(booking.end) - parseTime(booking.start);
  }
  return [...months.values()].sort((a, b) => a.month.localeCompare(b.month));
}

export function oldReportHeader(from, to) {
  return `Slotbook bookings from ${from} to ${to}`;
}
