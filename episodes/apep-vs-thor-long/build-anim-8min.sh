#!/usr/bin/env bash
# Build the 8-minute cut (apep-vs-thor-long, script-8min.md): timeline -> check/validate -> mix -> captions -> frames (resumable) -> mux -> preview + sheet.
#   bash episodes/apep-vs-thor-long/build-anim-8min.sh [SCALE=0.5]     (audio: run audio-anim-8min/make_voice.py + post_voice.py first, then this, then make_music.py + mix_test.sh)
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$EP/../.." && pwd)"; B="$EP/build-8min"; AU="$EP/audio-anim-8min"; SLUG=apep-vs-thor-8min; SCALE="${1:-0.5}"
export NODE_PATH="$(npm root -g)"; export PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/opt/pw-browsers}"
mkdir -p "$B/frames" "$EP/preview"
node "$EP/anim/make_timeline_8min.js"
TL="$EP/anim/timeline-8min.json"; D=$(python3 -c "import json;print(json.load(open('$TL'))['duration'])")
node "$ROOT/tools/anim/render.js" --timeline "$TL" --check
node "$ROOT/tools/anim/validate.js" "$TL" --long --script "$EP/script-8min.md"
(cd "$AU" && python3 make_music.py && bash mix_test.sh >/dev/null)
ffmpeg -v error -y -i "$AU/mix-test.mp3" -t "$D" -af "afade=t=out:st=$(python3 -c "print($D-0.5)"):d=0.5" -ar 48000 "$B/mix.wav"
python3 "$ROOT/tools/make_captions.py" "$AU/words.json" --script "$EP/script-8min.md" --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22 -o "$AU/captions.ass"
CUTS=$(python3 -c "import json;t=json.load(open('$TL'))['splits'];print(','.join(str(round(x['emerge']['t0'],2)) for x in t if 'emerge' in x))")
python3 "$ROOT/tools/anim/captions_dyn.py" "$AU/captions.ass" "$TL" "$B/captions-dyn.ass" --cut "$CUTS"
# frames in resumable chunks (re-run the script to continue after an interruption)
while true; do out=$(node "$ROOT/tools/anim/render.js" --timeline "$TL" --out "$B/video.mp4" --scale "$SCALE" --workers 4 --frames-dir "$B/frames" --resume --keep-frames --max-frames 3000 --crf 18 2>&1 | tail -2); echo "$out"; echo "$out" | grep -q "frames remaining" || break; done
ffmpeg -v error -y -i "$B/video.mp4" -i "$B/mix.wav" -vf "subtitles='$B/captions-dyn.ass'" -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$EP/$SLUG.mp4"
ffmpeg -v error -y -i "$EP/$SLUG.mp4" -vf scale=540:-2 -c:v libx264 -b:v 700k -maxrate 850k -bufsize 1700k -preset medium -c:a aac -b:a 80k -movflags +faststart "$EP/preview/$SLUG.mp4"
ffmpeg -v error -y -i "$EP/$SLUG.mp4" -vf "fps=48/$D,scale=216:-2,tile=8x6" -frames:v 1 -update 1 -q:v 3 "$EP/preview/$SLUG-sheet.jpg"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$EP/$SLUG.mp4"; ffmpeg -hide_banner -i "$EP/$SLUG.mp4" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" || true; ls -l "$EP/preview/$SLUG.mp4"
