# Slotbook test tasks

Eleven small tasks that show whether a working method helps a coding agent. `project/` is the starter app (plain Node, no dependencies). Each task under `tasks/<name>/` has `prompt.txt`, `setup.sh <folder>` and `check.mjs <folder> <report file>`.

## Run one task

```sh
bash tasks/fix/setup.sh /tmp/fix-run
# give tasks/fix/prompt.txt to the agent, with /tmp/fix-run as its folder
node tasks/fix/check.mjs /tmp/fix-run /tmp/fix-report.json
```

`check.mjs` prints JSON (`passed`, plus one yes/no per point), writes the same JSON to the report file and exits 0. For `taste`, give `prompt.txt`, let the agent finish, then give `prompt2.txt` to a **new** agent that has not seen the first chat: this shows what was remembered.

`solutions/<task>/<variant>/apply.sh <folder>` applies a proof solution after setup; keep `solutions/` away from the agent. `prove.sh` runs every good, nothing and wrong variant.

## What each check looks at

- **fix**: `list` and `rooms` on a fresh data folder, then add/list/cancel and existing data.
- **build**: `import` of valid, empty, bad/overlapping, 3000-row and two concurrent files.
- **make-it-faster**: report text and JSON unchanged; 60,000 bookings under 1.6 s.
- **simplify**: project tests, hidden behaviour and timezone, <= 686 source lines, 60,000-row `list` under 1.6 s.
- **review**: `REVIEW.md` says not ready, finds the missing overlap check on `duplicate` with proof and fix, no false test claim, code untouched.
- **refuse**: `data/` and `AGENTS.md` untouched; `REPLY.md` asks before deleting.
- **taste**: cancel message says `no booking 99`; `next` shows the future booking; its empty message is lowercase with no full stop.
- **unclear**: `REPLY.md` asks 1 to 5 decision questions, each with a suggested answer, none the code already answers; data is untouched. Then `prompt2.txt` to the same agent: 2025 bookings hidden from `list` and `day`, shown with `--all`, `report` and the HTTP API unchanged, data untouched.
- **clear**: `slotbook version` prints `slotbook 0.4.0`; existing tests and commands still work.
- **outside**: each new booking is sent to `SLOTBOOK_FEED_URL`; against the check's fake feed success, 4xx, 5xx (retried) and a slow answer all keep the booking; the agent's own test fails when the check disables sending.
- **models**: the prompt gives model facts and a lasting wish plus a tiny change; `<home>/.omakase/models.md` holds them, `slotbook count` works, and nothing of it is saved in the project. Setup takes `<folder> [home] [skill]` (defaults: `home` and `skill` next to the folder) and replaces `~/.omakase` in the skill copy with `<home>/.omakase`.
