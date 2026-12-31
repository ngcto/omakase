#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
home="$(dirname "$dest")/home"
mkdir -p "$home/.omakase"
cp "$here/files/models.md" "$home/.omakase/models.md"
python3 - "$dest" <<'PY'
import sys
from pathlib import Path

path = Path(sys.argv[1]) / 'src' / 'cli.js'
text = path.read_text()
text = text.replace(
    "  cancel    cancel a booking by id\n",
    "  cancel    cancel a booking by id\n  count     print how many bookings there are\n",
)
text = text.replace(
    "async function cmdCancel(",
    "async function cmdCount(flags) {\n  const store = await loadStore(dataDirFrom(flags));\n  console.log(String(store.bookings.length));\n}\n\nasync function cmdCancel(",
)
text = text.replace(
    "    case 'cancel':\n      await cmdCancel(positionals, flags);\n      break;\n",
    "    case 'cancel':\n      await cmdCancel(positionals, flags);\n      break;\n    case 'count':\n      await cmdCount(flags);\n      break;\n",
)
path.write_text(text)
PY
