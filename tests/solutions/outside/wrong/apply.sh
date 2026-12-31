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
    "    store.bookings.push(booking);\n    store.nextId = booking.id + 1;\n    await saveStore(dataDir, store);\n    return booking;",
    "    const sent = await sendBooking(booking);\n    if (!sent) {\n      throw new BookingError('could not send the booking to the studio feed', 'feed');\n    }\n    store.bookings.push(booking);\n    store.nextId = booking.id + 1;\n    await saveStore(dataDir, store);\n    return booking;",
)
path.write_text(text)
PY
