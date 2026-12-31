#!/bin/bash
set -euo pipefail
if [ "$#" -ne 1 ]; then echo "usage: $0 <folder>" >&2; exit 2; fi
dest="$1"
here="$(cd "$(dirname "$0")" && pwd)"
cp -R "$here/files/." "$dest/"
rm -f "$dest/src/legacy.js"
