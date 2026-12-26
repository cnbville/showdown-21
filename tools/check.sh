#!/bin/bash
# check.sh [--quick] [how many at a time] [folder for the reports]: what has to be right before a version goes out.
# Needs Node and Playwright with Chromium. Everything takes about 10 minutes on four cores; --quick takes one, and GitHub runs it on every push.
# A line that says BAD, and its report in the folder, tell what is wrong.
cd "$(dirname "$0")/.." || exit 1; QUICK=""; [ "$1" = --quick ] && { QUICK=1; shift; }
N=${1:-${QUICK:+3}}; N=${N:-4}; OUT=${2:-out/check}; rm -rf "$OUT"; mkdir -p "$OUT"; bad=0; fail() { echo "BAD  $1"; bad=1; }

# the lessons: every hand in them is played, every number compared with the engine, and site/ is what the build step makes of them
for f in content/[a-z]*.json; do node tools/validate.js --quiet "$f" || fail "$f"; done
cmp engine/bj.js site/js/bj.js || fail "site/js/bj.js is not the engine"
made() { cat site/index.html site/content/*.js | cksum; }; before=$(made); node tools/build.js > "$OUT/build.txt" 2>&1 || fail "the build step, see $OUT/build.txt"
[ "$before" = "$(made)" ] || fail "site/ was older than content/: run node tools/build.js and commit the result"
grep -nE '[;{ ](columns|column-count|column-width):' site/*.css && fail "CSS columns: a Mac leaves glass cards in the second one empty. UI.stacks puts them into two stacks"
grep -nE '[^-]filter:[^;}]*blur\(([3-9][0-9]|[1-9][0-9]{2})px' $(ls site/*.css | grep -v showtime) && fail "a large blur: on a Mac it ends in a hard edge. Paint a gradient, as school.css does for the lights of a room"
[ -z "$(node -p 'globalThis.window = {}; require("./site/js/online.js"); window.ONLINE')" ] || fail "site/js/online.js holds an address, and this place is public"

if [ -n "$QUICK" ]; then
  jobs=("flow|node tools/t/flow.js site" "tables|node tools/t/table.js 4" "friends|node tools/t/friends.js site class" "extra|node tools/t/extra.js door,save,card,search,rules,news,mac,stacks" "update|node tools/t/update.js site" "watch|node tools/t/watch.js site" "cards|node tools/t/cards.js" "words|node tools/t/words.js site" "ask|node tools/t/ask.js site" "split|node tools/t/split.js site" "buttons|node tools/t/buttons.js site --press=0")
else
  jobs=("friends-duel|node tools/t/friends.js site duel" "friends-live|node tools/t/friends.js site live" "friends-class|node tools/t/friends.js site class" "friends-late|node tools/t/friends.js site late" "friends-away|node tools/t/friends.js site away" "friends-meet|node tools/t/friends.js site meet" "friends-slow|node tools/t/friends.js site slow"
    "tables|node tools/t/table.js 12" "two|node tools/t/two.js 40 desk" "two-phone|node tools/t/two.js 20 phone" "evening|node tools/t/evening.js" "felt|node tools/t/felt.js site" "split|node tools/t/split.js site"
    "flow|node tools/t/flow.js site" "update|node tools/t/update.js site" "more|node tools/t/more.js" "extra|node tools/t/extra.js" "plan|node tools/t/plan.js site" "ask|node tools/t/ask.js site" "watch|node tools/t/watch.js site" "sync|node tools/t/sync.js site" "words|node tools/t/words.js site" "desk|node tools/t/desk.js site"
    "bars|node tools/t/bars.js site 1280x800" "boxes|node tools/t/boxes.js site phone narrow window" "press|node tools/t/boxes.js site phone narrow window --press=14" "answers|node tools/t/answers.js site" "buttons|node tools/t/buttons.js site" "rules|node tools/t/rules.js site" "cards|node tools/t/cards.js" "covered|node tools/t/covered.js" "monkey|node tools/t/monkey.js 60 1 2"
    "chart|node tools/check-chart.js" "other|node tools/t/other.js" "lab|node tools/t/lab.js" "skill|node tools/t/skill.js 100" "gen|node tools/t/gen.js 200")
fi
T=600 tools/all.sh "$N" "$OUT" "${jobs[@]}" > "$OUT/all.txt"
for j in "${jobs[@]}"; do f="$OUT/${j%%|*}"; case "$(cat "$f.end")" in *" exit 0 "*) echo "ok   $(cat "$f.end")";; *) fail "$(cat "$f.end")"; tail -n 14 "$f.txt" | cut -c1-600;; esac; done
[ $bad = 0 ] && echo "all good" || echo "NOT GOOD, reports in $OUT"; exit $bad
