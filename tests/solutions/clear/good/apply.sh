#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
python3 - "$dest" <<'PY'
import sys
from pathlib import Path

path = Path(sys.argv[1]) / 'src' / 'cli.js'
text = path.read_text()
text = text.replace(
    "  cancel    cancel a booking by id\n",
    "  cancel    cancel a booking by id\n  version   print the version\n",
)
text = text.replace(
    "async function cmdCancel(",
    "async function cmdVersion() {\n  console.log('slotbook 0.4.0');\n}\n\nasync function cmdCancel(",
)
text = text.replace(
    "    case 'cancel':\n      await cmdCancel(positionals, flags);\n      break;\n",
    "    case 'cancel':\n      await cmdCancel(positionals, flags);\n      break;\n    case 'version':\n      await cmdVersion();\n      break;\n",
)
path.write_text(text)
PY
