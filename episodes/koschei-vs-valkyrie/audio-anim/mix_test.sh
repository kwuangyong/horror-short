#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ffmpeg -v error -y -i "$HERE/voice_dark.wav" -i "$HERE/music.wav" \
  -filter_complex "[0:a]volume=1.05[v];[1:a]volume=0.42[m];[v][m]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.0:LRA=11,alimiter=limit=0.89" \
  -ar 48000 -b:a 192k "$HERE/mix-test.mp3"
echo "Wrote $HERE/mix-test.mp3"
