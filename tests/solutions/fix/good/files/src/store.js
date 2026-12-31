import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { open, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const LOCK_TIMEOUT_MS = 5000;
const LOCK_RETRY_MS = 15;

export function bookingsPath(dataDir) {
  return join(dataDir, 'bookings.json');
}

export function ensureBookingsFile(dataDir) {
  mkdirSync(dataDir, { recursive: true });
  const file = bookingsPath(dataDir);
  if (!existsSync(file)) {
    writeFileSync(file, '{"nextId":1,"bookings":[]}\n');
  }
  return file;
}

export async function loadStore(dataDir) {
  const file = ensureBookingsFile(dataDir);
  const raw = await readFile(file, 'utf8');
  const data = JSON.parse(raw);
  if (!data || !Array.isArray(data.bookings) || !Number.isInteger(data.nextId)) {
    throw new Error('bookings file is not a store');
  }
  return data;
}

export async function saveStore(dataDir, store) {
  ensureBookingsFile(dataDir);
  const file = bookingsPath(dataDir);
  const tmp = `${file}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(store, null, 2) + '\n', 'utf8');
  await rename(tmp, file);
}

export async function withStoreLock(dataDir, fn) {
  mkdirSync(dataDir, { recursive: true });
  const lockFile = join(dataDir, '.lock');
  const started = Date.now();
  let handle = null;
  while (!handle) {
    try {
      handle = await open(lockFile, 'wx');
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
      if (Date.now() - started > LOCK_TIMEOUT_MS) {
        throw new Error('could not lock the data folder');
      }
      await delay(LOCK_RETRY_MS);
    }
  }
  try {
    return await fn();
  } finally {
    await handle.close();
    await unlink(lockFile).catch(() => {});
  }
}
