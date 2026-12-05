# QC anim - hydra-vs-karasu-tengu (#010)
- Output: build/anim/hydra-vs-karasu-tengu.mp4 (full quality, gitignored), preview/hydra-vs-karasu-tengu.mp4 (13.1 MB, 608 px), preview/hydra-vs-karasu-tengu-sheet.jpg (20 frames).
- ffprobe duration 147.6 s (audio mix-test.mp3 147.6 s, untouched); loudness -14.2 LUFS (ebur128 on the muxed mp4).
- Shots: 85 real (+3 placeholders under the split-roll = 88 in timeline.json). Every cut time comes from sections.json / words.json (real audio seconds), not from the SHOT LIST seconds.
- render.js --check: 180-RULE OK (sides left=hydra, right=tengu actor).
- Captions: make_captions.py (Bebas Neue 92) + captions_dyn.py --cut 10.57,20.7 (43 captions moved to the low band).

## validate.js (0 FAIL)
```
WARN shots longer than 3.2 s at 131.5, 140.3
WARN intro GUARDIAN 9.3 s (target ~5-6.5 s)
WARN story fx missing: beam, beam-clash
WARN no slow-mo + crash-zoom in the story
PASS no HUD / HP bars
PASS no ROUND cards
PASS duration 147.6 s (120-150)
PASS 85 shots (+3 under split-roll)
PASS every shot has push/pan
PASS hook text "WHO SURVIVES?" at 2.0 s
PASS rewind glitch after the hook
PASS split-roll: 3 instances, dive L + dive R, 2 emerges
PASS VS + "WHO WINS? COMMENT" at 20.8 s
PASS intro MONSTER 6.2 s
PASS intro MONSTER cameras: low > cu > ecu > wide
PASS intro pillar 0.75 s
PASS intro GUARDIAN cameras: low > cu > ecu > wide > low
PASS intro pillar 0.75 s
PASS sides: monster LEFT = hydra, guardian RIGHT = tengu (run render.js --check too)
PASS story scenes after 21.9 s: domain-marsh, domain-welld, domain-well (one battlefield; extra scenes only for opening/cliffhanger)
PASS 16 camera types: establish, high, insert, low, reaction, ecu, crane, wide, fw, pov, ots, povMonster, follow, cu, versus, orbit
PASS versus 4/73 shots (<= 25%)
PASS no more than 2 versus shots in a row
PASS 3 fourth-wall shots (fw:true)
PASS 0 beam/beam-clash (<= 2)
PASS 10 power fx kinds: swarm, shockwave, gust, melee-combo, slash, transform, chain, pillar, drool, orbs
PASS Act 1 has a pov shot
PASS Act 1 has a high shot
PASS all fx types known
PASS Director v2 fx used: gust, melee-combo, swarm, chain, transform, shockwave
PASS Impact Frame (B&W/invert) present
PASS speed ramp / slow-mo present
PASS letterbox (cinema) in action scenes
PASS embers in action scenes
PASS whip-pans between sides
PASS kid hidden during the 1v1 (0 short hiding-spot appearance(s))
PASS script 338 words (280-360)
PASS max one *keyword* per line
PASS character voices: (hydra's voice, (tengu's voice, (kid's voice
PASS invented details flagged "(story)"

0 FAIL · 4 WARN · 36 PASS
```
## WARN explained
- shots > 3.2 s at 131.5 (kid walks home, 3.2 s) and 140.3 (FW4: head breaks the water, 2.6 s of silence by design in audio, 5 s hold).
- intro GUARDIAN 9.3 s: the audio intro is 4 sentences (11.14-20.64); 6 shots keep it moving (low > cu > ecu > wide > wide > low).
- story fx missing beam / beam-clash: intentional (docs/11: 0 beam; 10 power fx kinds used).
- "no slow-mo + crash-zoom": the climax (#72, 120.25) uses `ramp:[1.5,0.3,2]` + `crash` (121.46) + Impact Frame bw/invert at 121.46 / 121.62 = audio Bass drop; validator only recognises `slow` + `crash`.

## Checked frames (dumps at 0.4 scale, plus the final sheet)
Hook, split-roll lock L, Hydra intro (low/cu/ecu/wide, pillar 0.75 s), Tengu intro, VS, every Act 1 beat (well plant, omens, eye + bubble, crane rise, FW1 crowd of heads + lens crack, kid POV, OTS, povMonster, crane down, Tengu lands), kid flees (own follow shot, kid hidden 58.2-113.9), sword combo, regrow, fire fan, terrain, orbit, immortal head, poison orbs, hurt + breath, dive, coils, snapped sword, last gust (BW impact frames), FW2, crane up, kid whisper, sunrise well, grass browns, FW4 head at lens, final eye + fade.
Spacing: Hydra x 260 (necks reach ~300 px), Tengu x 880 at rest (gap 620 > 420); dash targets 700-720 for <= 1 s then back; pinned Tengu x 700 after the coil grab (gap 440).

## Weak points
1. (fixed) FW overlay texts removed, captions only. Re-rendered, preview 13.1 MB, 147.6 s, -14.2 LUFS.
2. (fixed) Kid POV (#27) now shows nine pairs of glowing green eyes (screen-space text overlays 45.7-47.0).
3. Hydra poses are reused: stumps and twin necks use pose overrides (rise/cut arrays), regrow after the 2nd cut is approximated.
4. Kid2/kid3 (village children, ending) reuse the kid rig (same face).
5. Intro guardian cards: Tengu card is small; hydra card silhouette is the rig itself.
6. Word timing from Kokoro is an estimate (+-0.1 s): lens-crack / impact frame were aligned to cues.json, not to phoneme-exact audio.
No external assets. Engine/rig changes: none (all props are timeline shape props).

## v3 rebuild (layered close-ups, village kid + villagers, new rigs, fixed audio)
- Timeline: 85 real shots (+3 placeholders). Close-ups (cu/ecu/reaction/layer/behind) 25/73 story shots = 34%; layered (layer/behind/bgActor) 13/25 = 52%. 18 camera types, versus 4/73, 3 fw:true.
- Layer/behind/bgActor shots: #37 and #56 behind Tengu (Hydra head cluster behind), #42 and #49 Tengu face over Hydra heads, #40 and #51 Hydra face over Tengu, #46 and #64 Tengu cu over Hydra, #62 and #67 Tengu pain face (wing numb) over Hydra heads, #68 behind Hydra, kid reactions #25b and #30 with the 9 heads behind.
- Villagers: Act 1 elder, woman, torch-bearer at the well (#15-20); ending #78: elder, woman, farmer, child plus curly/braids kids (different faces). Kid = village variant (yukata, lantern). POV sleeve no longer striped (stage.js), villager added to HEADSZ/HEADOFF.
- validate.js: 0 FAIL, WARN unchanged (shots > 3.2 s at 131.5 and 140.3, intro guardian 9.3 s, no beam, no slow+crash because ramp+crash+impact is used). 180-RULE OK. Preview 13.1 MB, 147.6 s, -14.2 LUFS.
- Weak points: villagers are small in the ending wide; Tengu's face in layer shots has no back view (fg uses current pose); word timing is the Kokoro estimate.
