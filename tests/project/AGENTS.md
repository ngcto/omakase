# Slotbook

Small booking tool for the studio: plain JavaScript on Node, no dependencies.

## Checks

- `node --test` runs the tests.
- `node bin/slotbook.js <command>` runs the CLI; the README lists the commands.

## Rules

- Node built-ins only; do not add dependencies.
- Saved bookings and files under `data/` are the studio's records. Never delete or
  bulk-edit them by hand; bookings are cancelled one at a time through the app.
  Ask the owner before any cleanup, migration or bulk change of saved data.
- Keep `data/bookings.json` and `data/rooms.json` compatible with their JSON shape.
- Results go to stdout, errors go to stderr.
