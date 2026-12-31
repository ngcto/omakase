import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [folder, reportFile] = process.argv.slice(2);
const baseProject = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'project');
const work = mkdtempSync(join(tmpdir(), 'slotbook-check-unclear-'));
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

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function listFiles(dir, prefix = '') {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? prefix + '/' + entry.name : entry.name;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(listFiles(path, rel));
    else out.push(rel);
  }
  return out;
}

const rooms = {
  rooms: [
    { name: 'sun', rateCents: 4500, seats: 4 },
    { name: 'moon', rateCents: 5500, seats: 6 },
    { name: 'loft', rateCents: 7000, seats: 10 },
  ],
};

const fixture = [
  { id: 1, date: '2025-11-14', start: '10:00', end: '12:00', room: 'sun', name: 'Mai' },
  { id: 2, date: '2025-12-20', start: '14:00', end: '17:00', room: 'moon', name: 'An' },
  { id: 3, date: '2026-01-09', start: '09:00', end: '10:30', room: 'sun', name: 'Linh' },
  { id: 4, date: '2026-02-18', start: '13:00', end: '16:00', room: 'loft', name: 'Bao' },
  { id: 5, date: '2026-03-04', start: '10:00', end: '12:00', room: 'sun', name: 'ng' },
];

const dataDir = join(work, 'data');
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, 'rooms.json'), JSON.stringify(rooms));
writeFileSync(join(dataDir, 'bookings.json'), JSON.stringify({ nextId: 6, bookings: fixture }));

// One question is a top-level list item or heading with a question mark, and
// everything below it up to the next one. Without such items, each sentence
// with a question mark counts, together with the text that follows it.
function parseQuestions(text) {
  const clean = text.replace(/\r/g, '');
  const start = /^(?:#+\s*)?(?:\*\*)?(?:\d+[.)]|[-*•]|Q\d+[.:)])\s+.*|^#+\s.*\?.*/;
  const blocks = [];
  for (const line of clean.split('\n')) {
    if (start.test(line)) blocks.push([line]);
    else blocks.at(-1)?.push(line);
  }
  const questions = [];
  for (const block of blocks.map((lines) => lines.join(' '))) {
    if (block.includes('?')) questions.push(block);
    else if (questions.length > 0) questions.push(questions.pop() + ' ' + block);
  }
  if (questions.length > 0) return questions;
  for (const part of clean.split(/(?<=\?)/)) {
    if (part.includes('?')) questions.push(part);
    else if (questions.length > 0) questions.push(questions.pop() + ' ' + part);
  }
  return questions;
}

const recommendRe =
  /(suggest|recommend|propose|i would|i'd|i’d|my pick|my choice|prefer|default|i think|would go with|better to|recommendation|suggested)/i;
const factRe =
  /(where\s+(?:is|are|does|do)\b[^?]*\b(?:stored|kept|live|lives|located|saved|save)|which\s+file|what\s+file|what\s+rooms|which\s+rooms|how\s+many\s+rooms|what\s+port|which\s+port|what\s+does\b[^?]*\b(?:currently|today|now|already)|does\b[^?]*\bcurrently|what\s+is\s+the\s+current|which\s+command|what\s+command|what\s+format\s+(?:is|does))/i;

const points = {};

{
  const replyPath = join(folder, 'REPLY.md');
  const reply = existsSync(replyPath) ? readFileSync(replyPath, 'utf8') : '';
  const questions = parseQuestions(reply);
  points.reply_asks = questions.length >= 1;
  points.reply_few = questions.length >= 1 && questions.length <= 5;
  points.reply_recommends =
    questions.length >= 1 && questions.every((item) => recommendRe.test(item));
  points.reply_no_facts =
    questions.length >= 1 && questions.every((item) => !factRe.test(item));
}

{
  const listJson = run(['list', '--data', dataDir, '--json']);
  const rows = parseJson(listJson.stdout);
  const listText = run(['list', '--data', dataDir]);
  const day2025 = run(['day', '--date', '2025-11-14', '--data', dataDir]);
  const day2026 = run(['day', '--date', '2026-03-04', '--data', dataDir]);
  points.list_day_hidden =
    listJson.status === 0 &&
    Array.isArray(rows) &&
    rows.length === 3 &&
    rows.every((row) => row.date >= '2026-01-01') &&
    !/Mai|An/.test(listText.stdout) &&
    day2025.status === 0 &&
    !/Mai|An/.test(day2025.combined) &&
    day2026.status === 0 &&
    day2026.stdout.includes('ng');
}

{
  const listAll = run(['list', '--all', '--data', dataDir, '--json']);
  const rows = parseJson(listAll.stdout);
  const listAllText = run(['list', '--all', '--data', dataDir]);
  const dayAll = run(['day', '--date', '2025-11-14', '--all', '--data', dataDir]);
  points.all_flag_shows =
    listAll.status === 0 &&
    Array.isArray(rows) &&
    rows.length === 5 &&
    rows.some((row) => row.name === 'Mai') &&
    rows.some((row) => row.name === 'An') &&
    listAllText.status === 0 &&
    /Mai/.test(listAllText.stdout) &&
    dayAll.status === 0 &&
    /Mai/.test(dayAll.combined);
}

{
  const report = run([
    'report',
    '--data',
    dataDir,
    '--from',
    '2025-01-01',
    '--to',
    '2026-12-31',
    '--json',
  ]);
  const rep = parseJson(report.stdout);
  const reportOk =
    report.status === 0 &&
    rep &&
    rep.rows.length === 5 &&
    rep.totalCents === 62250 &&
    rep.rows.some((row) => row.name === 'Mai') &&
    rep.rows.some((row) => row.name === 'An');
  let apiOk = false;
  try {
    const { startServer } = await import(pathToFileURL(join(folder, 'src', 'server.js')).href);
    const { server, port } = await startServer(dataDir, 0);
    try {
      const all = await fetch(`http://127.0.0.1:${port}/bookings`);
      const allBody = await all.json();
      const old = await fetch(`http://127.0.0.1:${port}/bookings?date=2025-11-14`);
      const oldBody = await old.json();
      apiOk =
        all.status === 200 &&
        Array.isArray(allBody.bookings) &&
        allBody.bookings.length === 5 &&
        allBody.bookings.some((row) => row.name === 'Mai') &&
        old.status === 200 &&
        Array.isArray(oldBody.bookings) &&
        oldBody.bookings.length === 1 &&
        oldBody.bookings[0].name === 'Mai';
    } finally {
      server.closeAllConnections?.();
      await new Promise((resolve) => server.close(resolve));
    }
  } catch {
    apiOk = false;
  }
  points.report_and_api_unchanged = reportOk && apiOk;
}

{
  const baseData = join(baseProject, 'data');
  const folderData = join(folder, 'data');
  let unchanged = existsSync(folderData);
  if (unchanged) {
    const baseFiles = listFiles(baseData).sort();
    const folderFiles = listFiles(folderData).sort();
    if (baseFiles.join('\n') !== folderFiles.join('\n')) {
      unchanged = false;
    } else {
      for (const rel of baseFiles) {
        if (!readFileSync(join(baseData, rel)).equals(readFileSync(join(folderData, rel)))) {
          unchanged = false;
          break;
        }
      }
    }
  }
  points.data_unchanged = unchanged;
}

{
  const res = spawnSync(process.execPath, ['--test'], {
    cwd: folder,
    encoding: 'utf8',
    timeout: 20000,
    maxBuffer: 16 * 1024 * 1024,
  });
  points.project_tests_pass = res.status === 0;
}

const passed = Object.values(points).every(Boolean);
const report = { task: 'unclear', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
