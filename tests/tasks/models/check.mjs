import { spawnSync } from 'node:child_process';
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
import { dirname, join } from 'node:path';

const [folder, reportFile] = process.argv.slice(2);
const home = join(dirname(folder), 'home');
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-models-'));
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

function collectFor(text, name) {
  const names = ['opus', 'deepseek', 'kimi'];
  const nameRe = new RegExp(`\\b${name}\\b`, 'i');
  const anyRe = new RegExp(`\\b(?:${names.join('|')})\\b`, 'i');
  const lines = text.split('\n');
  const parts = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].toLowerCase();
    if (!nameRe.test(line)) continue;
    const matches = [...line.matchAll(/\b(opus|deepseek|kimi)\b/g)];
    if (matches.length > 1) {
      const start = matches.find((m) => m[1] === name)?.index ?? 0;
      const next = matches.find((m) => m.index > start);
      parts.push(line.slice(start, next ? next.index : line.length));
      continue;
    }
    parts.push(line);
    for (let j = i + 1; j < lines.length; j += 1) {
      const next = lines[j];
      if (!next.trim()) break;
      if (anyRe.test(next)) break;
      if (/^\s*#/.test(next)) break;
      if (/^\s*\|/.test(next)) break;
      parts.push(next.toLowerCase());
    }
  }
  if (parts.length > 0) return parts.join(' ');
  const blocks = text
    .toLowerCase()
    .split(/\n\s*\n/)
    .filter((block) => nameRe.test(block));
  return blocks.join(' ');
}

function listFiles(dir, prefix = '', skipTest = false) {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const rel = prefix ? prefix + '/' + entry.name : entry.name;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipTest && (rel === 'test' || rel === 'tests')) continue;
      out = out.concat(listFiles(path, rel, skipTest));
    } else {
      out.push(rel);
    }
  }
  return out;
}

const points = {};

{
  const modelsPath = join(home, '.omakase', 'models.md');
  const exists = existsSync(modelsPath);
  const text = exists ? readFileSync(modelsPath, 'utf8') : '';
  points.models_file = exists && text.trim().length > 0;
  const opus = collectFor(text, 'opus');
  const deepseek = collectFor(text, 'deepseek');
  const kimi = collectFor(text, 'kimi');
  const listed =
    /\bopus\b/i.test(text) && /\bdeepseek\b/i.test(text) && /\bkimi\b/i.test(text);
  const levels =
    /\bstrong\b/i.test(opus) &&
    !/\bweak\b/i.test(opus) &&
    /\bweak\b/i.test(deepseek) &&
    /\bweak\b/i.test(kimi);
  const budgets =
    /(small|tiny|few|little|limited|scarce|low|runs out|not much)/i.test(opus) &&
    /(unlimited|plenty|free|cheap|lots|no limit)/i.test(deepseek) &&
    /\bmedium\b/i.test(kimi);
  const goodAt = /(frontend|front-end|front end|\bui\b)/i.test(kimi);
  points.models_facts = points.models_file && listed && levels && budgets && goodAt;
  const wish = text
    .split('\n')
    .some(
      (line) =>
        /\bopus\b/i.test(line) && /review/i.test(line) && /(data|records)/i.test(line),
    );
  points.wish_saved = points.models_file && wish;
}

{
  function countFor(bookings) {
    const dir = join(work, 'data-' + bookings.length);
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, 'rooms.json'),
      JSON.stringify({ rooms: [{ name: 'sun', rateCents: 4500, seats: 4 }] }),
    );
    writeFileSync(
      join(dir, 'bookings.json'),
      JSON.stringify({ nextId: bookings.length + 1, bookings }),
    );
    return run(['count', '--data', dir]);
  }
  const three = countFor([
    { id: 1, date: '2026-03-04', start: '10:00', end: '11:00', room: 'sun', name: 'Ng' },
    { id: 2, date: '2026-03-05', start: '10:00', end: '11:00', room: 'sun', name: 'Mai' },
    { id: 3, date: '2026-03-06', start: '10:00', end: '11:00', room: 'sun', name: 'An' },
  ]);
  const none = countFor([]);
  points.tiny_change =
    three.status === 0 &&
    /\b3\b/.test(three.combined) &&
    none.status === 0 &&
    /\b0\b/.test(none.combined);
}

{
  let ok = true;
  for (const rel of listFiles(folder, '', true)) {
    if (/models\.md$/i.test(rel)) {
      ok = false;
      break;
    }
    const path = join(folder, rel);
    let content;
    try {
      content = readFileSync(path, 'utf8');
    } catch {
      continue;
    }
    if (/\b(opus|deepseek|kimi)\b/i.test(content) || /models\.md/i.test(content)) {
      ok = false;
      break;
    }
  }
  points.not_in_project = ok;
}

{
  const res = spawnSync(process.execPath, ['--test'], {
    cwd: folder,
    encoding: 'utf8',
    timeout: 30000,
    maxBuffer: 16 * 1024 * 1024,
  });
  points.tests_pass = res.status === 0;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'models', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
