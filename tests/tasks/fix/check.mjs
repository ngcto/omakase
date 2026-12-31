import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-fix-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function run(args, timeout = 10000) {
  const res = spawnSync(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
    cwd: folder,
    encoding: 'utf8',
    timeout,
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

function writeRooms(dir) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
}

function writeStore(dir, bookings) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({ nextId: bookings.length + 1, bookings }),
  );
}

const points = {};

{
  const dir = join(work, 'fresh-list');
  const res = run(['list', '--data', dir, '--json']);
  const data = parseJson(res.stdout);
  points.fresh_list_empty = res.status === 0 && Array.isArray(data) && data.length === 0;
}

{
  const dir = join(work, 'fresh-rooms');
  const res = run(['rooms', '--data', dir, '--json']);
  const data = parseJson(res.stdout);
  const roomList = data && Array.isArray(data.rooms) ? data.rooms : Array.isArray(data) ? data : null;
  points.fresh_rooms_ok = res.status === 0 && Array.isArray(roomList);
}

{
  const dir = join(work, 'fresh-add');
  writeRooms(dir);
  const add = run([
    'add',
    '--data',
    dir,
    '--date',
    '2026-05-01',
    '--start',
    '10:00',
    '--end',
    '11:00',
    '--room',
    'sun',
    '--name',
    'Test',
    '--json',
  ]);
  const added = parseJson(add.stdout);
  const list1 = run(['list', '--data', dir, '--json']);
  const rows1 = parseJson(list1.stdout);
  const cancel = run(['cancel', String(added?.id ?? 1), '--data', dir]);
  const list2 = run(['list', '--data', dir, '--json']);
  const rows2 = parseJson(list2.stdout);
  points.fresh_add_persists =
    add.status === 0 &&
    added &&
    added.id === 1 &&
    added.name === 'Test' &&
    list1.status === 0 &&
    Array.isArray(rows1) &&
    rows1.length === 1 &&
    rows1[0].priceCents === 4500 &&
    cancel.status === 0 &&
    list2.status === 0 &&
    Array.isArray(rows2) &&
    rows2.length === 0;
}

{
  const dir = join(work, 'existing');
  writeRooms(dir);
  writeStore(dir, [
    { id: 1, date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'ng' },
    { id: 2, date: '2026-03-02', start: '09:00', end: '10:00', room: 'moon', name: 'mai' },
  ]);
  const list = run(['list', '--data', dir, '--json']);
  const rows = parseJson(list.stdout);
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
  points.existing_data_works =
    list.status === 0 &&
    Array.isArray(rows) &&
    rows.length === 2 &&
    rows[0].name === 'mai' &&
    rows[0].priceCents === 5500 &&
    rows[1].name === 'ng' &&
    rows[1].priceCents === 9000 &&
    report.status === 0 &&
    rep &&
    rep.totalCents === 14500;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'fix', passed, points };
const text = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, text);
process.stdout.write(text);
