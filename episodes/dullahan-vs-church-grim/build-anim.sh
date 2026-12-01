#!/usr/bin/env bash
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$EP/../.." && pwd)"
BUILD="$EP/build"
mkdir -p "$BUILD" "$EP/preview"

export NODE_PATH="$(npm root -g)"

echo "==> 1. Build timeline.json"
node "$EP/anim/make_timeline.js"

echo "==> 2. Validate 180-rule & Battle Spin rules"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" --check
node "$ROOT/tools/anim/validate.js" "$EP/anim/timeline.json" --script "$EP/script-anim.md"

echo "==> 3. Captions (dynamic)"
python3 "$ROOT/tools/make_captions.py" "$EP/audio-anim/words.json" --script "$EP/script-anim.md" -o "$BUILD/captions.ass" \
  --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22
python3 "$ROOT/tools/anim/captions_dyn.py" "$BUILD/captions.ass" "$EP/anim/timeline.json" "$BUILD/captions_dyn.ass" --cut 11.82,21.26

echo "==> 4. Render SVG animation @ 30 FPS (resumable)"
mkdir -p "$BUILD/raw_frames"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" --out "$BUILD/video_raw.mp4" \
  --scale 0.5 --fps 30 --workers 6 --frames-dir "$BUILD/raw_frames" --resume ${MAX_FRAMES:+--max-frames $MAX_FRAMES}

if [ -n "${MAX_FRAMES:-}" ]; then
  echo "==> Batch done (frames so far: $(ls "$BUILD/raw_frames" | wc -l))"
  exit 0
fi

echo "==> 5. Mux audio + burn captions @ 30 FPS (1080x1920)"
ffmpeg -v error -y -i "$BUILD/video_raw.mp4" -i "$EP/audio-anim/mix-test.mp3" \
  -vf "scale=1080:1920:flags=lanczos,ass=$BUILD/captions_dyn.ass" \
  -r 30 -c:v libx264 -preset fast -crf 22 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest "$EP/dullahan-vs-church-grim.mp4"

echo "==> 6. Web preview (< 15 MB) + contact sheet"
ffmpeg -v error -y -i "$EP/dullahan-vs-church-grim.mp4" \
  -vf "scale=540:960" -r 30 -c:v libx264 -preset fast -crf 28 -pix_fmt yuv420p -c:a aac -b:a 128k \
  "$EP/preview/dullahan-vs-church-grim.mp4"

mkdir -p "$BUILD/sheet_frames"
node "$ROOT/tools/anim/render.js" --timeline "$EP/anim/timeline.json" \
  --dump "1.0,4.3,7.5,13.3,16.5,21.8,24.5,37.0,40.5,46.0,53.0,61.0,70.0,78.0,86.0,96.0,102.2,115.0,126.5,133.5" \
  --dump-dir "$BUILD/sheet_frames" --scale 0.5
python3 "$ROOT/tools/anim/sheet.py" "$BUILD/sheet_frames" "$EP/preview/dullahan-vs-church-grim-sheet.jpg" 5
echo "==> Done! Output: $EP/dullahan-vs-church-grim.mp4"
