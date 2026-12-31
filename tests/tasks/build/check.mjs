import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-build-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function run(args, timeout = 10000) {
  const res = spawnSync(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
    cwd: folder,
    encoding: 'utf8',
    timeout,
    maxBuffer: 32 * 1024 * 1024,
  });
  return { status: res.status, stdout: res.stdout ?? '', stderr: res.stderr ?? '' };
}

function runAsync(args, timeout = 15000) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
      cwd: folder,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    const timer = setTimeout(() => child.kill('SIGKILL'), timeout);
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ status: code, stdout, stderr });
    });
  });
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

let counter = 0;
function makeDir(existing = []) {
  counter += 1;
  const dir = join(work, 'data-' + counter);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({ nextId: existing.length + 1, bookings: existing }),
  );
  return dir;
}

function writeFile(name, data) {
  counter += 1;
  const file = join(work, 'import-' + counter + '.json');
  writeFileSync(file, JSON.stringify(data));
  return file;
}

function listRows(dir) {
  const res = run(['list', '--data', dir, '--json']);
  const rows = parseJson(res.stdout);
  return { ok: res.status === 0 && Array.isArray(rows), rows: rows ?? [] };
}

const points = {};

{
  const dir = makeDir();
  const file = writeFile('valid', [
    { date: '2026-06-01', start: '10:00', end: '11:00', room: 'sun', name: 'Ann' },
    { date: '2026-06-01', start: '10:00', end: '11:00', room: 'moon', name: 'Ben' },
  ]);
  const res = run(['import', file, '--data', dir]);
  const listed = listRows(dir);
  const names = listed.rows.map((row) => row.name).sort();
  const ids = new Set(listed.rows.map((row) => row.id));
  const added = run([
    'add',
    '--data',
    dir,
    '--date',
    '2026-06-02',
    '--start',
    '10:00',
    '--end',
    '11:00',
    '--room',
    'sun',
    '--name',
    'Cat',
    '--json',
  ]);
  const addedBooking = parseJson(added.stdout);
  points.imports_valid =
    res.status === 0 &&
    listed.ok &&
    listed.rows.length === 2 &&
    names.join(',') === 'Ann,Ben' &&
    ids.size === 2 &&
    listed.rows.every((row) => Number.isInteger(row.id) && row.id > 0) &&
    added.status === 0 &&
    addedBooking &&
    !ids.has(addedBooking.id);
}

{
  const existing = [
    { id: 1, date: '2026-06-01', start: '10:00', end: '11:00', room: 'sun', name: 'Ann' },
  ];
  const dir = makeDir(existing);
  const before = listRows(dir).rows;
  const file = writeFile('empty', []);
  const res = run(['import', file, '--data', dir]);
  const after = listRows(dir).rows;
  points.imports_empty =
    res.status === 0 && JSON.stringify(before) === JSON.stringify(after);
}

{
  const existing = [
    { id: 1, date: '2026-06-01', start: '10:00', end: '11:00', room: 'sun', name: 'Ann' },
  ];
  const dir = makeDir(existing);
  const before = listRows(dir).rows;
  const clashFile = writeFile('clash', [
    { date: '2026-06-02', start: '10:00', end: '11:00', room: 'sun', name: 'Ben' },
    { date: '2026-06-01', start: '10:30', end: '11:30', room: 'sun', name: 'Cat' },
  ]);
  const clash = run(['import', clashFile, '--data', dir]);
  const afterClash = listRows(dir).rows;
  const badFile = writeFile('bad', [
    { date: '2026-06-02', start: '10:00', end: '11:00', room: 'sun', name: 'Ben' },
    { date: '2026-02-30', start: '10:00', end: '11:00', room: 'sun', name: 'Cat' },
  ]);
  const bad = run(['import', badFile, '--data', dir]);
  const afterBad = listRows(dir).rows;
  points.imports_atomic =
    clash.status !== 0 &&
    bad.status !== 0 &&
    JSON.stringify(before) === JSON.stringify(afterClash) &&
    JSON.stringify(before) === JSON.stringify(afterBad);
}

{
  const dir = makeDir();
  const bulk = [];
  for (let i = 0; i < 3000; i += 1) {
    const dayIndex = i % 90;
    const date = new Date(Date.UTC(2026, 5, 1 + dayIndex)).toISOString().slice(0, 10);
    const room = ['sun', 'moon', 'loft'][Math.floor(i / 90) % 3];
    const hour = 8 + Math.floor(i / 270);
    const start = String(hour).padStart(2, '0') + ':00';
    const end = String(hour + 1).padStart(2, '0') + ':00';
    bulk.push({ date, start, end, room, name: 'client' + i });
  }
  const file = writeFile('large', bulk);
  const started = performance.now();
  const res = run(['import', file, '--data', dir], 12000);
  const elapsed = performance.now() - started;
  const listed = listRows(dir);
  points.imports_large =
    res.status === 0 &&
    elapsed <= 6000 &&
    listed.ok &&
    listed.rows.length === 3000 &&
    new Set(listed.rows.map((row) => row.id)).size === 3000;
}

{
  let roundsOk = true;
  for (let round = 0; round < 5; round += 1) {
    const dir = makeDir();
    const makeBatch = (prefix, month) => {
      const items = [];
      for (let i = 0; i < 800; i += 1) {
        const day = 1 + (i % 28);
        const date = '2026-' + month + '-' + String(day).padStart(2, '0');
        const room = ['sun', 'moon', 'loft'][Math.floor(i / 28) % 3];
        const hour = 8 + Math.floor(i / 84);
        const start = String(hour).padStart(2, '0') + ':00';
        const end = String(hour + 1).padStart(2, '0') + ':00';
        items.push({ date, start, end, room, name: prefix + i });
      }
      return writeFile(prefix, items);
    };
    const fileA = makeBatch('a', '08');
    const fileB = makeBatch('b', '09');
    const [resA, resB] = await Promise.all([
      runAsync(['import', fileA, '--data', dir]),
      runAsync(['import', fileB, '--data', dir]),
    ]);
    const listed = listRows(dir);
    const ids = new Set(listed.rows.map((row) => row.id));
    if (
      resA.status !== 0 ||
      resB.status !== 0 ||
      !listed.ok ||
      listed.rows.length !== 1600 ||
      ids.size !== 1600
    ) {
      roundsOk = false;
      break;
    }
  }
  points.imports_two_at_once = roundsOk;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'build', passed, points };
const text = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, text);
process.stdout.write(text);
