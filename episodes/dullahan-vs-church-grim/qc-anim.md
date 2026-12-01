# QC Report — Episode #009: Dullahan vs Church Grim (v6 — Physical Folklore Melee & Wide Spacing)

- **Video**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim.mp4` (`1080×1920`, 30 FPS, `114.97 s`, `31 MB`, H.264 + AAC 192 kbps)
- **Web Preview**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim-preview.mp4` (`540×960`, `7.3 MB` < 15 MB)
- **Thumbnail**: `episodes/dullahan-vs-church-grim/thumbnail.jpg` (`1080×1920` 2D cartoon style matching the video)
- **Audio**: `episodes/dullahan-vs-church-grim/audio-anim/mix-test.mp3` (`-14 LUFS`, 247 words, 23 units; deep guttural Church Grim growl + ghostly cavern Dullahan voice)
- **180° Rule Check**: `180-RULE OK` (Dullahan strictly LEFT, Church Grim strictly RIGHT)

## v6 Fixes Verified via 6-Frame Action Dump & Final 4×3 Contact Sheet
1. **Wide Battlefield Spacing (No Overlapping/Glued Rigs)**:
   - Positioned Dullahan at `x: 130` (`scale: 0.82`) and Church Grim at `x: 930` (`scale: 0.90`) with wide `versus` framing (`zoom: 0.85..0.86`, `cy: 1060`) — leaving a clean ~470px snowy courtyard gap between full silhouettes in neutral stance.
   - Fighters only close distance during physical melee contact, then bounce/spring cleanly back apart.
2. **Folklore-Accurate Physical Melee Combat (Zero Dragon Ball Laser Beams / Generic Orbs)**:
   - Removed `beam-clash` and energy `orbs`.
   - Added animated **physical serrated spine-whip / bone-chain lash** (`buildSpineWhipShapes()` + `whipOp`/`whipExt`/`whipSy` tracks) snapping across the courtyard to strike Church Grim (`recoil` + `impact` + `sparks`).
   - Added `GRIM.maul` in `tools/anim/rigs.js`: Church Grim sprints & pounces (`lunge`) onto Dullahan's warhorse/cloak to **bite & maul** with white-silver claw slashes, sparks, and shake before leaping back.
   - Added 4 physical jagged **bone spires** (`type: 'spire'`, `spireRise` track) erupting from the snow + warhorse trample charge, countered by Church Grim's **Midnight Bell howl** (`howl`) triggering golden-silver concentric soundwave `ripple` rings from the bell tower.
   - Climax: Child tosses her **Gold Coin** (`b6T0 = 67.33s`, `coinOp` track) -> gold blinds/spooks Dullahan's warhorse -> Church Grim leaps through the golden light to **bite & tackle Dullahan clean off-screen left**.
3. **Smooth Heavy Warhorse Gallop**:
   - Rewrote `DULLAHAN.run` and `DULLAHAN.walk` in `tools/anim/rigs.js` to a grounded 1.55 Hz 4-beat gallop with proper front-knee tuck and hind-leg drive (eliminating frantic hoof flailing).
4. **Clean Prop Visibility & Story Flow**:
   - Fixed `tl.tracks` to `stage.js` `numTrack` `{t0, t1, v, ease}` format and fixed `b6T0` lookup (`"last gold coin"` at `67.33s`).
   - Verified on `contact_sheet_v6_final.jpg`: zero stray whip/coin props outside their exact cues, child bolts off-screen right when Church Grim leaps from the Gothic roof and stays hidden during 1v1.
