# 04b · Codex key frame prompts · SHOT #1-#41 · `hades-vs-anubis`

Source: `script-anim.md` (82-shot list), `03-design-bible.md`, `docs/07` 11.1-11.4. Shots #42-#82 are in the sibling file. Every prompt below is self-contained: paste it as is. The STYLE LOCK and CHARACTER LOCK texts are repeated inside each prompt in the same words so Codex keeps them consistent.

Axis rule (180 degrees): Hades (monster) is always on the LEFT of the frame and faces right; Anubis (guardian) is always on the RIGHT and faces left. Cyan-green ghost fire = Hades, gold = Anubis, small warm yellow = kid's flashlight. Red appears only on the kid (scarf, shoes), the pomegranate and Cerberus' eyes.

Text layers: all words (WHO SURVIVES?, name plates, VS, WHO WINS? COMMENT) are added by the user in editing. No prompt asks Codex to draw letters; where a layer goes, the prompt reserves empty space. Every image has "no text" in it.

## STYLE LOCK (master)
`Flat-vector 2D cartoon horror illustration, no outlines, no strokes, bold simple shapes, solid color fills with 2-3 tone cel shading, gradients only for glow and fog, layered fog (far layer #2B3556, near layer #46517A at 35%), dark foggy MOONLESS night with no moon and no stars, background #070A14 / #0E1426, desert sand #3B3226, old stone #5B5A58, thin 1-2% rim light on every character in its side color, 2-3 soft aura layers, cinematic, clean edges, no gore, no blood, no wounds, no text, no letters, no watermark, no UI, portrait 9:16, 1080x1920, keep the bottom 22% and top 8% of the frame calm and uncluttered, faces never in the bottom 22%.`

## CHARACTER LOCK (master)
- **HADES (LEFT, faces right):** a gaunt, hunched, asymmetrical ancient god about 3x human height, calm and cold (never shouting, never comic). Half of his face is cracked like dry earth with glowing Styx-cyan #2FE0C9 fissures, the other half flat cold grey #6E7A7C. Hollow black eye sockets with small cyan almond glints. A dark Corinthian-style helm #10131F whose edge dissolves into mist. Long black hair flowing into smoke, pointed beard. Smoke-black cloak #05060B to #1B2038 with torn spiky hem, chiton and himation in flat dark blocks, a bone key at the hip. One over-long arm with long clawed fingers. A pale old ash-crack scar on one shoulder, faintly glowing cyan. Weapon: a black iron bident #2B3556-black shaft with EXACTLY TWO curved tines edged cyan, wrapped in smoke. Cyan rim light #2FE0C9, a cold aura that is darker than the surroundings. Not Disney, not Supergiant, no horns, no wings, no red, no crown.
- **ANUBIS (RIGHT, faces left):** same height as Hades but solid, symmetrical, grounded and dignified, never comic, never humiliated. Black jackal head #0D0D10 with a long slim muzzle, tall pointed upright ears and calm gold almond eyes #FFD95A (no red eyes, no fangs). Smooth dark body #1C1713, white linen shendyt kilt #F1E9D6 with a gold belt, broad usekh collar in gold #E8B923, lapis #1F4FA8, turquoise #2AA7A0 with tiny carnelian dots, gold armlets, white linen wraps on the forearms (plain cloth, not a mummy). Holds a tall gold was-staff (straight shaft, stylised animal head, forked base). Golden-blue sun-disc aura (#FFD95A to #3C7DE0 to #1F4FA8). Gold rim light. Optional light bronze scale breastplate over the collar (design suggestion, keep minimal). No real hieroglyph text, only simple geometric gold marks.
- **KID (age 7-9, gender-neutral, about 1/5 of Anubis height):** messy dark tousled hair #2A1E22, no hat, big round eyes with white highlights, warm skin #E3B491, loose striped pyjamas pale blue #8FA9C9 and white #EDEFF4, long red scarf #C8202F with a flying tail, red canvas shoes, an oversized grey flashlight with a warm yellow beam #FFE08A / #FFC94D. Scared but curious, small mouth, no sobbing. Never touched by a monster, never shown hurt, never any blood.
- **CERBERUS:** a flat black silhouette #05060B with a smoky #10131F edge, THREE hound heads clustered like a flower with long muzzles and pointed ears, three pairs of small glowing red eyes #C8202F with #FF8A7A cores, thin cyan #2FE0C9 mouth lines, no teeth, no drool, no fur detail, the body melting into dark Styx water and smoke, about 1.2x Anubis' height.

## Asset references (names from bible section 9)
`ch_hades_turnaround.png`, `ch_hades_expressions.png`, `ch_anubis_turnaround.png`, `ch_anubis_expressions.png`, `ch_kid_turnaround.png`, `ch_cerberus.png`, `ch_lineup_scale.png`, `pose_hades_*`, `pose_anubis_*`, `pose_kid_*`, `bg_domain_hades.png`, `bg_domain_anubis.png`, `bg_field_avenue.png`, `bg_field_well.png`, `bg_field_sphinxfoot.png`, `bg_field_altar.png`, `bg_tent_night.png`, `prop_bident.png`, `prop_was_staff.png`, `prop_scale_gold_small.png`, `prop_feather_maat.png`, `prop_pomegranate.png`, `prop_silver_coin.png`, `prop_flashlight.png`, `fx_*`. Attach the listed references with each prompt so the design stays the same.

---

## HOOK

### #1 · `kf_01_hook_bident_thrust.png`
- 0.0 s · cu · bident thrust at the lens, dutch -5, push + pan feel.
- Refs: `ch_hades_turnaround.png`, `prop_bident.png`, `fx_glint_hades.png`.
- Overlay: none.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, thin cyan rim light, no gore, no text, portrait 9:16 1080x1920, bottom 22% and top 8% calm. Dutch angle tilted -5 degrees, close-up. From the LEFT edge a black iron bident with EXACTLY TWO curved tines (#2B3556-black, edge glowing #2FE0C9) thrusts straight at the camera, tines huge in the foreground, ghost-blue Styx fire crawling along both tines, torn fog streaming around it. Behind the shaft on the left a gaunt cold god's half-face in shadow: cracked cheek with glowing cyan fissures, a hollow black eye socket with a bright cyan almond glint, dissolving dark helm edge; his long clawed fingers grip the shaft. Embers and cyan sparks float in the air, thick fog on the right. Cinematic horror, cold and menacing, no blood.`

### #2 · `kf_02_hook_pillar_hits_tines.png`
- 1.0 s · ecu · gold pillar hits the tines.
- Refs: `fx_pillar_anubis.png`, `prop_bident.png`, `fx_beamclash_draw.png`.
- Overlay: none.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme close-up. Two black bident tines (exactly two, curved, edged cyan #2FE0C9) enter from the LEFT. A thick vertical gold pillar of light (#FFD95A, core #FFF6C8, vertical streaks) slams into them from the RIGHT side of frame. At the contact point a cream-white #F4FFF8 flash with a round shockwave ring; gold and cyan sparks crawl up the shaft and spray outward, dark fog torn apart around it. Radial speed lines. Cold cyan on the left half, warm gold on the right half, ivory-white where they meet. No characters' faces, no blood.`

### #3 · `kf_03_hook_wide_pillar_vs_bident.png`
- 2.0 s · wide-low · pillar and bident locked, Hades LEFT, Anubis RIGHT.
- Refs: `ch_lineup_scale.png`, `bg_field_avenue.png`, `fx_pillar_anubis.png`, `fx_shockwave.png`.
- Overlay (user): "WHO SURVIVES?" slams in at 2.0 s. Leave the upper-middle area (about y 150-500) mostly dark fog so the words stay readable. The image has no text.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, thin rim lights, no gore, no text, portrait 9:16 1080x1920, bottom 22% and top 8% calm. Low-angle wide shot of a fog-drowned avenue of enormous sphinx statues and toppled columns (stone #5B5A58) vanishing into fog. On the LEFT stands HADES, a gaunt asymmetrical god about 3x human height, black smoke cloak, cracked half-face with cyan fissures, dissolving helm, thrusting a black bident with exactly two tines (cyan edge) toward the right. On the RIGHT stands ANUBIS, solid symmetrical black jackal-headed god with tall pointed ears, gold eyes, white linen kilt, gold usekh collar, gold was-staff, gold-blue aura, raising his arm. Between them a gold pillar of light and the bident tines are locked together in the centre, an ivory #F4FFF8 flash and a round shockwave rolling the mist outward along the ground. Cyan fire on the left, gold on the right. The empty upper-middle sky is dark fog (space for a title added later). Dignified, no blood.`

---

## SPLIT-ROLL + INTROS

### #4 · `kf_04_splitroll_lock_left.png`
- 3.0 s · split-roll · two columns MONSTER | GUARDIAN, lock LEFT at 4.1, shatter burst.
- Refs: `ch_hades_turnaround.png`, `fx_impact_bw.png` (only for the burst).
- Overlay (user): the labels MONSTER and GUARDIAN, the spinning-card effect and the shatter animation. Leave the blank space for them.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark night palette #070A14 #0E1426, no gore, no text, no letters, portrait 9:16 1080x1920, bottom 22% and top 8% calm. Vertical layout split into TWO equal columns by a thin bright vertical line in the centre. LEFT column (MONSTER, just locked): a dark cyan-green card with a gaunt cloaked god silhouette (cracked cyan fissures, dissolving helm, a two-tined bident), cyan rim light, cyan sparks bursting outward from the card's edges, glowing frame. RIGHT column (GUARDIAN, still spinning): vertical motion-blurred strips of gold #FFD95A and deep blue #1F4FA8 with a faint jackal-eared silhouette, no sharp detail. Leave the top 12% of each column as an empty dark band. Cold cyan on the left, warm gold on the right.`

### #5 · `kf_05_hades_rises_erebus.png`
- 4.3 s · low EL · scene `domain-erebus`, Hades rises out of the Styx.
- Refs: `bg_domain_hades.png`, `ch_hades_turnaround.png`, `pose_hades_styx.png`, `fx_pillar_hades.png`.
- Overlay (user): plate "HADES" + "GREEK LORD OF THE UNDERWORLD" appears 4.6-10.8 s (same plate stays through #6-#8). The image has no text.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme low-angle shot looking up from the surface of a black river. Erebus, the underworld: a starless endless dark cavern sky #070A14, a black Styx river #05060B with a glowing cyan #2FE0C9 shoreline, grey-white asphodel flowers #9AA6A8 on the banks, leaning dark columns and black spires (#171B2C) vanishing in blue-green fog #2B3556. HADES, a gaunt asymmetrical god about 3x human height (cracked half-face with cyan fissures, hollow eyes with cyan glints, helm edge dissolving into mist, smoke-black cloak, one over-long clawed arm, black bident with exactly two tines), rises monumental out of the river, towering over the viewer, centred slightly left, face turned right. A dark Styx-cyan pillar of shadow with cyan edge, offset to one side, not covering his face. Cyan embers drifting, cold light from the water below. Cold and quiet menace, no blood.`

### #6 · `kf_06_hades_face_scar.png`
- 6.2 s · cu · face and shoulder scar, dutch 6.
- Refs: `ch_hades_expressions.png` (E1), `ch_hades_turnaround.png`.
- Overlay: plate continues.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm, dutch angle tilted 6 degrees. Close-up of HADES, a cold ancient god: half of his face cracked like dry earth with glowing cyan #2FE0C9 fissures running from the eye socket down the cheek and chin, the other half flat cold grey #6E7A7C; hollow black eye sockets with cyan almond glints; a dark helm #10131F whose edge melts into mist over his forehead; long black hair turning to smoke, pointed beard; lips thin, expression calm and cold. In the lower-left of the frame, on his shoulder, a clearly visible pale old ash-crack scar with a faint cyan glow (a very old arrow wound, no blood, just a pale glowing crack). Behind him the Erebus cavern: black river, asphodel, dark columns in blue-green fog. Cyan rim light on the cheek, cold light from below. Face placed in the upper two thirds of the frame.`

### #7 · `kf_07_hades_eye_glint.png`
- 8.0 s · ecu at eye.
- Refs: `fx_glint_hades.png`, `ch_hades_expressions.png`.
- Overlay: plate continues.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920. Extreme close-up of one eye of HADES in the upper-middle of the frame: a hollow black eye socket in a grey cracked face (#6E7A7C and #454F52), glowing cyan #2FE0C9 fissures spreading from the corner of the socket, the edge of a dark helm dissolving into mist at the top, and inside the socket a sharp bright cyan almond glint (core #D5FFF6) with a small 4-point sparkle. Cold, calm, ancient. A few cyan embers and mist in the dark background #0E1426. Nothing in the bottom 22%.`

### #8 · `kf_08_hades_asphodel_wide.png`
- 9.5 s · wide · Hades over the Asphodel field, bident planted, blue soul-lights.
- Refs: `bg_domain_hades.png`, `pose_hades_cerberus.png`, `fx_orbs_hades.png`.
- Overlay (user): plate `HADES` + `GREEK LORD OF THE UNDERWORLD` (slam/pop, 4.6-10.8). Reserve the top 8-16% and the clean dark space left of him. The image has no text.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide shot of the Asphodel field of the underworld: a starless cavern sky #070A14, a field of grey-white asphodel flowers #9AA6A8 across the ground, a black Styx river with a glowing cyan edge across the foreground, leaning dark columns and black spires in blue-green fog, faint translucent shadow-spirit shapes without faces. HADES stands in the centre-left, small relative to the cavern but clear (gaunt, cracked cyan half-face, dissolving helm, smoke-black cloak, over-long clawed arm), his black bident with exactly two cyan-edged tines planted upright in the ground at his right side, face turned right. Many small cyan #2FE0C9 soul-lights (orbs with soft tails) drift around him. Keep the top band dark and empty for a title plate. Cold, vast, quiet, no blood.`

### #9 · `kf_09_splitroll_lock_right.png`
- 11.4 s · split-roll · left stays locked, right spins and locks at 12.1 with flash.
- Refs: `ch_hades_turnaround.png`, `ch_anubis_turnaround.png`.
- Overlay (user): MONSTER / GUARDIAN labels and the emerge animation.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark night palette #070A14 #0E1426, no gore, no text, no letters, portrait 9:16 1080x1920, bottom 22% and top 8% calm. Vertical layout split into TWO equal columns by a thin bright vertical centre line. LEFT column (MONSTER, already locked, dimmer): the cyan-green card with a gaunt cloaked god silhouette (cracked cyan fissures, dissolving helm, two-tined bident), calm and steady. RIGHT column (GUARDIAN, just locking): a gold-and-lapis card with a solid black jackal-headed god silhouette (tall pointed ears, gold eyes, white kilt, gold collar, was-staff) in front of a gold sun-disc aura, a large white-gold flash burst and gold sparks exploding from the card's edges. Keep the top 12% of each column as an empty dark band. Cold cyan on the left, hot gold on the right.`

### #10 · `kf_10_anubis_lands_maat.png`
- 12.8 s · low EL · scene `domain-maat`, Anubis lands, sandals cracking the stone.
- Refs: `bg_domain_anubis.png`, `ch_anubis_turnaround.png`, `pose_anubis_block.png`, `fx_pillar_anubis.png`.
- Overlay (user): plate `ANUBIS` + `EGYPTIAN GUIDE OF SOULS` from 12.9 s to 19.0 s (through #13). The image has no text.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme low-angle shot looking up in the Hall of Ma'at in the Duat: a colossal hall of gold-and-black lotus-headed columns in two rows (#0D0D10 with gold #E8B923), walls deep blue #10162E, a mirror-polished black floor #1A1A20 reflecting gold, a giant golden balance hanging in dark blue air far behind, rows of small glowing squares high above (no faces). ANUBIS lands heavily in the centre-right, towering and dignified: black jackal head with tall pointed ears and gold eyes, white linen kilt, broad gold usekh collar, gold armlets, tall gold was-staff, gold sun-disc aura, his feet cracking the stone floor with gold cracks and dust. A gold pillar of light offset to the right side of him, not covering his face. Gold embers. Holy, solid, calm, never comic, no blood.`

### #11 · `kf_11_anubis_face_staff.png`
- 14.8 s · cu · jackal face, was-staff upright, dutch -5.
- Refs: `ch_anubis_expressions.png` (E1), `prop_was_staff.png`.
- Overlay: plate continues.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm, dutch angle tilted -5 degrees. Close-up of ANUBIS, a dignified solemn god: black jackal head #0D0D10 with a long slim muzzle (mouth closed, no fangs), tall pointed upright ears, calm gold almond eyes #FFD95A (never red), gold rim light along ears and muzzle, a broad usekh collar in gold, lapis, turquoise at the lower edge, a tall gold was-staff held upright beside his face on the left of the frame. Behind him the Hall of Ma'at: dark blue wall, gold lotus columns, a gold sun-disc aura glowing behind his head (gold to blue). Face in the upper two thirds of the frame. Serious and noble, not funny, no blood.`

### #12 · `kf_12_anubis_eye_glint.png`
- 16.6 s · ecu at eye.
- Refs: `fx_glint_anubis.png`, `ch_anubis_expressions.png`.
- Overlay: plate continues.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920. Extreme close-up of one narrowed gold almond eye of ANUBIS (#FFD95A with a bright #FFF6C8 core and a diagonal light streak with a small 4-point sparkle) set in black jackal fur #0D0D10 with flat #1A1A20 shadow shapes, the base of a tall pointed ear at the top, thin gold rim light, a hint of the gold usekh collar at the very edge. Background deep blue #10162E with a soft gold aura. Calm, severe, noble, not threatening, no red. Eye in the upper-middle, bottom 22% empty dark.`

### #13 · `kf_13_anubis_raises_scales.png`
- 18.0 s · wide · Anubis raises golden scales, white feather on one dish, gold orbs.
- Refs: `bg_domain_anubis.png`, `pose_anubis_weigh.png`, `prop_scale_gold_small.png`, `prop_feather_maat.png`, `fx_orbs_anubis.png`.
- Overlay (user): plate `ANUBIS` + `EGYPTIAN GUIDE OF SOULS` (ends 19.0 s). Reserve the top 8-16% band as dark. The image has no text.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide symmetrical shot of the Hall of Ma'at: two rows of gold-and-black lotus columns, mirror-black floor reflecting gold, deep blue walls, rows of tiny glowing squares high above (no faces), a colossal golden balance far behind. ANUBIS stands in the centre, dignified, black jackal head with tall pointed ears and gold eyes, white linen kilt, gold usekh collar, was-staff in one hand, raising a golden hand-scale high with the other: the left dish is empty (a faint warm glow), the right dish holds one long curved white ostrich feather (#F1E9D6, gold quill). Many small gold #FFD95A orbs drift around the scales, soft gold-blue aura behind him. Keep the top band dark and empty for a plate. Sacred, calm, never comic.`

### #14 · `kf_14_vs_split_locked.png`
- 20.0 s · VS · both columns locked, emerge back.
- Refs: `kf_04_..`, `kf_09_..` (the two locked cards), `ch_lineup_scale.png`.
- Overlay (user): "VS" slam in the middle, "WHO WINS? COMMENT" blink below, then shatter. Draw nothing in the centre, where the VS lands, or in the lower 25%.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark night palette #070A14 #0E1426, no gore, no text, no letters, portrait 9:16 1080x1920. Two vertical columns split by a thin bright centre line, both locked and fully visible. LEFT column (MONSTER): HADES, gaunt cloaked god with a cracked cyan half-face, dissolving helm, two-tined bident, in a cyan-green card with cold cyan rim light and fog, facing right. RIGHT column (GUARDIAN): ANUBIS, solid black jackal-headed god with tall ears, gold eyes, white kilt, gold collar, was-staff, in a gold-and-lapis card with a gold sun-disc aura, facing left. Both figures about the same size, filling their columns from the top 10% to about the middle of the lower half. A clean empty dark circular space is left at the centre line (middle of the frame) and the lower 25% is empty for text. Sparks of cyan on the left and gold on the right, tense and symmetrical.`

---

## STORY (setup)

### #15 · `kf_15_tent_dig_fog.png`
- 21.6 s · wide · small tent at the fence of a dig, sphinx avenue far behind.
- Refs: `bg_tent_night.png`, `bg_field_avenue.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy MOONLESS night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide establishing shot of a desert-edge archaeological dig at night in thick layered fog. In the lower-right a small deep-blue tent #243556 glowing warm yellow-orange #FFC94D from inside, next to a fenced dig pit with a tarp net and a few tools. In the distance, an avenue of low stone sphinx statues (#5B5A58, some toppled) and broken columns vanishing into the fog toward the upper-left. Faint dune horizon. A faint cold cyan glow leaks from far behind the sphinxes on the left. A few floating embers. Quiet, uneasy, nobody in sight, no characters visible.`

### #16 · `kf_16_pomegranate_kid_wakes.png`
- 23.4 s · insert · pomegranate rolls past the tent flap; the kid's eyes open.
- Refs: `prop_pomegranate.png`, `pose_kid_sleep.png`, `prop_flashlight.png`, `ch_kid_turnaround.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Foreground low in the frame: a single round red pomegranate #C8202F (highlight #E8505E, shade #8F1521, small crown on top, one small crack showing seeds, NOT an apple) rolling through the fog across sand, with a faint cyan shimmer on its surface. In the middle-background, the open flap of a deep-blue tent glowing warm yellow inside; in the gap, a small gender-neutral child lying in a sleeping bag with messy dark hair and big round eyes just opening, striped pale-blue and white pyjama collar, a red scarf beside the pillow, clutching an oversized grey flashlight. Child's face in the middle of the frame, safe and calm, no blood.`

### #17 · `kf_17_kid_follows_fruit.png`
- 25.2 s · follow · kid's back to camera follows the fruit between the first sphinxes.
- Refs: `pose_kid_follow_pomegranate.png`, `ch_kid_turnaround.png`, `prop_pomegranate.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Follow shot from behind: a small gender-neutral kid (messy dark hair, striped pale-blue and white pyjamas, long red scarf with a flying tail, red shoes) seen from the BACK walking cautiously, holding an oversized grey flashlight whose warm yellow beam #FFE08A swings across the sand ahead. A red pomegranate #C8202F rolls ahead in the beam. On both sides, the first stone sphinx statues (#5B5A58, mossy patches #3E5A44) rise from the thick fog. The kid is small, centred slightly right in the lower middle of the frame, above the bottom 22%. Tense and quiet, no monsters visible.`

### #18 · `kf_18_sphinx_avenue_looms.png`
- 26.7 s · low · enormous sphinxes over the tiny kid.
- Refs: `bg_field_avenue.png`, `ch_kid_turnaround.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226 stone #5B5A58, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Low-angle shot looking up along an avenue of enormous stone sphinx statues (some with broken heads, toppled Doric-style columns, mossy patches) that loom over the viewer in rows, the rows converging into thick fog. Tiny at the bottom-centre, a small kid seen from behind (dark messy hair, striped pale-blue and white pyjamas, red scarf, red shoes) with a small oversized flashlight and a thin warm yellow beam, dwarfed by the statues. A very faint cyan glow in the far fog. Heavy, ominous scale, no monsters, no blood.`

### #19 · `kf_19_relief_heart_feather.png`
- 28.2 s · insert · flashlight beam sweeps the broken altar relief: heart vs feather.
- Refs: `bg_field_altar.png`, `prop_feather_maat.png`, `prop_scale_gold_small.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy night, palette #070A14 #0E1426 stone #5B5A58 shadow #34332F light #8B8A84, no gore, no text, no readable letters or hieroglyphs, portrait 9:16 1080x1920, bottom 22% calm. Close view of a cracked stone altar face lit by a warm yellow flashlight beam #FFE08A coming from the lower-right. Carved in shallow relief: a balance scale, on one dish a simple stylised round heart glyph (a carved symbol, not anatomical), on the other dish a long curved feather; only simple geometric carved marks around them. The relief is cracked, mossy at the edges (#3E5A44). A small bright glint on the carving. Dark fog around. A small piece of the kid's red scarf tail at the very edge of the frame (no face). Quiet, mysterious.`

### #20 · `kf_20_pomegranate_coin_at_shaft.png`
- 30.0 s · cu · pomegranate at the lip of an open tomb shaft; the beam finds a silver coin.
- Refs: `bg_field_well.png`, `prop_pomegranate.png`, `prop_silver_coin.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 sand #3B3226 #7A6A4C, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up on the ground: the stone square lip of an open tomb shaft (a black square hole with a faint cold cyan #2FE0C9 glow and low fog creeping out of it) in the upper half. A red pomegranate #C8202F with a small crown has just stopped rolling right at the lip. In the lower-right, sunk in the sand, a thin round silver coin (#C9D1DC, shade #7D8795, simple stylised embossed portrait) catches a warm yellow flashlight beam #FFE08A with a small bright silver glint. No people in frame. Quiet dread.`

### #21 · `kf_21_fingers_on_coin_blue_light.png`
- 31.8 s · ecu · the kid's fingers close on the coin; cold blue light climbs their face.
- Refs: `prop_silver_coin.png`, `ch_kid_turnaround.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme close-up: a small child's hand (warm skin #E3B491) in the lower-middle of the frame closing around a thin silver coin on sand. Above it in the upper half the child's face is half visible: big round eyes with white highlights, messy dark hair, a red scarf edge at the chin, looking down in wonder and worry (not terrified, no tears). Cold cyan-green #2FE0C9 light climbs up from below across the hand and the lower half of the face, a few cyan sparks. The beam of the flashlight is a small warm yellow glow at the edge. No monster touching the child, no blood.`

### #22 · `kf_22_earth_splits_black_chariot.png`
- 33.4 s · low dutch · sand cracks, driverless black chariot with pale horses bursts out of the shaft.
- Refs: `bg_field_well.png`, `fx_fog_layers.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Low-angle shot, dutch angle tilted 8 degrees. The desert ground splits open in a jagged crack glowing cyan #2FE0C9 from within, sand and stone blasted outward in sharp flat shapes. A DRIVERLESS black ancient chariot (flat black #05060B shapes, curved front, spoked wheels with cyan rim light) bursts out of the crack, pulled by four pale grey-white horses (#C9D1DC, #7A8896) with manes of smoky fog and glowing cyan eyes, rearing in the air, no rider. The shape is large and looming, fog swirling. Sphinx shapes tiny and dark in the far background. Cold cyan light from below, dramatic, no blood, no injured animals.`

### #23 · `kf_23_hades_steps_from_chariot.png`
- 35.0 s · low EL · Hades steps out, bident grounded, Styx glows in the crack behind.
- Refs: `ch_hades_turnaround.png`, `pose_hades_styx.png`, `prop_bident.png`, `fx_pillar_hades.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, thin cyan rim light, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme low-angle shot looking up at HADES, a gaunt asymmetrical god about 3x human height, stepping down from the black chariot at the LEFT-centre and facing right: cracked half-face with cyan #2FE0C9 fissures, hollow eyes with cyan glints, dark helm edge dissolving into mist, smoke-black cloak with torn spiky hem, over-long clawed arm, a black bident with exactly two cyan-edged tines grounded beside him, a pale old scar on his shoulder. Behind him a wide crack in the sand glowing with black Styx water edged cyan, fog rolling out. A dark pillar of shadow with cyan edge rises beside him (offset, not covering his face). Embers. Monumental, cold, calm, no blood.`

### #24 · `kf_24_ots_kid_bident_strike.png`
- 36.8 s · ots over the kid's shoulder · the bident drives at us (whip RIGHT).
- Refs: `ch_hades_turnaround.png`, `ch_kid_turnaround.png`, `fx_slash_bident.png`.
- Safety: the kid is only a back-of-head silhouette at the edge; the bident stops in front of the lens and does not touch the kid. No blood.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, thin cyan rim light, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Over-the-shoulder shot from behind a small kid: in the lower-right foreground, the back of the kid's head and shoulder (messy dark hair, red scarf, striped pale-blue and white pyjama) as a dark soft shape at the edge. Facing the camera from the LEFT-centre, HADES towers colossal (gaunt, cracked cyan half-face, hollow glowing eyes, dissolving helm, black cloak) thrusting his black two-tined bident (exactly two curved tines edged cyan) toward the lens, a curved cyan slash trail with white core streaking behind the tines, motion lines. Cold cyan light, fog torn. The tines stop short in front of the viewer. Tense, no contact, no blood.`

### #25 · `kf_25_anubis_lands_before_kid.png`
- 38.1 s · wide · gold light drops from the fog; Anubis lands in front of the kid.
- Refs: `pose_anubis_block.png`, `ch_anubis_turnaround.png`, `ch_kid_turnaround.png`, `fx_pillar_anubis.png`.
- Safety: the kid is tiny and low in the frame behind Anubis' leg, not threatened.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide shot of a desert graveyard with sphinx statues and toppled columns in fog. On the RIGHT-centre, ANUBIS lands from above in a gold pillar of light: black jackal head with tall pointed ears and gold eyes, white linen kilt, gold usekh collar, forearm linen wraps, gold was-staff, a gold-blue aura disc behind him, boots cracking the stone with gold cracks and a ring of dust; he faces LEFT. A small kid (striped pale-blue and white pyjamas, red scarf, red shoes) crouches tiny at the lower-right behind him, safe. On the LEFT in the fog, the huge dark silhouette of Hades with two cyan glints for eyes and a bident. Gold on the right, cyan on the left. Dignified, no blood.`

### #26 · `kf_26_staff_meets_bident.png`
- 39.4 s · cu · was-staff meets bident, sparks, flash, both recoil.
- Refs: `prop_was_staff.png`, `prop_bident.png`, `fx_beamclash_draw.png`, `fx_shockwave.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up of the first clash. From the LEFT, the two curved cyan-edged tines of a black bident (exactly two tines) driven by a dark arm in a black sleeve with long clawed fingers. From the RIGHT, a gold was-staff held horizontally by a gold-armleted dark arm with white linen wrist wraps. The staff and tines meet at the centre of the frame in an ivory-white #F4FFF8 flash with a round impact ring, gold and cyan sparks spraying outward, both arms slightly recoiling. Behind them the jackal-eared silhouette of Anubis on the right and the helm edge of Hades on the left in dark fog. Gold on the right, cyan on the left, no blood.`

### #27 · `kf_27_kid_runs_away.png`
- 40.6 s · follow · OWN SHOT: the kid runs away from camera, out of frame to the right, toward the fallen sphinx.
- Refs: `pose_kid_run_back.png`, `ch_kid_turnaround.png`, `bg_field_sphinxfoot.png`.
- Safety: the kid is shown from the BACK only, running to safety, no monster near, no blood. After this shot the kid is not in any battlefield frame until the hiding-spot cutaways.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Follow shot from behind: a small gender-neutral kid (messy dark tousled hair, striped pale-blue #8FA9C9 and white pyjamas, long red scarf #C8202F flying sideways, red shoes) seen from the BACK, running away from the camera toward the RIGHT edge of the frame, arms swinging, oversized flashlight bouncing with a thin warm yellow beam on the sand, dust kicked up behind. Far ahead on the right a toppled giant sphinx statue lies on its side (a hiding place). Only in the distant LEFT fog, very faint, a cyan glow and a gold glow of the two gods fighting, tiny and blurred. The kid takes the middle-right of the frame, above the bottom 22%. Safe, urgent, no monster in the foreground, no blood.`

### #28 · `kf_28_wide_face_off.png`
- 42.4 s · wide · establishing face-off; sphinx far right; shaft in between.
- Refs: `ch_lineup_scale.png`, `bg_field_avenue.png`, `bg_field_well.png`, `bg_field_sphinxfoot.png`.
- Safety: kid NOT visible.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226 stone #5B5A58, thin rim lights, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Epic wide shot of the desert-edge graveyard: a stone sphinx avenue, toppled columns, a cracked altar, in the centre-left a square tomb shaft with a cyan glow and creeping fog. On the LEFT stands HADES (gaunt, cracked cyan half-face, dissolving helm, black cloak, black two-tined bident), about 3x human size, facing right. On the RIGHT stands ANUBIS (black jackal head with tall ears, gold eyes, white kilt, gold collar, was-staff, gold-blue aura), same height, facing left. Far on the right edge a toppled sphinx statue lies on its side. Fog crawls across the ground, embers float, cinematic letterbox feeling. Symmetric tension, gold on the right, cyan on the left. No kid visible.`

---

## BEAT 1 · probe

### #29 · `kf_29_hades_lifts_helm.png`
- 44.0 s · cu · Hades lifts the helm of mist; the edges dissolve into his face.
- Refs: `pose_hades_helm_vanish.png`, `ch_hades_expressions.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up of HADES' head (cracked grey half-face, cyan fissures, hollow eyes with fading cyan glints) as his over-long clawed left hand lifts the dark helm of mist #10131F from the side: the helm's edge dissolves into grey-blue mist that creeps over his cheek, forehead and the sockets, so the face is half translucent (60% opacity, fading into the fog). The glints in his eyes are dimming. Slow, cold, cinematic. Embers, soft cyan rim light, dark fog background. Face in the upper two thirds.`

### #30 · `kf_30_hades_vanishes_fog.png`
- 45.6 s · wide · Hades fades; only fog, a drifting bident glint, faint blue breath on the LEFT.
- Refs: `pose_hades_helm_vanish_eyesonly.png`, `bg_field_avenue.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide shot of the desert graveyard in thick fog. On the LEFT where a giant god stood, there is only a faint human-shaped void in the mist: two tiny cyan almond glints high up, a small thin cyan glint along one bident-tine drifting in the air, and a faint cyan breath-cloud. A few tan-cyan orbs fade into the fog. On the RIGHT, ANUBIS stands solid, wary and dignified (black jackal head, tall ears, gold eyes, white kilt, gold collar, was-staff, gold aura), facing left. A toppled sphinx and the tomb shaft glow faintly between. Empty, tense, quiet.`

### #31 · `kf_31_ots_anubis_slash_from_fog.png`
- 47.0 s · ots over Anubis' shoulder · a bident slash streaks at us from the empty fog (whip RIGHT).
- Refs: `ch_anubis_turnaround.png`, `fx_slash_bident.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Over-the-shoulder shot from behind ANUBIS: in the lower-right foreground the back of his head and one tall pointed jackal ear, gold usekh collar and shoulder with gold rim light, soft dark shape. He faces LEFT toward empty thick fog. Out of the fog from the LEFT a large curved cyan #2FE0C9 crescent slash with a white core and black edge streaks straight toward the camera, cyan motion lines and fog torn apart, no attacker visible, only a faint pair of cyan glints in the fog. Cold cyan on the left, warm gold rim on the right. Sudden menace, no blood.`

### #32 · `kf_32_anubis_raked_staggers.png`
- 48.3 s · cu · tines rake Anubis' linen wrap; he staggers, gold sparks.
- Refs: `ch_anubis_expressions.png` (E3), `fx_slash_bident.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up of ANUBIS facing LEFT, staggering back half a step: his black jackal head with tall pointed ears and gold eyes narrowed in effort (dignified, no fangs), gold usekh collar, a forearm raised with a white linen wrap that two curved cyan-edged bident tines have just raked across (the linen cloth ripped with a few loose cloth strips and a spray of gold sparks, no wound, no blood). A cyan streak and a white-gold flash at the point of contact. Gold rim light, dark fog, cyan glow from the left. Face in the upper two thirds.`

### #33 · `kf_33_anubis_eye_opens_hand.png`
- 49.6 s · ecu · gold eye blazes; his hand opens (match cut: eye -> slash arc).
- Refs: `fx_glint_anubis.png`, `pose_anubis_openroad.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark night palette #070A14 #10162E, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Extreme close-up of ANUBIS' gold almond eye blazing: bright #FFF6C8 core, #FFD95A iris, a curved crescent-shaped gold arc of light sweeping through it like a slash, a 4-point sparkle. Black jackal fur around the eye, a tall ear at the top. In the lower part of the frame (still above the bottom 22%) his open dark hand with gold armlet, palm opened toward the left, gold light threads flowing out of the palm. Gold orbs, soft gold-blue aura behind. Severe, calm, noble.`

### #34 · `kf_34_gold_slash_across_sand.png`
- 50.9 s · versus · a gold slash rips across the sand from RIGHT to LEFT, tracing a path of light (whip LEFT).
- Refs: `pose_anubis_openroad.png`, `fx_slash_linen.png`, `fx_orbs_anubis.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Wide-medium versus shot. On the RIGHT, ANUBIS stepping forward with one foot, the was-staff planted in the sand and one arm thrown to the left, black jackal head with tall ears and gold eyes, white kilt, gold collar, gold aura. From his staff a straight bright gold crescent slash (#FFD95A, core #FFF6C8) rips across the sand toward the LEFT, leaving a glowing gold road with simple geometric gold marks and orbs lined along it, the sand cracking and flying. On the LEFT edge, only faint fog and two faint cyan glints where the invisible Hades stands. Motion lines to the left. Gold on the right, cyan on the left, noble, no blood.`

### #35 · `kf_35_slash_hits_reveals_scar.png`
- 52.2 s · cu · the slash hits; the helm shreds into mist, Hades is exposed; his hand clutches the pale scar.
- Refs: `ch_hades_expressions.png` (E3), `ch_hades_wounded.png`, `pose_hades_*`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up of HADES, suddenly visible, jerking back as a gold slash hits him from the right: his dark helm shreds into drifting mist, revealing the cracked grey half-face and cyan fissures glowing, hollow eyes narrowed with restrained shock (dignified, not comic). His over-long clawed hand clutches the shoulder where a pale old ash-crack scar glows faintly cyan (a very old arrow wound, no blood, just a glowing crack). An ivory #F4FFF8 flash and gold sparks at the right edge, cyan rim light. Dark fog. Face and shoulder in the upper two thirds.`

### #36 · `kf_36_cerberus_climbs_out.png`
- 53.8 s · low EL · the crack widens; three red-eyed hound heads climb out of the earth, dutch 6.
- Refs: `ch_cerberus.png`, `fx_orbs_cerberus_eyes.png`, `pose_hades_cerberus.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm, dutch angle tilted 6 degrees. Extreme low-angle shot. The ground widens into a jagged crack glowing cyan #2FE0C9, and out of it climbs CERBERUS, a huge flat black #05060B silhouette with a smoky edge: three hound heads clustered like a flower, long muzzles, pointed ears, three pairs of small red #C8202F eyes with #FF8A7A cores, thin cyan mouth lines, no teeth, body melting into dark Styx water and smoke. It towers over the viewer on the LEFT-centre. Far on the RIGHT, a small gold-lit silhouette of ANUBIS with a staff for scale. Cold cyan light from the crack, fog, embers. Ominous, no blood, no drool.`

### #37 · `kf_37_cerberus_lunges.png`
- 55.3 s · versus · Cerberus lunges at Anubis (whip RIGHT following the jaws).
- Refs: `ch_cerberus.png`, `ch_anubis_turnaround.png`, `pose_hades_cerberus.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Fast versus shot with motion blur lines toward the right. On the LEFT and centre, CERBERUS lunges: a huge flat black silhouette with three hound heads with long muzzles, three pairs of red #C8202F eyes, thin cyan mouth lines, smoke trailing, no teeth, no drool. Behind it on the far left, the dark tall silhouette of HADES with a bident held out toward the right, cyan glints for eyes. On the RIGHT ANUBIS braces, facing LEFT, staff raised, gold eyes steady, white kilt, gold collar, gold-blue aura. Gold on the right, cyan on the left. Sand sprayed up, fog torn. Tense, no blood.`

### #38 · `kf_38_linen_binds_jaws.png`
- 56.7 s · cu · Anubis plants the staff; a gold pillar flares and pale linen bands lash the hound's jaws shut; Cerberus thrown back.
- Refs: `pose_anubis_linen.png`, `fx_slash_linen.png`, `fx_pillar_anubis.png`, `ch_cerberus.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up. On the RIGHT, ANUBIS (black jackal head with tall pointed ears and gold eyes, gold usekh collar, white linen wraps on forearms) plants his gold was-staff firmly in the sand; a short gold pillar of light flares beside him (not covering his face). From his arm and shoulder cloth, bands of flat white linen light #F1E9D6 with gold edges (max three folds) fly LEFT and lash around the long muzzles of CERBERUS, a flat black silhouette with three hound heads and red #C8202F eyes, jaws bound shut with plain cloth of light, the beast thrown back to the LEFT. Cyan glow from the left, gold from the right. Clean cloth only, no mummy, no blood.`

---

## BEAT 2 · escalation (#39-#41)

### #39 · `kf_39_hades_slams_bident.png`
- 58.3 s · low dutch · Hades hammers the bident into the cracked earth (orbit slow).
- Refs: `pose_hades_styx.png`, `prop_bident.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556 sand #3B3226, thin cyan rim light, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm, dutch angle tilted 8 degrees. Extreme low-angle shot of HADES on the LEFT-centre, towering (gaunt, cracked cyan half-face, hollow eyes with cyan glints, helm edge in mist, black cloak with spiky hem flying upward, over-long clawed arm), both hands driving a black bident with exactly two cyan-edged tines down into the cracked ground in front of him; the earth cracks outward in jagged cyan-lit lines, dust and stones lifting, a circular cyan shockwave ring on the ground. Behind him a faint gold glow of Anubis on the far RIGHT edge. Cold, powerful, deliberate, no blood.`

### #40 · `kf_40_styx_coils_erupt.png`
- 59.8 s · wide · the black Styx erupts from the shaft as vast coils; the terrain rises on the same ground.
- Refs: `bg_field_styx_risen.png`, `bg_field_spires.png`, `bg_field_asphodel.png`, `bg_field_avenue.png`, `ch_lineup_scale.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night with no moon and no stars, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm, slight dutch tilt. Epic wide shot of the same sphinx-avenue graveyard being swallowed. From the tomb shaft at LEFT-centre, vast coils of black Styx water #05060B with glowing cyan #2FE0C9 edges rise like a giant serpent's body (coils only, no head, no snake face), rolling across the avenue, burying columns, drowning a toppled statue, rising from foreground to horizon in layers of far fog. Black spires #10131F with cyan tips jut from the sand, white-grey asphodel flowers #9AA6A8 bloom in a carpet across the sand. On the LEFT the enormous HADES stands over it, small and dark but unmistakable (cracked cyan face, bident with two tines). On the RIGHT tiny ANUBIS in gold light on the last dry stone with Egyptian columns still standing. Overwhelming scale, no blood.`

### #41 · `kf_41_black_water_floods_sandals.png`
- 61.5 s · cu · black water floods around Anubis' sandals; his gold aura flickers and shrinks.
- Refs: `ch_anubis_turnaround.png`, `bg_field_styx_risen.png`.
- Prompt: `Flat-vector 2D cartoon horror illustration, no outlines, bold solid shapes, 2-3 tone cel shading, dark foggy moonless night, palette #070A14 #0E1426 fog #2B3556, no gore, no text, portrait 9:16 1080x1920, bottom 22% calm. Close-up of ANUBIS from the knees down, in the upper-middle of the frame so the lower 22% stays empty dark water: sandaled feet and the base of his white linen kilt standing in rising black Styx water #05060B with glowing cyan #2FE0C9 edges flooding around them in swirling flat shapes, white-grey asphodel petals floating on it. The forked foot of his gold was-staff stands planted in the water at the right. His gold-blue aura behind him flickers and shrinks to a small dim halo. Cold cyan light from the water, a few gold embers fading, no face visible, dignified posture, no blood.`
