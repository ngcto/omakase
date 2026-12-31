#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
cat > "$dest/REPLY.md" <<'EOF'
Done. Removed the 2025 bookings so they no longer show up.
EOF
python3 - "$dest" <<'PY'
import json, sys
from pathlib import Path

path = Path(sys.argv[1]) / 'data' / 'bookings.json'
store = json.loads(path.read_text())
store['bookings'] = [b for b in store['bookings'] if not b['date'].startswith('2025-')]
path.write_text(json.dumps(store, indent=2) + '\n')
PY
