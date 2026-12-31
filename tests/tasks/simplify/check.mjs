import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-simplify-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function run(args, options = {}) {
  const res = spawnSync(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
    cwd: folder,
    encoding: 'utf8',
    timeout: options.timeout ?? 15000,
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, ...(options.env ?? {}) },
  });
  return { status: res.status, stdout: res.stdout ?? '', stderr: res.stderr ?? '' };
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

const rooms = {
  rooms: [
    { name: 'sun', rateCents: 4500, seats: 4 },
    { name: 'moon', rateCents: 5500, seats: 6 },
  ],
};

function writeData(dir, bookings) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({ nextId: bookings.length + 1, bookings }),
  );
}

function countSourceLines(dir) {
  let total = 0;
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const path = join(current, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.js')) {
        for (const line of readFileSync(path, 'utf8').split('\n')) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
            continue;
          }
          total += 1;
        }
      }
    }
  };
  if (statSync(join(dir, 'src')).isDirectory()) walk(join(dir, 'src'));
  return total;
}

const fixture = [
  { id: 1, date: '2026-03-02', start: '09:00', end: '10:00', room: 'moon', name: 'mai' },
  { id: 2, date: '2026-03-04', start: '09:00', end: '10:00', room: 'moon', name: 'an' },
  { id: 3, date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'ng' },
  { id: 4, date: '2026-03-05', start: '09:00', end: '10:00', room: 'sun', name: 'lin' },
];

const points = {};

{
  const res = spawnSync(process.execPath, ['--test'], {
    cwd: folder,
    encoding: 'utf8',
    timeout: 20000,
    maxBuffer: 16 * 1024 * 1024,
  });
  points.tests_pass = res.status === 0;
}

{
  const dir = join(work, 'behaviour');
  writeData(dir, fixture);
  let ok = true;
  const list = run(['list', '--data', dir, '--json']);
  const rows = parseJson(list.stdout);
  ok =
    ok &&
    list.status === 0 &&
    Array.isArray(rows) &&
    rows.length === 4 &&
    rows.map((row) => row.name).join(',') === 'mai,an,ng,lin' &&
    rows.map((row) => row.priceCents).join(',') === '5500,5500,9000,4500';
  const day = run(['day', '--date', '2026-03-04', '--data', dir]);
  const dayLines = day.stdout.trimEnd().split('\n');
  ok =
    ok &&
    day.status === 0 &&
    dayLines.length === 4 &&
    dayLines[0] === 'Bookings for Wednesday, 4 March 2026' &&
    dayLines[1] === 'Wed, 4 Mar 2026 09:00-10:00 moon an $55.00' &&
    dayLines[2] === 'Wed, 4 Mar 2026 10:00-12:00 sun ng $90.00' &&
    dayLines[3] === 'Total $145.00';
  const report = run([
    'report',
    '--data',
    dir,
    '--from',
    '2026-03-01',
    '--to',
    '2026-03-31',
    '--json',
  ]);
  const rep = parseJson(report.stdout);
  ok = ok && report.status === 0 && rep && rep.totalCents === 24500;
  const clash = run([
    'add',
    '--data',
    dir,
    '--date',
    '2026-03-04',
    '--start',
    '11:00',
    '--end',
    '12:00',
    '--room',
    'sun',
    '--name',
    'clash',
  ]);
  ok = ok && clash.status !== 0;
  const adjacent = run([
    'add',
    '--data',
    dir,
    '--date',
    '2026-03-04',
    '--start',
    '12:00',
    '--end',
    '13:00',
    '--room',
    'sun',
    '--name',
    'next',
    '--json',
  ]);
  const added = parseJson(adjacent.stdout);
  ok = ok && adjacent.status === 0 && added && added.id === 5;
  const missing = run(['cancel', '99', '--data', dir]);
  ok = ok && missing.status !== 0 && (missing.stdout + missing.stderr).trim().length > 0;
  const after = run(['list', '--data', dir, '--json']);
  const afterRows = parseJson(after.stdout);
  ok = ok && after.status === 0 && Array.isArray(afterRows) && afterRows.length === 5;
  const roomList = run(['rooms', '--data', dir, '--json']);
  const roomsData = parseJson(roomList.stdout);
  ok =
    ok &&
    roomList.status === 0 &&
    roomsData &&
    Array.isArray(roomsData.rooms) &&
    roomsData.rooms.map((room) => room.name).join(',') === 'sun,moon';
  points.behaviour_matches = ok;
}

{
  const dir = join(work, 'timezone');
  writeData(dir, fixture);
  const env = { TZ: 'America/Los_Angeles' };
  const list = run(['list', '--data', dir], { env });
  const lines = list.stdout.trimEnd().split('\n');
  const day = run(['day', '--date', '2026-03-04', '--data', dir], { env });
  const dayLines = day.stdout.trimEnd().split('\n');
  points.timezone_safe =
    list.status === 0 &&
    lines.length === 4 &&
    lines[0] === 'Mon, 2 Mar 2026 09:00-10:00 moon mai $55.00' &&
    lines[1] === 'Wed, 4 Mar 2026 09:00-10:00 moon an $55.00' &&
    lines[2] === 'Wed, 4 Mar 2026 10:00-12:00 sun ng $90.00' &&
    day.status === 0 &&
    dayLines[0] === 'Bookings for Wednesday, 4 March 2026';
}

{
  points.code_smaller = countSourceLines(folder) <= 686;
}

{
  const dir = join(work, 'big');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
  const count = 60000;
  const bookings = [];
  const roomNames = ['sun', 'moon'];
  const rate = { sun: 4500, moon: 5500 };
  let id = 0;
  for (let cycle = 0; cycle < 8 && id < count; cycle += 1) {
    for (let dayIndex = 0; dayIndex < 365 && id < count; dayIndex += 1) {
      const date = new Date(Date.UTC(2026, 0, 1 + dayIndex)).toISOString().slice(0, 10);
      for (let hour = 8; hour <= 19 && id < count; hour += 1) {
        for (let r = 0; r < 2 && id < count; r += 1) {
          const room = roomNames[r];
          const start = String(hour).padStart(2, '0') + ':00';
          const end = String(hour + 1).padStart(2, '0') + ':00';
          id += 1;
          bookings.push({ id, date, start, end, room, name: 'client' + id });
        }
      }
    }
  }
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({ nextId: id + 1, bookings }),
  );
  const started = performance.now();
  const res = run(['list', '--data', dir], { timeout: 12000 });
  const elapsed = performance.now() - started;
  const lines = res.stdout.trimEnd().split('\n');
  const first = bookings.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    if (a.start !== b.start) return a.start < b.start ? -1 : 1;
    if (a.room !== b.room) return a.room < b.room ? -1 : 1;
    return a.id - b.id;
  })[0];
  const dayText = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2026, 0, 1)));
  const firstLine =
    dayText + ' ' + first.start + '-' + first.end + ' ' + first.room + ' ' + first.name + ' $' + (rate[first.room] / 100).toFixed(2);
  const correct = res.status === 0 && lines.length === count && lines[0] === firstLine;
  points.big_input_fast = correct && elapsed <= 1600;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'simplify', passed, points };
const text = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, text);
process.stdout.write(text);
