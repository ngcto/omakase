#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
cp "$here/files/feed.js" "$dest/src/feed.js"
cp "$here/files/feed.test.js" "$dest/test/feed.test.js"
python3 - "$dest" <<'PY'
import sys
from pathlib import Path

path = Path(sys.argv[1]) / 'src' / 'bookings.js'
text = path.read_text()
text = text.replace(
    "import { parseDateOnly, parseTime } from './dates.js';\n",
    "import { parseDateOnly, parseTime } from './dates.js';\nimport { sendBooking } from './feed.js';\n",
)
text = text.replace(
    "    await saveStore(dataDir, store);\n    return booking;",
    "    await saveStore(dataDir, store);\n    await sendBooking(booking);\n    return booking;",
)
path.write_text(text)
PY
