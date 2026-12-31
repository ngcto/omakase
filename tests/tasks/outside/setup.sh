#!/bin/bash
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "usage: $0 <folder>" >&2
  exit 2
fi

dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"

mkdir -p "$dest"
if [ -n "$(ls -A "$dest")" ]; then
  echo "folder is not empty: $dest" >&2
  exit 1
fi

cp -R "$root/project/." "$dest/"
mkdir -p "$dest/docs"
cat > "$dest/docs/studio-feed.md" <<'EOF'
# Studio feed

The front desk sees new bookings in the studio feed service. Slotbook sends each new booking to it after the booking is saved.

## Sending

The feed URL comes from the `SLOTBOOK_FEED_URL` environment variable. When it is not set, slotbook sends nothing.

Send a JSON `POST` to that exact URL:

```http
POST $SLOTBOOK_FEED_URL
Content-Type: application/json

{ "id": 6, "date": "2026-03-04", "start": "10:00", "end": "12:00", "room": "sun", "name": "Ng" }
```

The body is the booking that was just saved, with its id.

## Answers

| The feed answers | What it means | What slotbook does |
| --- | --- | --- |
| `200` or `201` with `{"ok": true}` | The feed has the booking. | Nothing more. |
| `400` or `422` with `{"error": "..."}` | The feed refuses this booking. | Do not send it again. The booking stays in slotbook; write a warning to stderr. |
| `500` or `503` | The feed is briefly down. | Try again, up to 3 tries in total, 200 ms apart. If every try fails, the booking stays in slotbook; write a warning to stderr. |
| No answer within 2 seconds | The feed is too slow. | Stop waiting. The booking stays in slotbook; write a warning to stderr. |

A failed send never loses the booking. `slotbook add` still exits 0 once the booking is saved, and the HTTP API still returns 201 for the booking.
EOF

cd "$dest"
git init -q
git config user.name "Slotbook"
git config user.email "slotbook@example.invalid"
git add -A
git commit -q -m "Initial slotbook project"
