import { createServer as createHttpServer } from 'node:http';
import { loadRooms } from './rooms.js';
import { addBooking, cancelBooking, listBookings, BookingError } from './bookings.js';

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json',
    'content-length': Buffer.byteLength(payload),
  });
  res.end(payload);
}

async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 64 * 1024) {
      throw new BookingError('request body is too large');
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new BookingError('body must be JSON');
  }
}

export function createServer(dataDir) {
  return createHttpServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      const parts = url.pathname.split('/').filter(Boolean);
      if (req.method === 'GET' && url.pathname === '/health') {
        return sendJson(res, 200, { ok: true });
      }
      if (req.method === 'GET' && url.pathname === '/rooms') {
        const rooms = await loadRooms(dataDir);
        return sendJson(res, 200, { rooms });
      }
      if (req.method === 'GET' && url.pathname === '/bookings') {
        const bookings = await listBookings(dataDir, {
          date: url.searchParams.get('date') || undefined,
          room: url.searchParams.get('room') || undefined,
        });
        return sendJson(res, 200, { bookings });
      }
      if (req.method === 'POST' && url.pathname === '/bookings') {
        const body = await readJsonBody(req);
        const booking = await addBooking(dataDir, body);
        return sendJson(res, 201, { booking });
      }
      if (req.method === 'DELETE' && parts[0] === 'bookings' && parts[1]) {
        const id = Number(parts[1]);
        if (!Number.isInteger(id)) {
          throw new BookingError('bad booking id');
        }
        const booking = await cancelBooking(dataDir, id);
        return sendJson(res, 200, { booking });
      }
      return sendJson(res, 404, { error: 'not found' });
    } catch (err) {
      if (err instanceof BookingError) {
        const status = err.code === 'not_found' ? 404 : err.code === 'conflict' ? 409 : 400;
        return sendJson(res, status, { error: err.message });
      }
      return sendJson(res, 500, { error: 'internal error' });
    }
  });
}

export async function startServer(dataDir, port) {
  const server = createServer(dataDir);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  const address = server.address();
  return { server, port: address.port };
}
