#!/usr/bin/env bash
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$EP/../.." && pwd)"
BUILD="$EP/build"
mkdir -p "$BUILD" "$EP/preview"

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
  -c:a aac -b:a 192k -shortest "$EP/koschei-vs-valkyrie.mp4"

echo "==> 6. Web preview (< 15 MB) + contact sheet"
ffmpeg -v error -y -i "$EP/koschei-vs-valkyrie.mp4" \
  -vf "scale=540:960" -r 30 -c:v libx264 -preset fast -crf 28 -pix_fmt yuv420p -c:a aac -b:a 128k \
  "$EP/preview/koschei-vs-valkyrie.mp4"

rm -rf "$BUILD/frames" && mkdir -p "$BUILD/frames"
ffmpeg -v error -y -i "$EP/koschei-vs-valkyrie.mp4" -vf "fps=1/7,scale=270:480" "$BUILD/frames/f_%03d.png"
python3 "$ROOT/tools/anim/sheet.py" "$BUILD/frames" "$EP/preview/koschei-vs-valkyrie-sheet.jpg" 5

echo "==> DONE: $EP/koschei-vs-valkyrie.mp4"
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 "$EP/koschei-vs-valkyrie.mp4"
