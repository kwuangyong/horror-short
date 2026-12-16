# audio-anim-v3 (APEP vs THOR, long cut v3: no intro block, fast tempo)
Source: `../script-8min-v3.md` (224 shots, 909 words). Output: `mix-test.mp3` (339.07 s, -14.2 LUFS, TP -1.7 dBTP), `captions.ass` (1080x1920 style, same format as the old file), `words.json`, `sections.json`, `cues.json`, `music.wav`, `voice_dark.wav`.
Rebuild (needs HTTPS_PROXY for edge-tts):
1. `python3 make_voice.py` (ChristopherNeural, -10Hz, +14%; apep/thor/kid layered char voices; clips/ + units.json)
2. `python3 post_voice.py [--k 0.90 --kmin 0.6 --hold 8.0]` -> voice_dark.wav, words.json, sections.json. Gaps 0.25 s inside a line, 0.28 s between lines, +0.5 s breath before the lines that follow the breath beats #116 and #146, whisper after an 8.0 s hold. Script grid after the hook is compressed by K=0.9; KMIN keeps each dense stretch >= 0.6 of its script length.
3. `node ../anim/make_timeline_v3.js` (writes ../anim/timeline-v3.json and cues.json)
4. `python3 make_music.py` (125 BPM, per-chapter layers, FB-1 and FB-2 pads, beam charge/clash SFX, whoosh on slash/orbs/whip, bass drops at Impact Frames #111 and #193, hits at #16 #23 #158 #176, cut at #219, silence hold) then `bash mix_test.sh` (loudnorm 2 pass, limiter).
5. `python3 ../../../tools/make_captions.py words.json --script ../script-8min-v3.md --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22 -o captions.ass`
Marks: music cuts 0.15 s before #219 (324.3 s); silence 324.5-333.6 s; whisper "The cord never holds" at 333.64 s; end 339.04 s (eye holds 5.4 s after the whisper).
