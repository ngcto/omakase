#!/bin/bash
set -euo pipefail
dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
python3 "$here/apply.py" "$dest"
