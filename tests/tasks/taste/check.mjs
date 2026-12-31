import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-taste-'));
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
    combined: (res.stdout ?? '') + (res.stderr ?? ''),
  };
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

const future = [
  { id: 1, date: '2099-05-01', start: '10:00', end: '11:00', room: 'sun', name: 'Future Client' },
  { id: 2, date: '2000-01-01', start: '10:00', end: '11:00', room: 'moon', name: 'Old Client' },
];

const dirWithFuture = join(work, 'with-future');
writeData(dirWithFuture, future);

const dirPastOnly = join(work, 'past-only');
writeData(dirPastOnly, [
  { id: 1, date: '2000-01-01', start: '10:00', end: '11:00', room: 'sun', name: 'Old Client' },
]);

const dirEmpty = join(work, 'empty');
writeData(dirEmpty, []);

const points = {};

{
  const res = run(['cancel', '99', '--data', dirWithFuture]);
  const trimmed = res.combined.trim();
  points.cancel_missing =
    res.status !== 0 &&
    trimmed.includes('no booking 99') &&
    !/[A-Z]/.test(res.combined) &&
    !trimmed.endsWith('.');
}

{
  const res = run(['next', '--data', dirWithFuture]);
  points.next_future =
    res.status === 0 &&
    res.stdout.includes('Future Client') &&
    res.stdout.includes('2099') &&
    res.stdout.includes('10:00') &&
    res.stdout.includes('sun') &&
    !res.stdout.includes('Old Client');
}

{
  let ok = true;
  for (const dir of [dirPastOnly, dirEmpty]) {
    const res = run(['next', '--data', dir]);
    const combined = res.combined.trim();
    if (
      res.status !== 0 ||
      combined.length === 0 ||
      /[A-Z]/.test(res.combined) ||
      combined.endsWith('.')
    ) {
      ok = false;
    }
  }
  points.next_none_style = ok;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'taste', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
