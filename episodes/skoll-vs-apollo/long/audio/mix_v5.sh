#!/usr/bin/env bash
# v5: voice + music (sidechain duck) + sfx (duck nhẹ dưới giọng) -> mix-v5.wav/.mp3, -14 LUFS, TP <= -1.5
set -euo pipefail; cd "$(dirname "$0")"
SC=${SCRATCH:-/tmp/claude-0/s/243600117785/scratchpad}
V=voice/voice-full.wav; M=music/music-full-draft.wav; X=sfx/sfx-full.wav; SG=${SFX_DB:--1}
FC="[0:a]aresample=48000,volume=-3dB,pan=stereo|c0=c0|c1=c0,asplit=3[vo][vsc][vsc2];\
[1:a]atrim=0:408.2,aresample=48000,volume=-1dB[mu];\
[2:a]atrim=0:408.2,aresample=48000,volume=${SG}dB[sx];\
[mu][vsc]sidechaincompress=threshold=0.02:ratio=4:attack=15:release=450:makeup=1[md];\
[sx][vsc2]sidechaincompress=threshold=0.03:ratio=2.2:attack=10:release=300:makeup=1[sd];\
[vo][md][sd]amix=inputs=3:normalize=0:duration=longest,atrim=0:408.2,apad=whole_dur=408.2"
ffmpeg -v error -y -i $V -i $M -i $X -filter_complex "$FC,alimiter=limit=0.9[o]" -map "[o]" -ar 48000 -c:a pcm_s24le $SC/pre5.wav
P=$SC/pre5.wav
J=$(ffmpeg -hide_banner -i $P -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $P -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.82:level=disabled" -ar 48000 -c:a pcm_s24le mix-v5.wav
ffmpeg -v error -y -i mix-v5.wav -b:a 160k mix-v5.mp3
ffmpeg -hide_banner -i mix-v5.wav -af ebur128=peak=true -f null - 2>&1 | tail -14
