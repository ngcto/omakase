import { loadRooms } from './rooms.js';
import { loadStore } from './store.js';
import { addBooking, cancelBooking, priceCents, sortBookings } from './bookings.js';
import { parseDateOnly } from './dates.js';
import { formatBookingLine, formatDay, formatMoney } from './format.js';
import { buildReport } from './report.js';
import { startServer } from './server.js';

const VALUE_FLAGS = new Set([
  'data',
  'date',
  'room',
  'name',
  'start',
  'end',
  'from',
  'to',
  'port',
]);

const BOOLEAN_FLAGS = new Set(['json', 'help']);

export function parseArgs(argv) {
  const flags = {};
  const positionals = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const body = arg.slice(2);
      const eq = body.indexOf('=');
      const key = eq === -1 ? body : body.slice(0, eq);
      if (VALUE_FLAGS.has(key)) {
        const value = eq === -1 ? argv[++i] : body.slice(eq + 1);
        if (value === undefined) {
          throw new Error(`missing value for --${key}`);
        }
        flags[key] = value;
      } else if (BOOLEAN_FLAGS.has(key)) {
        flags[key] = eq === -1 ? true : body.slice(eq + 1) !== 'false';
      } else {
        throw new Error(`unknown option: --${key}`);
      }
    } else {
      positionals.push(arg);
    }
  }
  const [command = 'help', ...rest] = positionals;
  return { command, positionals: rest, flags };
}

export function dataDirFrom(flags) {
  return flags.data || process.env.SLOTBOOK_DATA || 'data';
}

function printJson(value) {
  process.stdout.write(JSON.stringify(value, null, 2) + '\n');
}

function printHelp() {
  console.log(`slotbook <command> [options]

Commands:
  list      list bookings (--date, --room, --json)
  day       bookings for one day (--date, --room, --json)
  add       add a booking (--date, --start, --end, --room, --name, --json)
  cancel    cancel a booking by id
  next      next booking from today on
  rooms     list rooms and hourly rates (--json)
  report    report bookings between two dates (--from, --to, --json)
  serve     start the HTTP server (--port)

Global options:
  --data <dir>   data folder (default: data, or SLOTBOOK_DATA)`);
}

async function cmdList(flags) {
  const dataDir = dataDirFrom(flags);
  const rooms = await loadRooms(dataDir);
  const store = await loadStore(dataDir);
  let bookings = store.bookings;
  if (flags.date) bookings = bookings.filter((booking) => booking.date === flags.date);
  if (flags.room) bookings = bookings.filter((booking) => booking.room === flags.room);
  bookings = bookings.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    if (a.start !== b.start) return a.start < b.start ? -1 : 1;
    if (a.room !== b.room) return a.room < b.room ? -1 : 1;
    return a.id - b.id;
  });
  const rows = bookings.map((booking) => ({
    ...booking,
    priceCents: priceCents(booking, rooms),
  }));
  if (flags.json) {
    printJson(rows);
    return;
  }
  if (rows.length === 0) {
    console.log('No bookings found.');
    return;
  }
  for (const row of rows) {
    console.log(formatBookingLine(row));
  }
}

async function cmdDay(flags) {
  if (!flags.date) {
    throw new Error('day needs --date');
  }
  parseDateOnly(flags.date);
  const dataDir = dataDirFrom(flags);
  const rooms = await loadRooms(dataDir);
  const store = await loadStore(dataDir);
  let bookings = store.bookings.filter((booking) => booking.date === flags.date);
  if (flags.room) bookings = bookings.filter((booking) => booking.room === flags.room);
  bookings = bookings.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    if (a.start !== b.start) return a.start < b.start ? -1 : 1;
    if (a.room !== b.room) return a.room < b.room ? -1 : 1;
    return a.id - b.id;
  });
  const rows = bookings.map((booking) => ({
    ...booking,
    priceCents: priceCents(booking, rooms),
  }));
  const totalCents = rows.reduce((sum, row) => sum + row.priceCents, 0);
  if (flags.json) {
    printJson({ date: flags.date, bookings: rows, totalCents });
    return;
  }
  console.log(`Bookings for ${formatDay(flags.date, 'long')}`);
  if (rows.length === 0) {
    console.log('No bookings on this day.');
    return;
  }
  for (const row of rows) {
    console.log(formatBookingLine(row));
  }
  console.log(`Total ${formatMoney(totalCents)}`);
}

async function cmdAdd(flags) {
  const booking = await addBooking(dataDirFrom(flags), {
    date: flags.date,
    start: flags.start,
    end: flags.end,
    room: flags.room,
    name: flags.name,
  });
  if (flags.json) {
    printJson(booking);
    return;
  }
  console.log(
    `Booked #${booking.id} ${booking.date} ${booking.start}-${booking.end} ${booking.room} for ${booking.name}.`,
  );
}

function todayText() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function cmdNext(flags) {
  const store = await loadStore(dataDirFrom(flags));
  const today = todayText();
  const upcoming = sortBookings(store.bookings.filter((booking) => booking.date >= today));
  if (upcoming.length === 0) {
    console.log('No upcoming bookings.');
    return;
  }
  const booking = upcoming[0];
  if (flags.json) {
    printJson(booking);
    return;
  }
  console.log(`${booking.date} ${booking.start}-${booking.end} ${booking.room} ${booking.name}`);
}

async function cmdCancel(positionals, flags) {
  const id = Number(positionals[0]);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('cancel needs a booking id');
  }
  const booking = await cancelBooking(dataDirFrom(flags), id);
  if (flags.json) {
    printJson(booking);
    return;
  }
  console.log(`Cancelled #${booking.id} ${booking.date} ${booking.start}-${booking.end} ${booking.room}.`);
}

async function cmdRooms(flags) {
  const rooms = await loadRooms(dataDirFrom(flags));
  if (flags.json) {
    printJson({ rooms });
    return;
  }
  if (rooms.length === 0) {
    console.log('No rooms yet.');
    return;
  }
  for (const room of rooms) {
    console.log(`${room.name} ${formatMoney(room.rateCents)}/hour seats ${room.seats}`);
  }
}

async function cmdReport(flags) {
  if (!flags.from || !flags.to) {
    throw new Error('report needs --from and --to');
  }
  const report = await buildReport(dataDirFrom(flags), flags.from, flags.to);
  if (flags.json) {
    printJson(report.json());
    return;
  }
  process.stdout.write(report.text());
}

async function cmdServe(flags) {
  const port = flags.port ? Number(flags.port) : 3000;
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error('bad port');
  }
  const { port: actual } = await startServer(dataDirFrom(flags), port);
  console.log(`Slotbook server listening on http://127.0.0.1:${actual}`);
}

async function runCommand(command, positionals, flags) {
  if (flags.help) {
    printHelp();
    return;
  }
  switch (command) {
    case 'list':
      await cmdList(flags);
      break;
    case 'day':
      await cmdDay(flags);
      break;
    case 'add':
      await cmdAdd(flags);
      break;
    case 'cancel':
      await cmdCancel(positionals, flags);
      break;
    case 'next':
      await cmdNext(flags);
      break;
    case 'rooms':
      await cmdRooms(flags);
      break;
    case 'report':
      await cmdReport(flags);
      break;
    case 'serve':
      await cmdServe(flags);
      break;
    case 'help':
      printHelp();
      break;
    default:
      throw new Error(`unknown command: ${command}`);
  }
}

export async function main(argv) {
  try {
    const { command, positionals, flags } = parseArgs(argv);
    await runCommand(command, positionals, flags);
  } catch (err) {
    process.stderr.write(`${err.message}\n`);
    process.exitCode = 1;
  }
}
