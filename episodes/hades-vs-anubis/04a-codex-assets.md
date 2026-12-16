# 04a · PROMPT CODEX CHO TÀI SẢN · tập #011 `hades-vs-anubis`

Phạm vi: character sheet, pose, bối cảnh, đạo cụ, FX (mục 9.1–9.5 của `03-design-bible.md`). Key frame `kf_NN` nằm ở file khác (04-codex-image-prompts.md). Thư mục lưu: `episodes/hades-vs-anubis/img/`.

**Cách dùng khối dán:** mỗi prompt bên dưới có các thẻ `{STYLE}`, `{HADES}`, `{ANUBIS}`, `{KID}`, `{CERB}`, `{NEG}`. (Bản đã bung sẵn để dán thẳng: `04a-codex-assets-expanded.md`.) Dán nguyên văn khối tương ứng ở mục 0 và 1 vào đúng chỗ thẻ (Find & Replace trong trình soạn thảo là nhanh nhất), rồi gửi Codex. Prompt sau khi thay là bản tự đủ. Mỗi mục có "NEG+" là negative bổ sung, nối sau `{NEG}`.

Quy ước chung: Hades luôn TRÁI nhìn sang PHẢI, Anubis luôn PHẢI nhìn sang TRÁI. Đỏ `#C8202F` chỉ ở bé, quả lựu, mắt Cerberus. Không chữ trong ảnh (kể cả nhãn "FRONT/SIDE"; nhãn góc do dựng thêm).

---

## 0. STYLE LOCK (dán vào đầu MỌI prompt, thay thẻ `{STYLE}`)

```
Flat-vector 2D cartoon illustration, cinematic dark horror cartoon mood, absolutely no outlines and no strokes, bold simple geometric shapes, clean sharp edges, solid color fills with 2-3 tone cel shading only, soft gradients allowed only for glow, aura and fog. Dark foggy moonless night, no moon, no stars, layered fog in three depths (far lightest). Every character has a thin 1-2% rim light on the edges in their own source color and 2-3 layers of soft aura behind them. Palette of the episode: night deep #070A14, night navy #0E1426, far fog #2B3556, near fog #46517A, dark sand #3B3226, light sand #7A6A4C, sphinx stone #5B5A58 (shadow #34332F, light #8B8A84), moss #3E5A44. LEFT side cold ghost-fire teal #2FE0C9 / #12A69A / #0D4F5A on blacks #05060B #10131F #1B2038. RIGHT side warm gold #FFD95A / #E8B923 / #A8761A with lapis blue #1F4FA8 / #3C7DE0 and linen #F1E9D6. Where both lights meet the color is ivory-white #F4FFF8. Red #C8202F is used only for the kid's scarf and shoes, the pomegranate and the Cerberus eyes. Cartoon-level horror with no gore. Consistent character design across all images. No text, no letters, no watermark, no logos, no UI.
```

## 0.1 NEGATIVE chung (thay thẻ `{NEG}`)

```
Disney Hercules Hades, blue flame-hair Hades, Supergiant Hades game, God of War, Percy Jackson, Marvel, Gods of Egypt movie, Assassin's Creed, The Mummy movie, photorealistic, realistic fur, 3D render, CGI, painterly texture, outlines, black strokes, gore, blood, wounds, corpses, skulls, text, letters, hieroglyph sentences, logos, watermark, extra fingers, extra limbs, deformed hands, human-headed Anubis, comedic or cute or mocking Anubis, red-eyed Anubis, visible fangs on Anubis, demon horns, bat wings, red or orange fire, crown, moon, stars, anime chibi
```

---

## 1. CHARACTER LOCK (copy vào MỌI prompt có nhân vật đó)

### 1.1 `{HADES}`
```
HADES, Greek lord of the dead: a tall gaunt hunched asymmetrical god about three times human height, sharp angular shoulders with the right shoulder higher, left arm overlong reaching down to the knee with five-jointed clawed fingers, right hand holding a black-iron BIDENT (exactly two curved prongs, never three, teal #2FE0C9 rim glow, wrapped in smoke). Left half of the face cracked like dry earth (#3A4244) with glowing #2FE0C9 fissures running from the eye socket to the chin, right half smooth cold grey (#6E7A7C). Eye sockets pitch black with almond-shaped teal #2FE0C9 lights. Simplified ancient Corinthian helm #10131F with its rim dissolving into mist, half covering forehead and nose bridge. Long black smoke hair, pointed beard. Robe of black smoke (#05060B to #1B2038, ragged spiky hem fading to transparent), ancient chiton #171B2C and himation #0A0C14 with a faint pale meander hem, a ring of bone keys #C9C2AE at the hip, an old faintly glowing crack scar on the right shoulder. No visible legs, drifting. Cold, calm, regal, never shouting. Teal rim light, dark light-eating aura.
```

### 1.2 `{ANUBIS}`
```
ANUBIS, Egyptian guide of souls: a tall noble god about three times human height, upright symmetrical powerful stance with feet shoulder-width apart and chest open. Black jackal head (#0D0D10, shade #1A1A20) with a long slim muzzle, tall pointed upright ears, almond-shaped golden eyes #FFD95A with a small bright glint, closed mouth, no teeth, solemn expression. Smooth muscular human torso in dark brown-black #1C1713. White pleated linen shendyt kilt #F1E9D6 (fan-shaped pleats in front, shadow #CFC3A8) with a gold belt. Broad layered usekh collar in gold #E8B923, lapis #1F4FA8, turquoise #2AA7A0 with a few tiny carnelian dots. Gold armlets and bracers, a white linen sash across one shoulder, a subtle light bronze scale breastplate over the collar (design suggestion, kept minor). Holds a tall gold was-staff #E8B923 (stylized canine head on top, forked base) and a small golden scale. Gold rim light #FFD95A, round sun-disc aura of gold then lapis blue behind him. Dignified, calm, holy, never comical, never menacing.
```

### 1.3 `{KID}`
```
THE KID, a child about 7-9 years old, gender-neutral, about one fifth of Anubis's height. Messy dark hair #2A1E22 (highlight #4A3640) with a few sticking-up strands covering half of the forehead, no hat. Big round eyes with large dark pupils #1B1218 and a tiny white highlight. Warm skin #E3B491 with shade #C58F6E. Loose wide-striped pajamas, horizontal stripes of pale blue #8FA9C9 and white #EDEFF4, long pants. A long red scarf #C8202F (shade #8F1521) with the tail flying. Simple red canvas shoes #C8202F. An oversized flashlight (half the kid's height, gray body #3C3F4A, flared head) with a small warm yellow beam (core #FFE08A, glow #FFC94D). Expression: scared but curious, small mouth, no crying.
```

### 1.4 `{CERB}`
```
CERBERUS, summoned hound of Hades, drawn very simply: a flat black silhouette #05060B with smoky edges #10131F and THREE large dog heads (long spiked muzzles, pointed ears) placed slightly offset like a cluster of flowers. Each head has a pair of small bright red eyes #C8202F with lighter cores #FF8A7A, and the mouth is only a thin teal #2FE0C9 glowing slit, no teeth, no drool. No legs visible, the body dissolves into black Styx water smoke below. About 1.2 times Anubis's height. No snakes.
```

---

## 2. Cách đọc mỗi mục
`File` · `Size` · `Ưu tiên` (P0/P1/P2) · `Ref` (ảnh đã vẽ để đính kèm làm tham chiếu) · `Prompt` · `NEG+`.
Mọi bản `_wide` (16:9 1920×1080) = cùng prompt, đổi bố cục thành ngang: "horizontal cinematic composition, same scene extended sideways, same left-teal and right-gold lighting split", giữ nguyên các chi tiết khác.

---

## P0 · CHARACTER SHEETS (16:9, 1920×1080)

### `ch_hades_turnaround.png` · 1920×1080 · P0 · Ref: none
```
{STYLE} Character turnaround model sheet on a flat dark background #0E1426, four full-body standing views of the same character at the same height in a row, evenly spaced: FRONT view, SIDE view (profile facing right, hunched, head forward, shoulder spikes visible, helm tilted, bident leaning forward, smoke tail trailing behind), BACK view (smoke cloak torn into five or six sharp tails, a glowing teal crack running down the spine, helm seen from behind, bone keys swinging at the hip), THREE-QUARTER view facing right (the main view, cracked face partly turned, one eye socket brighter). Front view: arms hanging, long left arm near the knee, right hand holding the bident planted on the ground, cracked face looking straight ahead, cloak open to both sides. Under the figures a row of 6 small flat color swatches with the main hex colors. No labels. {HADES} {NEG}
```
NEG+: pose changes between views, different heights, cropped feet, three-pronged trident.

### `ch_hades_expressions.png` · 1920×1080 · P0 · Ref: `ch_hades_turnaround.png`
```
{STYLE} Expression sheet: three large head-and-shoulders portraits of the same character side by side on flat dark background #0E1426, same scale, same angle (slightly three-quarter facing right). Portrait 1 COLD: thin straight mouth, two small teal eyes, faint cracks. Portrait 2 DEBT COLLECTOR: head slightly tilted, one corner of the cracked half of the mouth barely raised, eyes twice as bright, menacing but dignified. Portrait 3 HURT: one eye flickering dark, the shoulder scar crack glowing bright teal at the edge of the frame, mouth pressed shut, restrained shock, still regal and never comical. Same design as the reference image. {HADES} {NEG}
```
NEG+: laughing, open screaming mouth, red eyes, cartoon goofy faces.

### `ch_hades_wounded.png` · 1920×1080 · P0 · Ref: `ch_hades_turnaround.png`
```
{STYLE} Two full-body views of the same character on flat dark background #0E1426, left: WOUNDED variant (glowing teal cracks spread over half of the body like fractured stone, a piece of the helm broken off and falling as ash, the smoke cloak dissolving in patches, one prong of the bident cracked and glowing white, eyes dimmed to #12A69A, no blood, only ash and light), right: HONORABLE RETREAT variant (standing straight again, head bowed slightly, body turning into rising teal smoke from the feet up, dignified). Same design as the reference image. {HADES} {NEG}
```
NEG+: blood, open wounds, bones, crawling, humiliated pose.

### `ch_anubis_turnaround.png` · 1920×1080 · P0 · Ref: none
```
{STYLE} Character turnaround model sheet on a flat dark background #0E1426, four full-body standing views of the same character at the same height in a row: FRONT view (symmetrical, solemn face looking straight, staff in one hand, small golden scale in the other), SIDE view (profile facing left, long muzzle clearly readable, ears upright, usekh collar from the side, kilt flaring at an angle), BACK view (straight back, white linen sash crossing the shoulder, no tail, gold armlets, pleats of the kilt behind), THREE-QUARTER view facing left (the main view). Under the figures a row of 6 small flat color swatches with the main hex colors. No labels. {ANUBIS} {NEG}
```
NEG+: tail, helmet, sword, Roman soldier armor, human face, red eyes, teeth.

### `ch_anubis_expressions.png` · 1920×1080 · P0 · Ref: `ch_anubis_turnaround.png`
```
{STYLE} Expression sheet: three large head-and-shoulders portraits of the same jackal-headed god side by side on flat dark background #0E1426, same scale, three-quarter view facing left. Portrait 1 SOLEMN: muzzle closed, ears straight up, calm golden eyes. Portrait 2 JUDGING WARNING: eyes narrowed, ears slightly back, gold light brighter, stern but righteous. Portrait 3 TIRED BUT STEADY: eyes half closed, aura dimmer, head still held high, dignified. Same design as the reference image. {ANUBIS} {NEG}
```
NEG+: smile, tongue out, fangs, cute dog, angry snarl.

### `ch_kid_turnaround.png` · 1920×1080 · P0 · Ref: none
```
{STYLE} Character turnaround model sheet on a flat dark navy background #0E1426, four full-body standing views of the same child at the same height in a row: FRONT view (holding the oversized flashlight pointed down), SIDE view (profile facing right, scarf tail hanging), BACK view (clearly readable horizontal pajama stripes, red scarf, red shoes), THREE-QUARTER view facing right. Under the figures a row of 6 small flat color swatches with the main hex colors. No labels. {KID} {NEG}
```
NEG+: hat, hood, dress, bow, logo clothes, small flashlight, crying, blood, Stranger Things look, Coraline look.

### `ch_cerberus.png` · 1920×1080 · P0 · Ref: none
```
{STYLE} Three variants of the same effect-creature on flat dark background #0E1426, left to right: (1) a full black three-headed hound silhouette rising from black water smoke, rim lit teal; (2) only three pairs of floating small red eyes #C8202F with light cores in thick fog and no bodies visible; (3) a huge flat black shadow on the ground shaped like a human figure overlapped by a three-headed dog shadow, the dog heads swelling out of it. {CERB} {NEG}
```
NEG+: God of War Cerberus, Harry Potter Fluffy, Disney hound, realistic fur, teeth, drool, snake tail.

### `ch_lineup_scale.png` · 1920×1080 · P0 · Ref: `ch_hades_turnaround.png`, `ch_anubis_turnaround.png`, `ch_kid_turnaround.png`, `ch_cerberus.png`
```
{STYLE} Scale lineup on a flat dark background #0E1426, four characters standing side by side on one baseline, left to right: Hades (three times human height, facing right), Cerberus (1.2 times Anubis height, three heads), Anubis (three times human height, facing left), the kid (one fifth of Anubis height, in front near the bottom right of Anubis). Hades and Anubis nearly the same height. Use the reference images to keep every design identical. Hades: {HADES} Anubis: {ANUBIS} Kid: {KID} Cerberus: {CERB} {NEG}
```
NEG+: wrong proportions, kid as tall as knee-high giants, characters overlapping the kid's face.

---

## P1 · BỐI CẢNH (9:16, 1080×1920, không nhân vật; mỗi cái có bản `_wide`)

Chừa dải trên 8% và dải dưới 22% thoáng (ít chi tiết, tối hơn). Không chữ.

### `bg_domain_hades.png` · 1080×1920 · P1 · Ref: none
```
{STYLE} Environment, no characters. The realm of Hades, Erebus and the Asphodel fields: a starless endless cave ceiling of darkness, a black river Styx (#05060B with thin #2FE0C9 rim lines reflecting teal light) crossing the foreground, faint gray-white asphodel flowers on thin stalks (#9AA6A8) on both banks, leaning broken columns (#171B2C) and tall black rock spires rising out of the water in the fog, a few faint smoke-like soul silhouettes without faces, a dim ferry landing in the far distance. The only light source is the river below, casting teal light upward. Wide epic composition, huge spires dominate, tiny scale feeling. Nothing at the top of the frame, bottom 22% darker and calm. {NEG}
```
NEG+: stars, red fire, lava, demons, Charon, faces on the souls, skulls.

### `bg_domain_anubis.png` · 1080×1920 · P1 · Ref: none
```
{STYLE} Environment, no characters. The Hall of the Two Truths of Ma'at in the Duat: a colossal stone hall with two rows of lotus-capital columns in gold and black (#0D0D10 with #E8B923 rims), a mirror-polished dark floor (#1A1A20) reflecting gold, walls deep blue-black #10162E, in the center the huge GOLDEN GREAT SCALE (twice Anubis height) with a large white ostrich feather on its right dish and an empty left dish, high above two rows of 42 small softly glowing squares without faces, lapis blue #3C7DE0 glow in the far distance. Warm gold light from the scale, rim light on column tops, long shadows behind the columns. Symmetrical composition on a central axis, no fog, no ghosts. Bottom 22% calm and dark. {NEG}
```
NEG+: fog, ghosts, hieroglyph sentences, ankh pattern repeats, Eye of Horus logos, mummies, Ammit drawn.

### `bg_field_avenue.png` · 1080×1920 · P1 · Ref: none (+ `_wide`)
```
{STYLE} Environment, no characters. THE ONE BATTLEFIELD: a Ptolemaic Greek-Egyptian graveyard at the edge of the desert in the style of the Serapeum of Saqqara, viewed along a long avenue (dromos) of low stone sphinx statues (#5B5A58, shadow #34332F) on both sides, many with broken heads or fallen, sand-covered paved road (#3B3226 with #7A6A4C highlights), a few fallen Doric and lotus columns, broken altar blocks, a few fallen Greek bust statues, a square tomb shaft opening into blackness on the left-middle with teal ghost-light #2FE0C9 rising from it, a huge fallen sphinx lying on its side on the far right, faint dune horizon, low rolling fog spreading from the tomb, some patches of moss #3E5A44. Moonless night, no stars. Left side lit teal, right side lit warm gold, ivory where they meet. Wide cinematic depth along the central axis. Bottom 22% calm. {NEG}
```
NEG+: moon, stars, trees, modern objects, people, daylight.

### `bg_field_well.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard battlefield as the reference image, close composition on the square tomb shaft: stone-framed square opening with worn edges in the sand at the lower-middle, the inside pure black, a teal #2FE0C9 ghost glow and thin black water smoke starting to rise from it, a red pomegranate #C8202F (with small crown top) lying at the edge, a silver coin #C9D1DC on the sand, fog curling around, broken sphinxes and columns faint in the background. Low-angle feel, bottom 22% calm. {NEG}
```
NEG+: people, snakes, bones, moon.

### `bg_field_sphinxfoot.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image, hiding place: a huge fallen sphinx statue lying on its side at the far right, its giant stone paw in the foreground with a dark hollow gap beneath it just big enough for a small child to hide, sand and fog at its base, in the background across the dune faint teal light on the left and gold light on the right as if a distant battle glows beyond the stone. Over-the-shoulder viewpoint looking out through the gap. Bottom 22% calm. {NEG}
```
NEG+: any person or child, blood, bright daylight.

### `bg_field_altar.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image, a broken square stone altar block cracked in two in the foreground with a worn simple relief of a heart on one scale dish and a feather on the other (simple geometric carving, no hieroglyph writing), moss patches, sand, fog, a fallen Greek bust statue beside it, teal glow from the left and gold glow from the right in the distance. Bottom 22% calm. {NEG}
```
NEG+: hieroglyph text, real heart drawing, Eye of Horus, ankh.

### `bg_field_styx_risen.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image, now overwhelmed by the river Styx: black water #05060B with teal #2FE0C9 rim lines erupting from the tomb shaft and coiling like the body of a gigantic serpent in huge rolling loops from the foreground to the horizon, drowning the avenue, covered by distant fog, no snake head drawn, only coils of water. The right side still has intact Egyptian stone columns and sphinxes standing, the left side is swallowed. Overwhelming scale, a tiny gold spark of light on the right. Bottom 22% calm. {NEG}
```
NEG+: snake head, scales, eyes in the water, blood.

### `bg_field_spires.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image with black shadow spires (#10131F, tips outlined by thin teal light) bursting from the sand and the Styx water at random tilts, from one to three times Anubis's height, cracked ground with dark fissures, broken sphinx heads among them, fog, teal light from the left, gold light faint from the right. Bottom 22% calm. {NEG}
```
NEG+: red rock, lava, skulls, stars.

### `bg_field_asphodel.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image, now covered by a carpet of gray-white asphodel flowers (#9AA6A8) growing over the sand of the avenue, their roots wrapped around the ancient stones, two worlds overlapping: one sphinx head half stone, half teal ghost-fire. Egyptian columns intact on the right, flower field and black water on the left. Fog, quiet unsettling mood. Bottom 22% calm. {NEG}
```
NEG+: bright colorful flowers, daylight, people.

### `bg_field_dawn.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters. The same Ptolemaic graveyard as the reference image after the battle, at dawn: thin light fog, soft warm light #E9C48A on the horizon and dunes, the tomb shaft quiet and dark with a few gray petals on the sand, fallen sphinxes and columns now peaceful, a small flashlight and a tiny white feather lying on the damp sand, a faint trail of golden dust fading. Not too bright, still slightly melancholic. Bottom 22% calm. {NEG}
```
NEG+: people, heavy fog, night, blood.

### `bg_tent_night.png` · 1080×1920 · P1 · Ref: `bg_field_avenue.png`
```
{STYLE} Environment, no characters visible. A small dark blue canvas tent #243556 at the edge of an archaeological dig, a pit with a tarp net beside it, faint sphinx avenue and dunes in thick fog behind, the tent glows warm #FFC94D from a small flashlight inside, a red pomegranate #C8202F rolling out of the open tent door into the fog on the sand. Moonless night, tiny warm light against a huge cold dark. Bottom 22% calm. {NEG}
```
NEG+: moon, campfire flames, people outside, modern vehicles.

### `bg_bedroom_dawn.png` · 1080×1920 · P1 · Ref: none
```
{STYLE} Environment, no characters visible except a small lump under the blanket of a kid asleep: a simple modern child bedroom at dawn, walls #E9C48A warm gold, a window with soft golden sunrise light, a bed with plaid-pattern blanket and pillow, a teddy bear, a nightstand with a flashlight and a red scarf folded on it. Peaceful, calm, safe. Bottom 22% calm. {NEG}
```
NEG+: ghosts, scary details, bright white light.

### `bg_bedroom_fog.png` · 1080×1920 · P1 · Ref: `bg_bedroom_dawn.png`
```
{STYLE} Environment, same bedroom as the reference image but the mood turns: the light fades to cold dim navy #2B3556, thin fog curls along the floor under the bed, fine sand falls and scatters on the floorboards, on the wall behind the bed a shadow of a pointed, upright jackal ear appears. The kid asleep in the bed. Subtle, creeping, not yet showing the figure. Bottom 22% calm. {NEG}
```
NEG+: visible monster, full jackal head, blood, jump scare.

### `bg_bedroom_reveal.png` · 1080×1920 · P1 · Ref: `bg_bedroom_dawn.png`
```
{STYLE} Environment, same bedroom as the reference image, dim dark navy light. A translucent golden scale (alpha about 40%, gold #E8B923) floats beside the bed, its left dish empty and a single white feather #F1E9D6 with a gold shaft falling slowly toward the right dish, and in the dark corner of the room a pair of calm glowing golden jackal eyes #FFD95A with glints, only eyes visible in the shadow. The kid sleeps peacefully in the bed. Eerie but sacred, not threatening. Hold-frame composition: scale in the middle, eyes in upper corner. Bottom 22% calm. {NEG}
```
NEG+: full jackal body, teeth, red eyes, blood, ghost hands.

---

## P1 · ĐẠO CỤ (1:1, 1024×1024, nền trong suốt; nếu Codex không xuất alpha thì nền phẳng `#00FF00`)

### `prop_pomegranate.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A round red pomegranate with a small crown on top, one crack split open revealing red seeds, colors #C8202F, light #E8505E, shade #8F1521. Not an apple. Slight soft glow. {NEG}
```
NEG+: apple, stem leaves, bite.

### `prop_silver_coin.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A thin round silver coin (obol) with a simple stylized embossed head profile, silver #C9D1DC, shade #7D8795, small glint, faint teal light on one edge. {NEG}
```
NEG+: modern coin numbers, text.

### `prop_feather_maat.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A long gently curved white ostrich feather (Feather of Ma'at) #F1E9D6 with white highlight and a gold shaft #E8B923, soft warm glow. {NEG}
```
NEG+: bird, colored feather, quill ink.

### `prop_scale_gold_small.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A handheld golden balance scale, vertical stand, horizontal beam, two dishes hanging from chains, a pointer at the top, gold #E8B923 with highlights #FFD95A. Left dish empty, right dish holding a small white feather. Divine glow. {NEG}
```
NEG+: justice lady statue, blindfold, real heart.

### `prop_scale_gold_great.png` · P1 · Ref: `prop_scale_gold_small.png`
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). The same golden balance scale as the reference image, monumental version, taller, larger dishes and long chains, in the right dish a big white Ma'at feather, the left dish empty (a soft warm light orb may rest in it), gold glow rim, symmetrical. {NEG}
```
NEG+: real heart, hieroglyph text.

### `prop_flashlight.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). An oversized chunky flashlight, gray body #3C3F4A, flared head, a warm yellow beam cone with core #FFE08A and glow #FFC94D. {NEG}
```
NEG+: brand logos, tiny flashlight.

### `prop_bident.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A tall vertical black-iron BIDENT with exactly two curved prongs bending slightly inward, shaft #2B2F36, teal #2FE0C9 glowing rim edges, wrapped in thin smoke. {NEG}
```
NEG+: trident, three prongs, fork with three teeth, red glow.

### `prop_was_staff.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A tall straight gold was-sceptre #E8B923 with a stylized canine head on top and a forked base, small glint on the head, highlight #FFD95A. {NEG}
```
NEG+: spear, sword, text.

### `prop_key_bone.png` · P1 · Ref: none
```
{STYLE} A single prop, centered, transparent background (or flat green #00FF00). A ring holding three old bone-colored keys #C9C2AE with simple ancient shapes, slight teal rim light. {NEG}
```
NEG+: skull, gore, modern keys.

---

## P2 · POSE (9:16, 1080×1920, nền tối phẳng `#0E1426`, không phông; nhân vật chiếm ~65% chiều cao, chừa dải dưới 22%)

Đính kèm turnaround của đúng nhân vật làm Ref cho mọi pose.

### `pose_hades_helm_vanish.png` · P2 · Ref: `ch_hades_turnaround.png`
```
{STYLE} Single character on a flat dark background #0E1426, three-quarter low angle, facing right. Pose: Helm of Darkness, the body is half dissolved into fog at about 60% opacity, only two teal eyes and the outline of the helm are clearly visible, the long left arm raised with spread fingers, and on the sand the shadow of the hand appears without a hand above it. {HADES} {NEG}
```
NEG+: fully visible bright body, red.

### `pose_hades_helm_vanish_eyesonly.png` · P2 · Ref: `pose_hades_helm_vanish.png`
```
{STYLE} A dark flat background #0E1426 with fog, no body at all: only two almond-shaped teal #2FE0C9 eye lights floating in the darkness at the upper middle of the frame and the very faint outline of a helm rim dissolving into mist, small four-point glint on the eyes. Same eyes as Hades in the reference image. {NEG}
```
NEG+: faces, body, red eyes.

### `pose_hades_cerberus.png` · P2 · Ref: `ch_hades_turnaround.png`, `ch_cerberus.png`
```
{STYLE} Single character, three-quarter low angle, facing right on flat dark background #0E1426. Pose: the bident stabbed down into the ground, both arms spread wide, face tilted down looking at an opponent, majestic. His black shadow on the ground at his feet swells into the silhouette of three giant dog heads (flat black, red #C8202F eyes, thin teal mouth slits). {HADES} {CERB} {NEG}
```
NEG+: snakes, teeth, drool, horror gore.

### `pose_hades_styx.png` · P2 · Ref: `ch_hades_turnaround.png`
```
{STYLE} Single character, facing right on flat dark background #0E1426. Pose: both hands pushing forward to the right, the ground at his feet cracked, black water #05060B with a bright rim #2FE0C9 surging up around him, the smoke cloak flying upward with the current. A dark teal beam can start from his palms. {HADES} {NEG}
```
NEG+: red energy, lava, blood.

### `pose_hades_slash.png` · P2 · Ref: `ch_hades_turnaround.png`
```
{STYLE} Single character, facing right on flat dark background #0E1426. Pose: a diagonal sweep of the bident from upper left to lower right, a curved crescent slash of teal #2FE0C9 light with a white core and black edge trailing behind the prongs, cloak whipping. {HADES} {NEG}
```
NEG+: three prongs, red slash.

### `pose_anubis_weigh.png` · P2 · Ref: `ch_anubis_turnaround.png`
```
{STYLE} Single character, three-quarter view facing left on flat dark background #0E1426. Pose: Weighing of the Heart. He stands firm holding the small golden scale in front of his chest, golden eyes looking down at the dishes, a white feather falling onto the right dish, a golden pillar of light running along the axis of the scale, aura strengthened. {ANUBIS} {NEG}
```
NEG+: real heart drawing, scary face.

### `pose_anubis_openroad.png` · P2 · Ref: `ch_anubis_turnaround.png`
```
{STYLE} Single character, facing left on flat dark background #0E1426. Pose: Opener of the Ways. The was-staff planted into the ground, a glowing straight golden crack in the sand running from the staff foot toward the left, small gold orbs lined up along it like a lit path, one foot stepping forward, linen cloak and sash flying. Simple geometric gold glyphs (circles, steps, wavy lines) glowing at his feet, no real hieroglyph writing. {ANUBIS} {NEG}
```
NEG+: hieroglyph sentences, spells, red.

### `pose_anubis_linen.png` · P2 · Ref: `ch_anubis_turnaround.png`
```
{STYLE} Single character, facing left on flat dark background #0E1426. Pose: arm raised, from his arm and shoulder sash flying ribbons of clean flat white linen #F1E9D6 with gold edges swirling to the left (maximum three folds each), symbolic and neat, not wrapping any body. {ANUBIS} {NEG}
```
NEG+: mummy wrapping on a body, dirty bandages, wrapping around a face or neck, corpse.

### `pose_anubis_block.png` · P2 · Ref: `ch_anubis_turnaround.png`
```
{STYLE} Single character, facing left on flat dark background #0E1426. Pose: guarding strike. He lands from above, both feet splitting the ground with cracks, the was-staff held horizontally across his chest, a golden arc-shaped shield of light radiating outward from the staff. Heroic, immovable, dignified. {ANUBIS} {NEG}
```
NEG+: falling down, lying on the ground, defeated pose.

### `pose_kid_sleep.png` · P2 · Ref: `ch_kid_turnaround.png`
```
{STYLE} Single subject, flat dark warm-tent background #243556, interior lit warmly #FFC94D from the flashlight. Pose K1: the kid sleeping on the side with the blanket pulled to the shoulder, messy hair, hugging the oversized flashlight, peaceful face, a red scarf lying beside the pillow. {KID} {NEG}
```
NEG+: eyes open, fear, adults.

### `pose_kid_follow_pomegranate.png` · P2 · Ref: `ch_kid_turnaround.png`, `prop_pomegranate.png`
```
{STYLE} Single subject on dark foggy sand background #0E1426 with fog. Pose K2: the kid tiptoeing forward, bending to look down, a red pomegranate rolling ahead on the ground, the oversized flashlight pointed at the pomegranate lighting it, curious face, scarf trailing. {KID} {NEG}
```
NEG+: monster in frame, running, crying.

### `pose_kid_run_back.png` · P2 · Ref: `ch_kid_turnaround.png`
```
{STYLE} Single subject on dark foggy background #0E1426. Pose K3: seen from BEHIND running away from the camera toward the right, scarf blowing sideways, arms swinging, flashlight bouncing with a small beam, the horizontal pajama stripes and red shoes clearly readable from behind. {KID} {NEG}
```
NEG+: front view, face visible, monster close.

### `pose_kid_hide.png` · P2 · Ref: `ch_kid_turnaround.png`, `bg_field_sphinxfoot.png`
```
{STYLE} Single subject in a dark hollow under a giant stone sphinx paw on foggy sand background. Pose K4: the kid curled up small, hugging the oversized flashlight (light dimmed, turned almost off), only half of the face and two big wide eyes peeking out, scarf tucked in. {KID} {NEG}
```
NEG+: monster face near, hands touching the kid, blood.

### `pose_kid_wakeup.png` · P2 · Ref: `ch_kid_turnaround.png`, `prop_feather_maat.png`
```
{STYLE} Single subject on damp pale sand at dawn, faint #E9C48A light, thin fog. Pose K5: the kid sitting up, a small white feather in the hand, looking down at it, a small silver coin glinting on the sand next to the hand (no coin in the mouth), a tiny silver glint at the lips corner only if subtle, dazed expression. {KID} {NEG}
```
NEG+: blood, wounds, coin in the mouth clearly visible, crying.

### `pose_kid_home_bed.png` · P2 · Ref: `ch_kid_turnaround.png`, `bg_bedroom_dawn.png`
```
{STYLE} Single subject in a child's bed with plaid blanket, pillow and a teddy bear, soft golden dawn window light #E9C48A, the kid sleeping peacefully, a small white feather held loosely in one hand. {KID} {NEG}
```
NEG+: fear, ghosts, dark mood.

---

## P2 · FX (PNG alpha; nếu không có alpha: FX sáng dùng nền đen thuần `#000000` để dựng ở chế độ screen, FX tối dùng nền `#FF00FF`)

Không viền, lõi gần trắng, hình dải ngang cho `beam`. Không dùng hai màu giống nhau cho hai bên.

### `fx_beam_hades.png` · 1920×1080 (ngang) · Ref: none
```
{STYLE} A single horizontal energy beam effect on a transparent background (or pure black). A thick wavy beam starting at the left edge with a charged energy sphere, flowing to the right: core #D5FFF6, glow #2FE0C9 then #0D4F5A, outer edge black #05060B (a light-eating look), swirling water-like smoke and small sparks clinging to it. The Styx beam of Hades. No character. {NEG}
```
NEG+: red, orange, fireball, human body.

### `fx_beam_anubis.png` · 1920×1080 · Ref: `fx_beam_hades.png`
```
{STYLE} A single horizontal energy beam effect on a transparent background (or pure black). A thick wavy beam starting at the right edge with a charged energy sphere, flowing to the left: core #FFF6C8, glow #FFD95A then #3C7DE0, outer edge deep lapis blue, small sparks. The Ma'at golden beam of Anubis, same size and thickness as the reference image but different color. No character. {NEG}
```
NEG+: red, teal, human body.

### `fx_beamclash_draw.png` · 1920×1080 · Ref: `fx_beam_hades.png`, `fx_beam_anubis.png`
```
{STYLE} Beam clash effect on a transparent background (or pure black). A teal-black beam from the left and a golden beam from the right meeting exactly in the center of the frame, a large ivory-white #F4FFF8 explosion sphere at the meeting point, round shockwave rings, sparks flying, balanced stalemate. Colors the same as in the reference beams. No characters. {NEG}
```
NEG+: red, off-center impact.

### `fx_beamclash_hades_wins.png` · 1920×1080 · Ref: `fx_beamclash_draw.png`
```
{STYLE} Same beam clash as the reference image but the meeting point and ivory explosion are pushed to the right of center (about 70% of the width), the teal-black beam thick and dominant, the golden beam thin and compressed. Transparent background (or pure black). No characters. {NEG}
```
NEG+: red, centered impact.

### `fx_beamclash_anubis_wins.png` · 1920×1080 · Ref: `fx_beamclash_draw.png`
```
{STYLE} Same beam clash as the reference image but the meeting point and ivory explosion are pushed to the left of center (about 30% of the width), the golden beam thick and dominant, the teal-black beam thin and compressed, a faint gold pillar glow at the clash. Transparent background (or pure black). No characters. {NEG}
```
NEG+: red, centered impact.

### `fx_orbs_hades.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): a cluster of small round teal #2FE0C9 soul orbs of different sizes with soft glow and curved smoke tails, floating. {NEG}
```
NEG+: faces, skulls, red.

### `fx_orbs_anubis.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): a row of round gold #FFD95A orbs with soft glow and slightly curved tails, lined up along a gentle curve like a path of lights. {NEG}
```
NEG+: teal, red.

### `fx_orbs_cerberus_eyes.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): three pairs of small bright red #C8202F eyes with lighter cores #FF8A7A floating in an arrangement like three heads, wisps of dark smoke around them, nothing else visible. {NEG}
```
NEG+: bodies, teeth, faces, extra eyes.

### `fx_slash_bident.png` · 1920×1080 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): one large curved crescent slash arc going diagonally from upper left to lower right, teal #2FE0C9 with a white core and a thin black edge, with a faint tapering trail and sparks. {NEG}
```
NEG+: red, blades, weapon drawn.

### `fx_slash_linen.png` · 1920×1080 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): flat white linen ribbons #F1E9D6 with gold edges swirling in a spiral from right to left, at most three folds per ribbon, clean and symbolic, not dirty. {NEG}
```
NEG+: bandaged body, dirty cloth, mummy, face wrap.

### `fx_pillar_hades.png` · 1080×1920 · Ref: none
```
{STYLE} Effect on a transparent background (or flat magenta #FF00FF if no alpha): a vertical column of darkness spanning from the bottom to the top of the frame, width about 15% of the frame, black #05060B with a thin teal #2FE0C9 rim, its top piercing through fog, smoke rising. Leave the centered area clean (no face). {NEG}
```
NEG+: fire, red.

### `fx_pillar_anubis.png` · 1080×1920 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): a vertical pillar of golden light spanning from the bottom to the top of the frame, width about 15% of the frame, core #FFF6C8, glow #FFD95A with soft vertical streaks, edges fading. {NEG}
```
NEG+: teal, red, sun face.

### `fx_glint_hades.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): a pair of almond-shaped teal #2FE0C9 eye lights with a small faint four-point star flare on each, a horizontal light streak between them, nothing else. {NEG}
```
NEG+: face, red, pupils.

### `fx_glint_anubis.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): a pair of almond-shaped golden eyes #FFD95A with a diagonal bright streak #FFF6C8 and a four-point star flare on each, nothing else. {NEG}
```
NEG+: red eyes, teal, face.

### `fx_impact_bw.png` · 1080×1920 · Ref: `pose_*` hoặc key frame hook (nếu có)
```
{STYLE} OVERRIDE the palette: pure two-level black and white only, no gray, no colors. Impact frame: a black background, a golden-pillar vs bident collision turned into a pure white explosion at the center, two characters as black silhouettes on the left and right edges, radial white speed lines toward the center, high contrast. No text. {NEG}
```
NEG+: colors, gray gradients.

### `fx_impact_inv.png` · 1080×1920 · Ref: `fx_impact_bw.png`
```
{STYLE} OVERRIDE the palette: pure two-level black and white only. The inverted version of the reference image: white background, black explosion shape and black speed lines, characters as white-edged empty silhouettes. No text. {NEG}
```
NEG+: colors, gray gradients.

### `fx_shockwave.png` · 1024×1024 · Ref: none
```
{STYLE} Effect on a transparent background (or pure black): concentric round shockwave rings expanding from the center, ivory-white #F4FFF8 with a thin teal edge on the left half and a thin gold edge on the right half, a few small debris pieces and sparks. {NEG}
```
NEG+: red, fire, text.

### `fx_fog_layers.png` · 1080×1920 · Ref: none
```
{STYLE} Effect on a transparent background: three separate horizontal bands of soft flat-shaded fog layered from far to near stacked in one image, far band #2B3556 lightest, middle band #46517A at 35% alpha, near band darker and thicker, rolling edges, no objects. {NEG}
```
NEG+: ground objects, moon, light sources.

---

## 3. QUY TRÌNH GỢI Ý CHO NGƯỜI DÙNG

1. **Chuẩn bị**: lưu mục 0, 0.1, 1.1–1.4 thành 6 đoạn văn bản để thay thẻ. Làm trong thư mục `episodes/hades-vs-anubis/img/`, đặt tên đúng như mục.
2. **P0 (làm trước, 8 ảnh)**: `ch_hades_turnaround`, `ch_anubis_turnaround`, `ch_kid_turnaround`, `ch_cerberus` (không cần ref) → sau đó `ch_*_expressions`, `ch_hades_wounded`, rồi `ch_lineup_scale` (đính 4 ảnh turnaround làm ref). **Dừng và chốt turnaround** (Boss duyệt) trước khi làm P1/P2: sai thiết kế ở đây sẽ lan hết.
3. **P1 (bối cảnh + đạo cụ)**: làm `bg_field_avenue` trước, các `bg_field_*` còn lại đính avenue làm ref để cùng một địa điểm; phòng bé: `bg_bedroom_dawn` rồi fog/reveal. Đạo cụ làm riêng lẻ, `prop_scale_gold_small` trước `prop_scale_gold_great`.
4. **P2 (pose + FX)**: mỗi pose đính **turnaround của nhân vật đó** (và prop liên quan) làm ref. FX: làm `fx_beam_hades` rồi `fx_beam_anubis` cùng độ dày để các bản clash đồng bộ; `fx_impact_*` làm sau cùng.
5. **Giữ nhất quán**: luôn đính ảnh turnaround; dán CHARACTER LOCK nguyên văn, không rút gọn; nếu Codex lệch, thêm câu "Match the attached reference image exactly" lên đầu prompt; tạo 3–4 phương án rồi chọn, không sửa từng chi tiết trên ảnh xấu (làm lại).
6. **Nền trong suốt**: nếu Codex không xuất alpha, dùng phương án nền đen (FX sáng) hoặc magenta/xanh lục (FX tối, đạo cụ) nêu trong từng mục, rồi tách nền ở bước dựng.
7. **Checklist ngắn mỗi ảnh** (từ mục 11 của bible): phẳng, không viền · Hades TRÁI nhìn phải, Anubis PHẢI nhìn trái · hex đúng, đỏ chỉ ở bé/lựu/mắt Cerberus · có rim + aura · mặt không nằm trong dải dưới 22% · không chữ · không máu, bé không bị chạm, Anubis không hài/không thua nhục · Hades có bident **hai mũi** + mũ + mặt nứt · Anubis có đầu chó rừng đen tai nhọn + usekh + shendyt + was · bé có tóc rối, mắt to, pyjama sọc, khăn đỏ, giày đỏ, đèn pin to · Hades ≈ Anubis ≈ 3× người, bé ≈ 1/5.
8. **Sau khi xong**: kiểm đủ 8 + 15 + 14 (+ wide) + 9 + 18 file theo danh mục; báo Boss các ảnh còn lệch thiết kế để làm lại trước khi vẽ `kf_NN`.
