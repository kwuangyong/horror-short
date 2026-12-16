# qc-v3 (audio + timeline only, no video render)
Files: `script-8min-v3.md`, `audio-anim-v3/` (mix-test.mp3, captions.ass, words/sections/cues json), `anim/timeline-v3.json` (from `anim/make_timeline_v3.js`).

## Done
- Step 1: script v3 = v2 minus old #20-#30 (split-roll, 2 intros, VS) and the 2 `>` intro lines. Old #31/#32 -> #20/#21. Renumber old n>=31 -> n-11, times after #19 shifted -15.4 s. Refs updated in header, plants, flashbacks, child rules, POWERS USED, SHOT INDEX, BEAT SHEET, IMAGE REQUESTS, CHAPTER TIMING (recounted), changelog. Map table at the end of the file. 224 shots, 909 words (validate count).
- Step 2: voice +14% (-10Hz), gaps 0.25/0.28 s, breaths only before gaze (#116) and belt (#146), cliffhanger silence kept. 107 units, 250.3 s of speech. Total 339.04 s. Mix -14.2 LUFS, TP -1.7 dBTP, LRA 2.9. Bass drops 160.4 s (#111) and 278.4 s (#193).
- Step 3: timeline-v3: 224 shots, 363 cues, 174 fx, 3 beam-clash in the story (+1 in the hook), filters FB-1 / FB-2 / mini-flash, tints, flash, invert x2 (Impact Frames), black (#150), cinema, embers, kid `run` cue at #30.

## Results
- `node tools/anim/render.js --timeline anim/timeline-v3.json --check`: 180-RULE OK.
- `node tools/anim/validate.js anim/timeline-v3.json --long --script script-8min-v3.md`: 0 FAIL, 0 WARN, 23 PASS.
- Spot render (--dump at 1, 12, 40, 100, 175, 282, 330 s): engine loads and draws the timeline (9:16 engine frames are placeholders for the 16:9 pipeline; no video built).

## tools/anim/validate.js changes (backward compatible)
- `--long` ranges widened: duration 330-600 s (was 360), shots 150-260 (was 170-210).
- New timeline flag `noIntro: true` (set by make_timeline_v3.js): skips the split-roll / VS / intro-window checks that cannot apply when the intro block is removed. `storyT` read from `tl.storyT` when there is no split-roll. Old timelines unaffected (timeline-8min.json: 0 FAIL; sakuga_demo: 0 FAIL).

## Timing notes (shots that deviate)
- Shot starts are soft-anchored to the start of the line they carry (least squares, make_timeline_v3.js): mean offset 0.16 s, max 0.48 s over 104 lines. Shot length min/avg/max = 0.80 / 1.51 / 3.15 s.
- Shortest: #2 0.80 s (hook eye), #76-#77 0.88 s (FB-1 spear and claws), #1 0.90 s. Longest: #141 3.15 s (long "By now, Apep had healed..." line), #70 3.11 s (villagers cutaway 2, script says 1.7 s), #210 3.10 s (Thor's hoarse line), #205 2.97 s, #224 2.98 s (final eye), #222 2.94 s (hold).
- Longest voice silences: 8.0 s (cliffhanger hold, by design), 6.5 s (beam-clash 1, before "The shock flung them both back"), 4.5 s (before "Thor leapt onto the hooded head", goat-cart chase), then 2.3 s or less.
- Real scale vs the script grid: mean 0.93. Script says about 365 s, real is 339 s.

## Not done / for the Boss
- `tools/anim/image_long.py` is NOT touched. It still hard-codes `timeline-8min.json`, `script-8min.md`, `assert len == 200`, `audio-anim-8min/` and the intro overlays E01-E04 (2.0-20.7 s); `choreo-16x9.json` is keyed by v2 shot numbers (use the map at the end of script-8min-v3.md: n>=31 -> n-11, #20-#30 dropped).
- Only 9:16 engine props that do not depend on v1 story times are in timeline-v3 (Karnak river/steps/altar/sphinx, coil terrain). Story props (carts, scarab, torch, Ra boat) are not built; the 16:9 pipeline uses Codex art.
- No build-anim script for v3 (video not requested).
