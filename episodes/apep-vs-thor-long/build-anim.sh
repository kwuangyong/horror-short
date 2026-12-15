#!/usr/bin/env bash
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$EP/../.." && pwd)"
BUILD="$EP/build"
mkdir -p "$BUILD" "$EP/preview"

export NODE_PATH="$(npm root -g)"
export PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/opt/pw-browsers}"

echo "==> 1. Build timeline.json"
TL_OUT=$(node "$EP/anim/make_timeline.js")
echo "$TL_OUT"
CUTS=$(echo "$TL_OUT" | awk -F= '/CAPTIONS_CUTS=/{print $2}')

echo "==> 2. Validate 180-rule & Battle Spin rules"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" --check
node "$ROOT/tools/anim/validate.js" "$EP/anim/timeline.json" --script "$EP/script-anim.md"

echo "==> 3. Captions (dynamic, cut at split-roll emerges: $CUTS)"
python3 "$ROOT/tools/make_captions.py" "$EP/audio-anim/words.json" --script "$EP/script-anim.md" -o "$BUILD/captions.ass" \
  --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22
python3 "$ROOT/tools/anim/captions_dyn.py" "$BUILD/captions.ass" "$EP/anim/timeline.json" "$BUILD/captions_dyn.ass" --cut "$CUTS"

echo "==> 4. Render SVG animation @ 30 FPS (resumable)"
mkdir -p "$BUILD/raw_frames"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" --out "$BUILD/video_raw.mp4" \
  --scale 0.5 --fps 30 --workers 6 --frames-dir "$BUILD/raw_frames" --resume --keep-frames ${MAX_FRAMES:+--max-frames $MAX_FRAMES}

if [ -n "${MAX_FRAMES:-}" ]; then
  echo "==> Batch done (frames so far: $(ls "$BUILD/raw_frames" | wc -l))"
  exit 0
fi

echo "==> 5. Mux audio + burn captions @ 30 FPS (1080x1920)"
ffmpeg -v error -y -framerate 30 -i "$BUILD/raw_frames/f%05d.jpg" -i "$EP/audio-anim/mix-test.mp3" \
  -vf "scale=1080:1920:flags=lanczos,ass=$BUILD/captions_dyn.ass" \
  -r 30 -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart -shortest "$EP/apep-vs-thor-long.mp4"

echo "==> 6. Web preview (< 15 MB) + Gate 3 contact sheet (20 key frames)"
ffmpeg -v error -y -i "$EP/apep-vs-thor-long.mp4" \
  -vf "scale=540:960" -r 30 -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart \
  "$EP/preview/apep-vs-thor-long.mp4"

mkdir -p "$BUILD/sheet_frames"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" \
  --dump "0.5,1.6,2.6,5.6,8.5,14.0,17.0,24.5,29.5,35.5,41.5,52.5,61.5,69.0,85.5,94.0,99.5,107.5,119.5,143.0" \
  --dump-dir "$BUILD/sheet_frames" --scale 0.5
python3 "$ROOT/tools/anim/sheet.py" "$BUILD/sheet_frames" "$EP/preview/apep-vs-thor-long-sheet.jpg" 5
echo "==> Done! Output: $EP/apep-vs-thor-long.mp4"
