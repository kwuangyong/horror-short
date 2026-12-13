#!/usr/bin/env bash
# voice + music (sidechain ducking) -> mix-draft.wav/.mp3, -14 LUFS, TP <= -1.5 dBTP
set -euo pipefail; cd "$(dirname "$0")"
V=voice/voice-full.wav; M=music/music-full-draft.wav
FC="[0:a]aresample=48000,volume=-3dB,pan=stereo|c0=c0|c1=c0,asplit=2[vo][vsc];\
[1:a]atrim=0:510,aresample=48000,volume=-1dB[mu];\
[mu][vsc]sidechaincompress=threshold=0.02:ratio=4:attack=15:release=450:makeup=1[md];\
[vo][md]amix=inputs=2:normalize=0:duration=longest,atrim=0:510,apad=whole_dur=510"
ffmpeg -v error -y -i $V -i $M -filter_complex "$FC,alimiter=limit=0.9[o]" -map "[o]" -ar 48000 -c:a pcm_s24le /tmp/claude-0/s/243600117785/scratchpad/pre.wav
P=/tmp/claude-0/s/243600117785/scratchpad/pre.wav
J=$(ffmpeg -hide_banner -i $P -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $P -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.82:level=disabled" -ar 48000 -c:a pcm_s24le mix-draft.wav
ffmpeg -v error -y -i mix-draft.wav -b:a 160k mix-draft.mp3
ffmpeg -hide_banner -i mix-draft.wav -af ebur128=peak=true -f null - 2>&1 | tail -14
