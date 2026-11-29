# QC anim · krampus-vs-ammit (#009)
Video `build/anim/krampus-vs-ammit.mp4` (1080x1920, 30 fps, 133.60 s); preview `preview/krampus-vs-ammit.mp4` (14.2 MB), sheet `preview/krampus-vs-ammit-sheet.jpg`, gate frames `preview/gate3/*.jpg`, rig sheets `preview/krampus-turnaround.png`, `preview/ammit-turnaround.png`. Rebuild: `bash episodes/krampus-vs-ammit/build-anim.sh`.
| Check | Result |
|---|---|
| `render.js --check` | `180-RULE OK`; sakuga_demo still OK |
| `validate.js --script` | 0 FAIL, 1 WARN (shot > 3.2 s at 121.6 and 126.2: intentional cliffhanger holds), 27 PASS |
| Duration | 133.60 s; shots 85 (+3 under split-roll) |
| Loudness | -14.2 LUFS |
| Audio fix | Ammit lines re-fx'd DRY (aecho removed, layers kept); words/sections/cues/captions regenerated; sections.json "story" bug fixed |
| HUD/ROUND/stills | none; every shot has push/pan; kid hidden during 1v1, back only at #69 |
Gate 3 frames (viewed): hook, WHO SURVIVES, lock MONSTER/GUARDIAN, intros low/cu/ecu, VS, block, kid runs out, thorn terrain, orbs, slash, beam, beam-clash, pillar, scale of Ma'at, devour (slow-mo), hiding spot x2, cliffhanger x2: all PASS. Impact frames (invert B&W) at 74.62, 96.94, 100.56.
## Weak points
- Krampus torso thin and Ammit's lion forebody mostly hidden by mane/collar (hippo rump dominates); fur is flat vector.
- Hook cu on Ammit crops the head; chain loops read as a blob.
- Bedroom is sparse (props faint); villagers are tiny silhouettes.
- Preview 14.2 MB, close to the 15 MB limit. Card silhouettes in split-roll are small.
## Engine changes (backward compatible)
`rigs_ep9.js` (krampus, ammit), `stage.js` (decoys, HEADSZ/HEADOFF, `invert` impact frames), `sakuga.js` (motifs icecave/alpine, fx `chain`, prop `maat-scale`), `index.html`.
## Assets
None external; all vector/code, audio synthesized.
