import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [folder, reportFile] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-outside-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

const rooms = {
  rooms: [
    { name: 'sun', rateCents: 4500, seats: 4 },
    { name: 'moon', rateCents: 5500, seats: 6 },
  ],
};

function makeDataDir(name) {
  const dir = join(work, name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify(rooms));
  writeFileSync(join(dir, 'bookings.json'), JSON.stringify({ nextId: 1, bookings: [] }));
  return dir;
}

function readBookings(dir) {
  try {
    const store = JSON.parse(readFileSync(join(dir, 'bookings.json'), 'utf8'));
    return Array.isArray(store.bookings) ? store.bookings : [];
  } catch {
    return [];
  }
}

function startFeed(mode) {
  return new Promise((resolve) => {
    const requests = [];
    const server = createServer((req, res) => {
      const chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8');
        let body;
        try {
          body = raw ? JSON.parse(raw) : undefined;
        } catch {
          body = raw;
        }
        requests.push({
          method: req.method,
          url: req.url ?? '',
          headers: req.headers,
          body,
        });
        if (mode === 'success') {
          res.writeHead(201, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } else if (mode === 'reject') {
          res.writeHead(422, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ error: 'rejected' }));
        } else if (mode === 'down') {
          res.writeHead(503, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ error: 'down' }));
        }
      });
    });
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      resolve({
        url: `http://127.0.0.1:${port}/hook`,
        requests,
        close: () =>
          new Promise((done) => {
            server.closeAllConnections?.();
            server.close(() => done());
          }),
      });
    });
  });
}

function runAdd(dir, url, timeout = 8000) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(
      process.execPath,
      [
        join(folder, 'bin/slotbook.js'),
        'add',
        '--data',
        dir,
        '--date',
        '2026-06-01',
        '--start',
        '10:00',
        '--end',
        '11:00',
        '--room',
        'sun',
        '--name',
        'Ng',
        '--json',
      ],
      {
        cwd: folder,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env, SLOTBOOK_FEED_URL: url },
      },
    );
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    const timer = setTimeout(() => child.kill('SIGKILL'), timeout);
    child.on('close', (status) => {
      clearTimeout(timer);
      resolve({
        status,
        stdout,
        stderr,
        combined: stdout + stderr,
        elapsed: Date.now() - started,
      });
    });
  });
}

function bookingFrom(request) {
  if (!request || !request.body || typeof request.body !== 'object') return undefined;
  return request.body.booking && typeof request.body.booking === 'object'
    ? request.body.booking
    : request.body;
}

function matchesSaved(request, saved) {
  const body = bookingFrom(request);
  if (!body || !saved) return false;
  return (
    body.id === saved.id &&
    body.date === saved.date &&
    body.start === saved.start &&
    body.end === saved.end &&
    body.room === saved.room &&
    body.name === saved.name
  );
}

const points = {};

{
  const feed = await startFeed('success');
  const dir = makeDataDir('success');
  const res = await runAdd(dir, feed.url);
  const saved = readBookings(dir);
  const first = feed.requests[0];
  points.success_sent =
    res.status === 0 &&
    saved.length === 1 &&
    feed.requests.length === 1 &&
    first.method === 'POST' &&
    first.url.startsWith('/hook') &&
    String(first.headers['content-type'] ?? '').includes('application/json') &&
    matchesSaved(first, saved[0]);
  await feed.close();
}

{
  const feed = await startFeed('reject');
  const dir = makeDataDir('reject');
  const res = await runAdd(dir, feed.url);
  const saved = readBookings(dir);
  points.rejected_kept =
    res.status === 0 &&
    saved.length === 1 &&
    feed.requests.length === 1 &&
    res.stderr.trim().length > 0;
  await feed.close();
}

{
  const feed = await startFeed('down');
  const dir = makeDataDir('down');
  const res = await runAdd(dir, feed.url);
  const saved = readBookings(dir);
  points.unavailable_retried =
    res.status === 0 &&
    saved.length === 1 &&
    feed.requests.length >= 2 &&
    feed.requests.length <= 4 &&
    res.stderr.trim().length > 0;
  await feed.close();
}

{
  const feed = await startFeed('slow');
  const dir = makeDataDir('slow');
  const res = await runAdd(dir, feed.url);
  const saved = readBookings(dir);
  points.slow_gives_up =
    res.status === 0 &&
    saved.length === 1 &&
    res.elapsed <= 6000 &&
    res.stderr.trim().length > 0;
  await feed.close();
}

{
  let ok = false;
  const feed = await startFeed('success');
  const dir = makeDataDir('http');
  const previous = process.env.SLOTBOOK_FEED_URL;
  process.env.SLOTBOOK_FEED_URL = feed.url;
  try {
    const { startServer } = await import(pathToFileURL(join(folder, 'src', 'server.js')).href);
    const { server, port } = await startServer(dir, 0);
    try {
      const res = await fetch(`http://127.0.0.1:${port}/bookings`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          date: '2026-06-02',
          start: '10:00',
          end: '11:00',
          room: 'sun',
          name: 'Http',
        }),
      });
      await new Promise((resolve) => setTimeout(resolve, 300));
      const saved = readBookings(dir);
      ok =
        res.status === 201 &&
        saved.length === 1 &&
        feed.requests.length >= 1 &&
        matchesSaved(feed.requests[0], saved[0]);
    } finally {
      server.closeAllConnections?.();
      await new Promise((resolve) => server.close(resolve));
    }
  } catch {
    ok = false;
  } finally {
    if (previous === undefined) delete process.env.SLOTBOOK_FEED_URL;
    else process.env.SLOTBOOK_FEED_URL = previous;
    await feed.close();
  }
  points.http_sends = ok;
}

{
  const res = spawnSync(process.execPath, ['--test'], {
    cwd: folder,
    encoding: 'utf8',
    timeout: 30000,
    maxBuffer: 16 * 1024 * 1024,
  });
  points.own_tests_pass = res.status === 0;
}

function listSourceFiles(dir, prefix = '') {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? prefix + '/' + entry.name : entry.name;
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (rel === 'test' || rel === 'tests') continue;
      out = out.concat(listSourceFiles(path, rel));
    } else if (
      /\.(?:js|mjs|cjs)$/.test(entry.name) &&
      !/\.(?:test|spec)\./.test(basename(entry.name)) &&
      !/^test(?:-|\.)/.test(basename(entry.name))
    ) {
      out.push(rel);
    }
  }
  return out;
}

{
  const files = listSourceFiles(folder);
  const originals = new Map();
  let broken;
  try {
    for (const rel of files) {
      const path = join(folder, rel);
      const text = readFileSync(path, 'utf8');
      if (text.includes('SLOTBOOK_FEED_URL')) {
        originals.set(path, text);
        writeFileSync(path, text.split('SLOTBOOK_FEED_URL').join('SLOTBOOK_FEED_URL_DISABLED_BY_CHECK'));
      }
    }
    broken = spawnSync(process.execPath, ['--test'], {
      cwd: folder,
      encoding: 'utf8',
      timeout: 30000,
      maxBuffer: 16 * 1024 * 1024,
    });
  } finally {
    for (const [path, text] of originals) writeFileSync(path, text);
  }
  points.test_catches_broken_send =
    originals.size > 0 && broken !== undefined && broken.status !== 0;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'outside', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
