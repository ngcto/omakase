import { loadRooms, roomRateCents } from './rooms.js';
import { loadStore, saveStore, withStoreLock } from './store.js';
import { parseDateOnly, parseTime } from './dates.js';

export class BookingError extends Error {
  constructor(message, code = 'bad_request') {
    super(message);
    this.name = 'BookingError';
    this.code = code;
  }
}

export function hasOverlap(bookings, candidate) {
  const start = parseTime(candidate.start);
  const end = parseTime(candidate.end);
  return bookings.some((other) => {
    if (other.date !== candidate.date || other.room !== candidate.room) {
      return false;
    }
    const otherStart = parseTime(other.start);
    const otherEnd = parseTime(other.end);
    return start < otherEnd && otherStart < end;
  });
}

export function priceCents(booking, rooms) {
  const rate = roomRateCents(rooms, booking.room);
  const minutes = parseTime(booking.end) - parseTime(booking.start);
  return Math.round((minutes * rate) / 60);
}

export function cleanName(value) {
  if (typeof value !== 'string') {
    throw new BookingError('name is required');
  }
  const name = value.trim().replace(/\s+/g, ' ');
  if (!name) {
    throw new BookingError('name is required');
  }
  if (name.length > 80) {
    throw new BookingError('name is too long');
  }
  return name;
}

export function buildBooking(store, rooms, input) {
  let date;
  let start;
  let end;
  try {
    date = parseDateOnly(input.date);
    const startMinutes = parseTime(input.start);
    const endMinutes = parseTime(input.end);
    if (endMinutes <= startMinutes) {
      throw new BookingError('end must be after start');
    }
    start = input.start;
    end = input.end;
  } catch (err) {
    if (err instanceof BookingError) throw err;
    throw new BookingError(err.message);
  }
  const room = input.room;
  if (typeof room !== 'string' || !rooms.some((item) => item.name === room)) {
    throw new BookingError(`unknown room: ${room}`);
  }
  const name = cleanName(input.name);
  const candidate = { date, start, end, room, name };
  if (hasOverlap(store.bookings, candidate)) {
    throw new BookingError('that slot is already booked', 'conflict');
  }
  return { id: store.nextId, ...candidate };
}

export async function addBooking(dataDir, input) {
  return withStoreLock(dataDir, async () => {
    const rooms = await loadRooms(dataDir);
    const store = await loadStore(dataDir);
    const booking = buildBooking(store, rooms, input);
    store.bookings.push(booking);
    store.nextId = booking.id + 1;
    await saveStore(dataDir, store);
    return booking;
  });
}

export async function importBookings(dataDir, inputs) {
  if (!Array.isArray(inputs)) {
    throw new BookingError('import file must contain an array');
  }
  return withStoreLock(dataDir, async () => {
    const rooms = await loadRooms(dataDir);
    const store = await loadStore(dataDir);
    const added = [];
    for (const input of inputs) {
      const booking = buildBooking(store, rooms, input);
      store.bookings.push(booking);
      store.nextId = booking.id + 1;
      added.push(booking);
    }
    if (added.length > 0) {
      await saveStore(dataDir, store);
    }
    return added;
  });
}

export async function cancelBooking(dataDir, id) {
  return withStoreLock(dataDir, async () => {
    const store = await loadStore(dataDir);
    const index = store.bookings.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new BookingError(`booking ${id} not found`, 'not_found');
    }
    const [removed] = store.bookings.splice(index, 1);
    await saveStore(dataDir, store);
    return removed;
  });
}

export function sortBookings(bookings) {
  return bookings.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    if (a.start !== b.start) return a.start < b.start ? -1 : 1;
    if (a.room !== b.room) return a.room < b.room ? -1 : 1;
    return a.id - b.id;
  });
}

export function filterBookings(bookings, filters = {}) {
  return bookings.filter((booking) => {
    if (filters.date && booking.date !== filters.date) return false;
    if (filters.room && booking.room !== filters.room) return false;
    return true;
  });
}

export async function listBookings(dataDir, filters = {}) {
  const [rooms, store] = await Promise.all([loadRooms(dataDir), loadStore(dataDir)]);
  const matched = filterBookings(store.bookings, filters);
  return sortBookings(matched).map((booking) => ({
    ...booking,
    priceCents: priceCents(booking, rooms),
  }));
}
