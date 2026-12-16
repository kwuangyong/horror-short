#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
# 2-pass loudnorm to -14 LUFS, true peak <= -1.0 dBTP
ffmpeg -v error -y -i "$HERE/voice_dark.wav" -i "$HERE/music.wav" \
  -filter_complex "[0:a]volume=1.1[v];[1:a]volume=0.40[m];[v][m]amix=inputs=2:duration=first:dropout_transition=0,acompressor=threshold=-20dB:ratio=3.5:attack=5:release=120:makeup=3,alimiter=limit=0.38:attack=3:release=80" \
  -ar 48000 "$HERE/mix_pre.wav"

STATS=$(ffmpeg -i "$HERE/mix_pre.wav" -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | awk '/\{/,/\}/')
MI=$(echo "$STATS" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['input_i'])")
MTP=$(echo "$STATS" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['input_tp'])")
MLRA=$(echo "$STATS" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['input_lra'])")
MTH=$(echo "$STATS" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['input_thresh'])")
MOFF=$(echo "$STATS" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['target_offset'])")

ffmpeg -v error -y -i "$HERE/mix_pre.wav" \
  -af "loudnorm=I=-13.6:TP=-1.5:LRA=9:measured_I=${MI}:measured_TP=${MTP}:measured_LRA=${MLRA}:measured_thresh=${MTH}:offset=${MOFF}:linear=true,alimiter=limit=0.78:level=disabled:attack=2:release=50" \
  -ar 48000 -b:a 192k "$HERE/mix-test.mp3"
rm -f "$HERE/mix_pre.wav"

echo "==> Final loudness check:"
ffmpeg -i "$HERE/mix-test.mp3" -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=summary" -f null - 2>&1 | grep -E "Input Integrated|Input True Peak"
echo "Wrote $HERE/mix-test.mp3"
