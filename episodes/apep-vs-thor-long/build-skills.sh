#!/usr/bin/env bash
# overlay Apep's A1-A5 skill FX (fx16, build-16x9/fx2) onto the finished 16:9 cut -> apep-vs-thor-16x9-v2.mp4
cd "$(dirname "$0")"
eval ffmpeg -v error -y -i apep-vs-thor-16x9.mp4 $(cat build-16x9/skills.args) -filter_complex_script build-16x9/skills.fc -map '[outv]' -map 0:a -c:v libx264 -preset medium -crf 27 -maxrate 1400k -bufsize 3000k -pix_fmt yuv420p -c:a copy -movflags +faststart apep-vs-thor-16x9-v2.mp4
