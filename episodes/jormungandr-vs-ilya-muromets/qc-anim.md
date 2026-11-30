# qc-anim: jormungandr-vs-ilya-muromets (#009)
Video: preview/jormungandr-vs-ilya-muromets.mp4 (14.99 MB, 608 px), full-res build/anim/jormungandr-vs-ilya-muromets.mp4. Sheet: preview/jormungandr-vs-ilya-muromets-sheet.jpg. Rigs turnaround: preview/rigs-turnaround.png.
Rebuild: bash episodes/jormungandr-vs-ilya-muromets/build-anim.sh (about 17 min).
## Technical
- `--check`: **180-RULE OK** (jorm LEFT, ilya RIGHT).
- Duration 138.00 s (ffprobe), LUFS -14.2 (audio-anim), 80 shots in timeline (79 real + 1 split-roll placeholder; script SHOT LIST has 81: #75 got an extra ecu cut, #5-#8 and #10-#13 share the kit intro windows).
- `validate.js --script`: 0 FAIL, 1 WARN:
```
WARN shots longer than 3.2 s at 132.0
PASS no HUD / HP bars
PASS no ROUND cards
PASS duration 138.0 s (120-150)
PASS 79 shots (+1 under split-roll)
PASS every shot has push/pan
PASS hook text "WHO SURVIVES?" at 2.0 s
PASS rewind glitch after the hook
PASS split-roll: 3 instances, dive L + dive R, 2 emerges
PASS VS + "WHO WINS? COMMENT" at 16.7 s
PASS intro MONSTER 5.5 s
PASS intro MONSTER cameras: low > cu > ecu > wide
PASS intro pillar 0.75 s
PASS intro GUARDIAN 6.0 s
PASS intro GUARDIAN cameras: low > cu > ecu > wide
PASS intro pillar 0.75 s
PASS sides: monster LEFT = jorm, guardian RIGHT = ilya (run render.js --check too)
PASS story scenes after 17.4 s: domain-icecoast, domain-under (one battlefield; extra scenes only for opening/cliffhanger)
PASS story fx: beam, beam-clash, orbs, slash, pillar
PASS letterbox (cinema) in action scenes
PASS embers in action scenes
PASS finishing blow has slow-mo + crash-zoom
PASS whip-pans between sides
PASS kid hidden during the 1v1 (2 short hiding-spot appearance(s))
PASS script 305 words (280-360)
PASS max one *keyword* per line
PASS character voices: (jormungandr's voice, (ilya's voice, (kid's voice
PASS invented details flagged "(story)"

0 FAIL · 1 WARN · 27 PASS
```
- WARN is the intended 4 s end hold (#81, eye under the ice, then fade).
- Impact Frames: timeline `invert` windows at 53.12 s (#37 cap tap) and 107.04 s (#68 eye shot) = 3 frames B&W inverted + white flash + bass drop (audio cues); speed ramps: #35 slow 0.55 then x1.7 at 50.1-50.7, #66 slow 0.35 then x1.8 at 104.6-105.4, crash-zooms at #60 and #67.
- Frames checked (from the final mp4, captions burned): hook (beam-less crush, WHO SURVIVES), split-roll lock MONSTER, intro Jormungandr (low, cu, ecu, wide), lock GUARDIAN, intro Ilya, VS, hut/kid story, serpent rises, Ilya lands/blocks, kid runs, drink/power-up/sword/hoops, throw, cap tap impact frame, terrain rise, cat, crush, venom beam, tsunami, cut-backs to the boat, arrows, spire break, beam-clash, stone pillar, eye shot, impact frame 2, sink, quiet shore, hoarse line, kid Okay, under-ice, final eye. No still images, no HP, no ROUND, no static shots, pillars 0.75 s, kid hidden during the 1v1 (only boat inserts at 80.2, 85.6), captions low in cu/ecu shots.
## Engine / rig changes (tools/anim, backward compatible; sakuga_demo --check still 180-RULE OK)
- rigs.js: `jorm` (apep serpent rig recoloured, hood hidden, new actions), `ilya` (derived from thor body: grey beard, iron cap, chain mail, fur cloak, sword, bow, flask, cap-in-hand; new actions). stage.js: jorm/ilya silhouettes + labels, `invert` impact-frame windows, `gVenom` gradient, OTS `fg:'shoulder'` (dark shoulder instead of the kid's back so the kid never appears in 1v1 OTS shots).
## Weak points
- Kid sleeps lying in front of the hut (hut is a solid prop, kid pose is in front of it), reads as sleeping outdoors; no tent-interior.
- #6 "tail in its mouth" is not drawn (serpent rig has no ring-tail-in-mouth pose); #8 shows the ring via coil arcs.
- Horse is a simple vector prop (no animation beyond slide/kneel/bolt), mostly behind coils/outside frame; "shriek makes horse kneel" is easy to miss at #49.
- Ilya stands on a thin monolith slab (pillar) and the kneeling pose floats slightly above its top; iron hoops are flat ellipses.
- Cat is a simple silhouette; the cat-to-serpent reveal is a shadow swell.
- Impact frame uses CSS filter on the whole frame (no custom line art).
- Captions: no overlap with faces seen, but #81 CTA sits over the lower eye glow.
## Assets
No external assets. Audio licences in 02-assets.md (generated). Font Bebas Neue (SIL OFL).
