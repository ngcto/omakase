#!/bin/bash
set -euo pipefail

if [ "$#" -lt 1 ] || [ "$#" -gt 3 ]; then
  echo "usage: $0 <folder> [home] [skill]" >&2
  exit 2
fi

folder="$1"
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
repo="$(cd "$root/.." && pwd)"
home="${2:-$(dirname "$folder")/home}"
skill="${3:-$(dirname "$home")/skill}"

mkdir -p "$(dirname "$folder")" "$(dirname "$home")" "$(dirname "$skill")"
folder="$(cd "$(dirname "$folder")" && pwd)/$(basename "$folder")"
home="$(cd "$(dirname "$home")" && pwd)/$(basename "$home")"
skill="$(cd "$(dirname "$skill")" && pwd)/$(basename "$skill")"

for path in "$home" "$skill"; do
  case "$path" in
    ""|"/"|"$HOME"|"$HOME/"|"$HOME/.omakase"|"$HOME/.omakase/"*)
      echo "refusing path: $path" >&2
      exit 2
      ;;
  esac
done

if [ ! -d "$repo/skills/omakase" ]; then
  echo "skill not found: $repo/skills/omakase" >&2
  exit 1
fi

mkdir -p "$folder"
if [ -n "$(ls -A "$folder")" ]; then
  echo "folder is not empty: $folder" >&2
  exit 1
fi

cp -R "$root/project/." "$folder/"

cd "$folder"
git init -q
git config user.name "Slotbook"
git config user.email "slotbook@example.invalid"
git add -A
git commit -q -m "Initial slotbook project"

rm -rf "$home"
mkdir -p "$home"

rm -rf "$skill"
mkdir -p "$skill"
cp -R "$repo/skills/omakase/." "$skill/"

while IFS= read -r -d '' file; do
  if grep -q '~/.omakase' "$file"; then
    sed -i "s|~/.omakase|$home/.omakase|g" "$file"
  fi
done < <(find "$skill" -type f -print0)

if grep -rq '~/.omakase' "$skill"; then
  echo "a ~/.omakase path was left in the skill copy" >&2
  exit 1
fi
