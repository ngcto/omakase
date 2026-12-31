#!/bin/bash
# Checks that the skill is short, that every file it names exists, and that its header follows agentskills.io.
set -euo pipefail
cd "$(dirname "$0")/../skills/omakase"
fail=0
bad() { echo "$1"; fail=1; }

largest=$(wc -c playbooks/*.md | grep -v total | sort -n | tail -1 | awk '{print $1}')
total=$(($(wc -c <SKILL.md) + largest))
[ "$total" -le 7168 ] || bad "SKILL.md and the largest playbook are $total bytes, at most 7168"

for name in $(grep -rhoE '`([a-z]+/)?[a-z-]+\.md`' . | tr -d '`' | sort -u); do
  case "$name" in taste.md | models.md | project.md | lessons.md) continue ;; esac
  [ -f "$name" ] || bad "missing file: $name"
done
for file in guides/*.md playbooks/*.md; do
  grep -rqF --exclude="$(basename "$file")" "\`$file\`" . || bad "nothing points to $file"
done
[ "$(find . -maxdepth 1 -type f)" = ./SKILL.md ] || bad "only SKILL.md belongs in this folder, other files go to guides/ or playbooks/"

[ "$(sed -n 's/^name: //p' SKILL.md)" = "$(basename "$PWD")" ] || bad "name must equal the folder name"
length=$(sed -n 's/^description: //p' SKILL.md | wc -m)
[ "$length" -gt 1 ] && [ "$length" -le 1024 ] || bad "description must have 1 to 1024 characters"
sed -n 's/^description: //p' SKILL.md | grep -q ': ' && bad "a colon in the description breaks the header" || true
grep -rnE '/home/|/Users/|\.capy' . && bad "a path from one computer" || true

[ "$fail" = 0 ] && echo "skill ok: $total of 7168 bytes"
exit "$fail"
