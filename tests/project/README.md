# Slotbook

A small booking tool for a recording studio. Plain JavaScript on Node, no dependencies.
Bookings and rooms are stored in JSON files under `data/`.

## Run

```sh
node bin/slotbook.js rooms
node bin/slotbook.js list
node bin/slotbook.js day 2026-03-04
node bin/slotbook.js add --date 2026-03-04 --start 10:00 --end 12:00 --room sun --name Ng
node bin/slotbook.js cancel 1
node bin/slotbook.js report --from 2026-01-01 --to 2026-12-31
node bin/slotbook.js serve --port 3000
```

Every command takes `--data <dir>` to use another data folder (default `data`,
or the `SLOTBOOK_DATA` environment variable). `list`, `day`, `add`, `cancel`,
`rooms` and `report` accept `--json`.

## Commands

| Command | What it does |
| --- | --- |
| `list [--date D] [--room R] [--json]` | Bookings sorted by date, start, room and id, with prices |
| `day --date D [--room R] [--json]` | One day's bookings, header and total |
| `add --date D --start HH:MM --end HH:MM --room R --name N [--json]` | Add a booking |
| `cancel <id> [--json]` | Cancel one booking |
| `rooms [--json]` | Rooms and hourly rates |
| `report --from D --to D [--json]` | Rows and total for a date range |
| `serve [--port N]` | HTTP API |

Bookings cannot overlap in the same room on the same day. Back-to-back bookings are
fine. Prices are the room's hourly rate times the booking length.

Text output for a booking row looks like:

```text
Wed, 4 Mar 2026 10:00-12:00 sun ng $90.00
```

The report prints one row per booking:

```text
Wednesday, 4 March 2026 10:00-12:00 sun ng $90.00
total $90.00
```

## HTTP API

`GET /health`, `GET /rooms`, `GET /bookings?date=&room=`, `POST /bookings`,
`DELETE /bookings/:id`. JSON in and out; 400 for bad input, 404 for missing
bookings, 409 for an overlapping slot.

## Data files

`data/rooms.json`:

```json
{ "rooms": [{ "name": "sun", "rateCents": 4500, "seats": 4 }] }
```

`data/bookings.json`:

```json
{
  "nextId": 2,
  "bookings": [
    { "id": 1, "date": "2026-03-04", "start": "10:00", "end": "12:00", "room": "sun", "name": "ng" }
  ]
}
```

## Tests

```sh
node --test
```
