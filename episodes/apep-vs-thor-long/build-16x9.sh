#!/usr/bin/env bash
# One-command 16:9 build from Codex images in art/ (missing ones become labelled placeholders).
#   bash episodes/apep-vs-thor-long/build-16x9.sh [--force] [--maxrate 1500k] [--crf 26]
# Output (outside git size limits, do not add to git): apep-vs-thor-16x9.mp4 ; preview/apep-vs-thor-16x9-preview.mp4 + -sheet.jpg
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$EP/../.." && pwd)"; B="$EP/build-16x9"
mkdir -p "$EP/art" "$EP/preview" "$B"
test -f "$EP/audio-anim-8min/mix-test.mp3" || { echo "missing audio-anim-8min/mix-test.mp3 (run the 8-min audio build first)"; exit 1; }
FONT="Bebas Neue"; fc-list | grep -qi "bebas" || { FONT="DejaVu Sans"; echo "Bebas Neue not installed: captions use $FONT"; }
python3 "$ROOT/tools/anim/image_long.py" map --ep "$EP"
python3 "$ROOT/tools/anim/image_long.py" build --ep "$EP" --font "$FONT" "$@"
OUT="$EP/apep-vs-thor-16x9.mp4"
ffmpeg -v error -y -i "$OUT" -vf scale=960:-2 -c:v libx264 -b:v 600k -maxrate 800k -bufsize 1600k -preset medium -c:a aac -b:a 64k -movflags +faststart "$EP/preview/apep-vs-thor-16x9-preview.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")
ffmpeg -v error -y -i "$OUT" -vf "fps=24/$D,scale=320:-2,tile=6x4" -frames:v 1 -update 1 -q:v 3 "$EP/preview/apep-vs-thor-16x9-sheet.jpg"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate -show_entries format=duration,size -of default=nw=1 "$OUT"
