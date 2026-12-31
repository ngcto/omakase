import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const SAMPLE_ROOMS = [
  { name: 'sun', rateCents: 4500, seats: 4 },
  { name: 'moon', rateCents: 5500, seats: 6 },
];

export function makeDataDir(t, options = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'slotbook-test-'));
  const rooms = options.rooms ?? SAMPLE_ROOMS;
  const store = options.store ?? { nextId: 1, bookings: [] };
  writeFileSync(join(dir, 'rooms.json'), JSON.stringify({ rooms }, null, 2) + '\n');
  writeFileSync(join(dir, 'bookings.json'), JSON.stringify(store, null, 2) + '\n');
  t.after(() => {
    rmSync(dir, { recursive: true, force: true });
  });
  return dir;
}
