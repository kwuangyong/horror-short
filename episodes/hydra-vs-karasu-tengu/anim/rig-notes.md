# Rig notes (hydra, karasu-tengu) - tools/anim/rigs.js
Sheet: `node episodes/hydra-vs-karasu-tengu/anim/make_rigs_sheet.js` -> anim/rigs-sheet.png

## hydra (kind 'hydra', faces +x, origin = waterline under torso; flip 1 on LEFT)
- 12 necks: 0..8 real (TALL 1,5,8 | MID 0,4,7 | LOW 2,3,6 slime; 4 = middle immortal, biggest, black eye; scars on 1,7), 9..11 = twin necks for `regrow` (on stumps 1,5,8). Keep pose `rise` [..,1,0,0,0] -> after regrow use cue `params.pose:{rise:[1,1,1,1,1,1,1,1,1,0.9,0.9,0.9]}` to hold twins.
- Per-neck array params (len 12): rise reach drop hrot jaw hsc cut. Globals: sway sink(0..1, give cue clipY = waterline y like apep) eyeGlow slime hurt coil coilReach coilLift coilSq bodyY shakeX/Y.
- Actions: idle sway-necks rise-from-water strike(`heads:[1,3,4,5]`,`reach`) recoil(`cut:[1,5,8]`) regrow(`stumps`) slam(middle head, `reach`) submerge(=sink) coil-rise(`reach`) coil-grab(`reach`) grip fw-lunge stay hurt talk fade.
- Markers: head eye mouth fang body core (all on middle head). Colors: green 2a6238, violet 7a3e9a, mud 46382a, slime a6ff4a. Suggested aura ['#2a1a4a','#6ad04a','#d8ff9a'], rim '#a6ff4a'.
- Rig height ~1000 px at scale 1 (use scale ~0.5-0.7 for giant vs guardian).

## karasu-tengu (kind 'karasu-tengu', faces +x, origin = feet; flip -1 on RIGHT)
- Params: aL/aR/lF/lB [upper,fore] like thor; wA/wB/spread (wing: fold -28/215/.12, open -68/-12/1), wLag, numb(0..1 dull wing), fan/fanOpen/fanAng/fanScorch/fanDrop(0..1 floats away), draw(0..1 sword in hand)/blade(1 full, 0.34 broken)/swAng/sheathHand(1 = scabbard over blade, block before drawing: pass params.sheathed:true), shard (+shardX/Y/R falling tip), beak, brow, eye, eyeGlow, robe, lift, dx/dy (LOCAL offsets).
- dx/dy: dash actions START at -dist and END at 0 -> place the actor x at the END position (no pop). Also set timeline x/y tracks for long moves (dive-low `dist`, melee-combo bounds).
- Actions: idle perch-idle land-hero hover-brace draw-sword melee-combo fan-sweep afterimage dive-block(`sheathed`) dive-low(`dist`) dodge-air block(`sheathed`,`draw`) strike hurt-wing(=hurt/recoil) wing-numb kneel rise-from-kneel snap-sword last-gust talk talk-fw idle-scared-held(`scorch`) fade.
- Markers: head eye mouth hand handL body blade wing. Suggested aura ['#1a4a8a','#7ad0ff','#ffffff'], rim '#9fd8ff'.

## v2 (Boss review)
- Hydra: necks fan out (per-neck `bow`/`fw`, outer necks arc sideways, 3 low heads near water), heads x1.4 with ragged teeth + malformed 2nd eye + bold scars, whole rig scaled 1.4 (lift group).
- Tengu: small tilted tokin with chin strap, suzukake (cross collar, 4 bonbori, grey-brown), wide hakama, wings x1.6 (span > 2x body).
- stage.js: HEADSZ/HEADOFF, DECOYS, MON_NAMES (hydra), GUA_NAMES (karasu-tengu), LABELS added.

## v3 redesign (user: scarier + aura; new kid/villagers)
- Hydra: necks x1.42 thicker with scale chevrons, belly scutes, back-spine row, rim light, horns + frill fins + animated whiskers (barbels), uneven teeth + 2 big fangs, violet 2nd/3rd eyes, scale-row torso, 3 coil humps, spine ridge, waterline FOAM (ellipses + wave strip, stays at waterline when sinking), in-rig poison haze (green/violet), drifting wisps and spores. All actions/params/markers unchanged.
- Karasu-tengu: lacing-red lacquer chest plate (do), kusazuri plates, layered sode pauldrons + kote, shimenawa rope with shide, animated vermilion sash, 3-layer wings (coverts) with glowing wind-blue feather tips, ruff, bigger gold-red eye glow; in-rig aura: vermilion halo (own radialGradient tgRed), wind swirls, drifting feathers. Actions/markers unchanged.
- kid: `variant` village|curly|buzz|braids|bob|xmas. villager: `variant` elder|woman|torch|child|farmer (actions idle walk run carry point cower talk + kid actions). One builder `buildPerson(cfg)` / table `PCFG` in rigs.js: add a variant by adding a PCFG entry and its name to KID_VARS / VIL_VARS.
- Not touched (stage.js): no HEADSZ/HEADOFF entry for `villager` (falls back to 250 / marker); add `villager: 150` if cu shots are used. POV hand in stage.js still draws the old striped sleeve.
