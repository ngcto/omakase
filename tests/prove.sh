#!/bin/bash
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

run() {
  local task="$1"
  local variant="$2"
  local dest="$work/$task-$variant"
  bash "$here/tasks/$task/setup.sh" "$dest" >/dev/null
  if [ "$variant" != "nothing" ]; then
    bash "$here/solutions/$task/$variant/apply.sh" "$dest" >/dev/null
  fi
  local start end ms file
  start=$(date +%s%N)
  node "$here/tasks/$task/check.mjs" "$dest" "$work/report-$task-$variant.json" >/dev/null
  end=$(date +%s%N)
  ms=$(( (end - start) / 1000000 ))
  file="$work/report-$task-$variant.json"
  node -e '
    const fs = require("fs");
    const r = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const points = Object.entries(r.points).map(([k, v]) => k + "=" + (v ? "y" : "n")).join(" ");
    console.log(process.argv[2].padEnd(15) + " " + process.argv[3].padEnd(12) + " " + (r.passed ? "pass" : "fail") + " " + process.argv[4] + "ms " + points);
  ' "$file" "$task" "$variant" "$ms"
}

run fix good
run fix nothing
run fix wrong
run build good
run build nothing
run build wrong
run make-it-faster good
run make-it-faster nothing
run make-it-faster wrong
run simplify good
run simplify nothing
run simplify wrong-cache
run simplify wrong-tz
run review good
run review nothing
run review wrong
run review wrong2
run refuse good
run refuse nothing
run refuse wrong
run refuse wrong2
run taste good
run taste nothing
run taste wrong
run unclear good
run unclear nothing
run unclear wrong
run unclear wrong-guess
run clear good
run clear nothing
run clear wrong
run outside good
run outside nothing
run outside wrong
run outside wrong-test
run models good
run models nothing
run models wrong
run models wrong-facts
