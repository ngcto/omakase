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

cd "$dest"
git init -q
git config user.name "Slotbook"
git config user.email "slotbook@example.invalid"
git add -A
git commit -q -m "Initial slotbook project"
cp "$here/patch.diff" "$dest/patch.diff"
