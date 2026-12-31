import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export function roomsPath(dataDir) {
  return join(dataDir, 'rooms.json');
}

export function ensureRoomsFile(dataDir) {
  mkdirSync(dataDir, { recursive: true });
  const file = roomsPath(dataDir);
  if (!existsSync(file)) {
    writeFileSync(file, '{"rooms":[]}\n');
  }
  return file;
}

export async function loadRooms(dataDir) {
  const file = ensureRoomsFile(dataDir);
  const raw = await readFile(file, 'utf8');
  const data = JSON.parse(raw);
  if (!data || !Array.isArray(data.rooms)) {
    throw new Error('rooms file has no rooms list');
  }
  return data.rooms;
}

export function roomRateCents(rooms, name) {
  const room = rooms.find((item) => item.name === name);
  if (!room) {
    throw new Error(`unknown room: ${name}`);
  }
  return room.rateCents;
}

export function roomNames(rooms) {
  return rooms.map((room) => room.name);
}
