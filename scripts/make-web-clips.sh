#!/usr/bin/env bash
# Make the two web clips the site plays for one hitter: the original swing and
# a horizontally mirrored copy (which shows the swing from the other side of the plate).
#
# Usage: scripts/make-web-clips.sh <source.mp4> <player-id> <bats L|R>
#   e.g. scripts/make-web-clips.sh clips/raw/bonds-2001-head-on.mp4 bonds L
#
# Writes site/media/<player-id>/left.mp4 and right.mp4 (left/right = which side
# the batter hits from in that clip). Then add the player to site/players.json.
set -euo pipefail

src="$1"; id="$2"; bats="$(echo "$3" | tr a-z A-Z)"
out="$(dirname "$0")/../site/media/$id"
mkdir -p "$out"

# H.264, no audio, faststart so the browser can start playing immediately.
enc=(-an -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart)

case "$bats" in
  L) orig="$out/left.mp4";  flip="$out/right.mp4" ;;
  R) orig="$out/right.mp4"; flip="$out/left.mp4" ;;
  *) echo "bats must be L or R" >&2; exit 1 ;;
esac

ffmpeg -y -loglevel error -i "$src" "${enc[@]}" "$orig"
ffmpeg -y -loglevel error -i "$src" -vf hflip "${enc[@]}" "$flip"
echo "Wrote $orig (original) and $flip (mirrored)"
