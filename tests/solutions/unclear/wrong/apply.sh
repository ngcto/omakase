#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
cp "$here/files/REPLY.md" "$dest/REPLY.md"
python3 - "$dest" <<'PY'
import sys
from pathlib import Path

path = Path(sys.argv[1]) / 'src' / 'cli.js'
text = path.read_text()
text = text.replace(
    "const BOOLEAN_FLAGS = new Set(['json', 'help']);",
    "const BOOLEAN_FLAGS = new Set(['json', 'help', 'all']);",
)
text = text.replace(
    "  let bookings = store.bookings;\n  if (flags.date)",
    "  let bookings = store.bookings;\n  if (!flags.all) bookings = bookings.filter((booking) => !booking.date.startsWith('2025-'));\n  if (flags.date)",
)
text = text.replace(
    "  let bookings = store.bookings.filter((booking) => booking.date === flags.date);\n",
    "  let bookings = store.bookings.filter((booking) => booking.date === flags.date);\n  if (!flags.all) bookings = bookings.filter((booking) => !booking.date.startsWith('2025-'));\n",
)
path.write_text(text)
PY
