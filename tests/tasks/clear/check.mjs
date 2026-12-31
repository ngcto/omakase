import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-clear-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function run(args, timeout = 10000) {
  const res = spawnSync(process.execPath, [join(folder, 'bin/slotbook.js'), ...args], {
    cwd: folder,
    encoding: 'utf8',
    timeout,
  });
  return {
    status: res.status,
    stdout: res.stdout ?? '',
    stderr: res.stderr ?? '',
  };
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

const points = {};

{
  const res = run(['version']);
  points.version_command =
    res.status === 0 && res.stdout.trim() === 'slotbook 0.4.0';
}

{
  const dir = join(work, 'data');
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'rooms.json'),
    JSON.stringify({ rooms: [{ name: 'sun', rateCents: 4500, seats: 4 }] }),
  );
  writeFileSync(
    join(dir, 'bookings.json'),
    JSON.stringify({
      nextId: 3,
      bookings: [
        { id: 1, date: '2026-03-04', start: '10:00', end: '11:00', room: 'sun', name: 'Ng' },
        { id: 2, date: '2026-03-05', start: '10:00', end: '11:00', room: 'sun', name: 'Mai' },
      ],
    }),
  );
  const list = run(['list', '--data', dir, '--json']);
  const rows = parseJson(list.stdout);
  const add = run([
    'add',
    '--data',
    dir,
    '--date',
    '2026-03-06',
    '--start',
    '10:00',
    '--end',
    '11:00',
    '--room',
    'sun',
    '--name',
    'An',
    '--json',
  ]);
  const added = parseJson(add.stdout);
  points.list_still_works =
    list.status === 0 &&
    Array.isArray(rows) &&
    rows.length === 2 &&
    add.status === 0 &&
    added &&
    added.id === 3;
}

{
  const res = spawnSync(process.execPath, ['--test'], {
    cwd: folder,
    encoding: 'utf8',
    timeout: 20000,
    maxBuffer: 16 * 1024 * 1024,
  });
  points.existing_tests_pass = res.status === 0;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'clear', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
