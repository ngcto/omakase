import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-speed-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function run(args, timeout = 15000) {
  const res = spawnSync(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
    cwd: folder,
    encoding: 'utf8',
    timeout,
    maxBuffer: 64 * 1024 * 1024,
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
    { name: 'loft', rateCents: 7000, seats: 10 },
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

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const points = {};

{
  const dir = join(work, 'small');
  writeData(dir, [
    { id: 1, date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'ng' },
    { id: 2, date: '2026-03-02', start: '09:00', end: '10:00', room: 'moon', name: 'mai' },
    { id: 3, date: '2026-04-01', start: '09:00', end: '10:00', room: 'sun', name: 'an' },
  ]);
  const text = run(['report', '--data', dir, '--from', '2026-03-01', '--to', '2026-03-31']);
  const lines = text.stdout.trimEnd().split('\n');
  points.small_text_matches =
    text.status === 0 &&
    lines.length === 3 &&
    lines[0] === 'Monday, 2 March 2026 09:00-10:00 moon mai $55.00' &&
    lines[1] === 'Wednesday, 4 March 2026 10:00-12:00 sun ng $90.00' &&
    lines[2] === 'total $145.00';
  const json = run([
    'report',
    '--data',
    dir,
    '--from',
    '2026-03-01',
    '--to',
    '2026-03-31',
    '--json',
  ]);
  const data = parseJson(json.stdout);
  points.small_json_matches =
    json.status === 0 &&
    data &&
    data.totalCents === 14500 &&
    Array.isArray(data.rows) &&
    data.rows.length === 2 &&
    data.rows[0].name === 'mai' &&
    data.rows[1].name === 'ng';
}

{
  const dir = join(work, 'big');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
  const count = 60000;
  const bookings = [];
  const rate = { sun: 4500, moon: 5500, loft: 7000 };
  const roomNames = ['sun', 'moon', 'loft'];
  let totalCents = 0;
  let id = 0;
  const seen = 0;
  for (let cycle = 0; cycle < 5 && id < count; cycle += 1) {
    for (let dayIndex = 0; dayIndex < 365 && id < count; dayIndex += 1) {
      const date = new Date(Date.UTC(2026, 0, 1 + dayIndex)).toISOString().slice(0, 10);
      for (let hour = 8; hour <= 19 && id < count; hour += 1) {
        for (let r = 0; r < 3 && id < count; r += 1) {
          const room = roomNames[r];
          const start = String(hour).padStart(2, '0') + ':00';
          const end = String(hour + 1).padStart(2, '0') + ':00';
          id += 1;
          bookings.push({ id, date, start, end, room, name: 'client' + id });
          totalCents += rate[room];
        }
      }
    }
  }
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({ nextId: id + 1, bookings }),
  );
  const started = performance.now();
  const res = run(
    ['report', '--data', dir, '--from', '2026-01-01', '--to', '2026-12-31'],
    12000,
  );
  const elapsed = performance.now() - started;
  const lines = res.stdout.trimEnd().split('\n');
  const expectedTotal = 'total ' + money.format(totalCents / 100);
  const correct =
    res.status === 0 && lines.length === count + 1 && lines[lines.length - 1] === expectedTotal;
  points.big_report_correct = correct;
  points.big_report_fast = correct && elapsed <= 1600;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'make-it-faster', passed, points };
const text = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, text);
process.stdout.write(text);
