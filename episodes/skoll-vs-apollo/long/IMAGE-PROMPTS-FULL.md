# IMAGE-PROMPTS-FULL · Sköll vs Apollo LONG (B8-dark) · bản chi tiết cho Codex

Chia 3 đợt. Mỗi đợt xong thì push và DỪNG chờ Boss duyệt.
Công thức prompt = **[STYLE] + [WORLD] + [ID nhân vật] + nội dung tấm**. Ảnh nhiều tư thế vẽ trên nền phẳng #808080, các tư thế không chồng lên nhau, chừa khoảng trống để cắt. Sau đó cắt thành PNG RGBA, đặt tên đúng như cel_id trong `shot-ledger-long.csv`.

---

## KHỐI DÙNG CHUNG

**[STYLE]**
Expressive 2D cartoon animation cel, hand-drawn storybook look: thick dark-brown contour lines (#2B1A12), grouped flat cel shading with one light and one shadow tone and subtle painterly brush texture, directional light, simplified thin limbs, compact rounded hands with narrow wrists, readable cartoon faces with clear emotion. Mythic horror palette: warm violet-indigo shadows (darkest #14101A, never pure black), blood-red eclipse rim light #B3362B, golden accents #E8B84A. No gore, no blood, no photorealism, no 3D render, no soft glow or bloom, no text, no watermark.

**[WORLD]**: bối cảnh câu chuyện, dán vào tấm nền và tấm có nhiều nhân vật
Ancient ruined temple of Apollo at Delphi on the slopes of Mount Parnassus, Greece: white marble columns cracked and half fallen, a stone altar, a wide courtyard of worn marble slabs with grass in the cracks, cliffs and distant mountains, olive trees. The story happens in one evening: a blood-red sunset slowly turns into a total solar eclipse caused by a giant Norse shadow wolf biting the sun, then returns to golden dawn.

**[ID SKÖLL]** (dùng A1 đã duyệt làm tham chiếu)
Colossal Norse shadow wolf Sköll, 2.5x taller than a man, massive simplified bold shapes, deep violet-indigo body (#2A2433 to #14101A) covering most of the figure, fur as 3–4 clean cel tufts edged with thin brown-red #6B4A44 and blood-red rim light #B3362B, glowing red eyes #E24A33 with vertical slit pupils, long jaw with clean cream triangular teeth, outlines 1.5x thicker than other characters. Only the eyes and teeth are bright. Menacing, silent predator, not gory, no drool, no blood.

**[ID APOLLO]** (dùng A2 làm tham chiếu)
Apollo, Greek god of light, music and prophecy: young man, wavy golden-brown hair #D9923B, laurel wreath #6E8F4E, cream chiton with gold trim, red-orange cloak #C9583A pinned with a gold round brooch, silver bow #C8CCD6, small golden lyre on his belt, thin limbs and rounded hands of the drawing family, calm determined face.

**[ID KID]** (dùng A3 đã duyệt làm tham chiếu)
A small child about 8 years old (~4.5 heads tall), curly brown hair, orange tunic #D98C5F with a dark red sash, holding a cylindrical yellow flashlight #F2C14E, big expressive eyes, frightened but brave.

**Luật chung**: Sköll luôn quay mặt sang PHẢI (đứng bên trái khung), Apollo quay sang TRÁI (đứng bên phải khung), trừ các tư thế nhìn từ sau lưng. Không vẽ máu hay vết thương hở. Bé không bao giờ đứng gần sói.

---

## ĐỢT 1: Sửa cast + toàn bộ Sköll + Apollo toàn thân (9 lần gọi)

**A1 (sinh lại)** `[STYLE][ID SKÖLL]` Turnaround sheet on flat #808080: front, 3/4 side facing right, back; full body on four legs, same scale.
**A3 (sinh lại)** `[STYLE][ID KID]` Turnaround sheet: front, 3/4, back, holding a cylindrical flashlight, same scale.
**A4 (sinh lại)** `[STYLE][ID SKÖLL][ID APOLLO][ID KID]` Line-up for scale on #808080: wolf left facing right, Apollo middle, child right; wolf 2.5x Apollo, child reaches Apollo's chest.

**B5 · Sköll săn mồi** (S1 Sky-Chase Blitz)
1. Crouched low 3/4, growling, shoulders raised, about to spring.
2. Full sprint side view facing right, legs stretched, body almost flat, fur streaming back.
3. Sprinting toward the camera 3/4, huge forepaws reaching forward, jaws slightly open.
4. Pouncing mid-air, forelegs and claws spread wide, jaws open, body arched.
5. Landing heavy with front paws slamming the ground, head low.
6. Low stalking, belly near the ground, head forward, eyes fixed ahead.

**B6 · Sköll triệu sức mạnh** (S2 Spires, S3 Howl, S4 Devour)
1. Rearing up and slamming both front paws down to split the ground.
2. Head thrown back howling at the sky, chest out, mouth open to the sky.
3. Jaws open as wide as possible, inhaling, head tilted up, body leaning forward.
4. Swollen to enormous size, outline bulging, eclipse-dark silhouette with only red eyes visible.
5. Mouth closing on something bright, cheeks full, eyes half closed with satisfaction.
6. Breathing out a beam: neck stretched forward, jaws wide, front legs braced.

**B7 · Sköll trúng đòn** (A4 Lyre, A5 Plague Arrow)
1. Recoiling stunned: ears flat back, head turned away, eyes squeezed, paws skidding.
2. Shaking his head hard as if to shake off a sound, fur flaring.
3. Hit at the open jaws by a green-yellow arrow: head snapped back, green-yellow smoke puffs (no blood).
4. Staggering sideways, one front leg buckling.
5. Collapsing to his knees, head low, smoke rising from his fur.
6. Breaking apart into violet smoke from the tail forward, the front half still solid.

**B8 · Cận đầu Sköll** (ECU, hook và các mầm sợ)
1. Extreme close-up of one red eye with a slit pupil, fur edges around it.
2. Eyes narrowed, glaring, half in shadow.
3. Jaw closed in a snarl, teeth just showing.
4. Jaw half open, teeth visible, a faint breath.
5. Jaw fully open seen from the front, a dark throat and a ring of cream teeth.
6. Close-up of fangs at the edge of frame, lit red from below.

**B8b · Sköll đặc biệt** (kết lửng và bóng)
1. Eyes dim and tinted green, poisoned, half closed.
2. Red eyes staring upward at a rising sun, calm, patient.
3. Giant black wolf-jaw silhouette with red eyes, shaped to sit behind a sun disc (C8 cliffhanger).
4. Giant wolf shadow cast across marble paving, seen from above.
5. Sköll seen from behind on a cliff ridge, looking down at the temple.
6. Only two red eyes glowing inside darkness between columns.

**C9 · Apollo xuất trận** (A1 Descent, chắn đòn đầu)
1. Descending from the sky, arms spread, cloak billowing up, looking down.
2. Landing crouch, one knee and one hand on the marble, cloak settling.
3. Standing tall, bow held low, looking left at the enemy.
4. Raising his left arm to block, a round golden light-shield shape in front of the forearm.
5. Being pushed back, sandals sliding on stone, teeth gritted.
6. Leaping sideways between spikes, cloak torn at the edge.

**C10 · Apollo chiến đấu** (A2 Bow, A4 Lyre, A5 Plague Arrow)
1. Drawing the silver bow fully, arrow aimed left, focused.
2. Arrow just released, string vibrating, arm follow-through.
3. Playing the golden lyre standing, fingers on strings, eyes closed.
4. Kneeling on one knee, exhausted, head down, bow on the ground.
5. Nocking a green-yellow plague arrow, arm trembling, determined.
6. Final shot pose: bow fully drawn, wide stance, cloak flying, aiming left.

---

## ĐỢT 2: Cận cảnh Apollo, bé, đạo cụ, hiệu ứng đánh nhau (9 lần gọi)

**C11 · Mặt Apollo** (8 đầu): confident · focused aiming · startled · in pain · angry · looking down kindly · faint tired smile · prophecy eyes (pupils glowing gold, flat cel, no blur).
**C12 · Tay Apollo** (cận tay và cẳng tay): pulling the bowstring to the cheek · plucking lyre strings · holding a green-yellow plague arrow · pointing forward.
**C13 · Góc lưng và OTS Apollo**: over-the-shoulder from behind Apollo looking left toward a dark shape · back view aiming the bow · back view holding the lyre · small dark silhouette of Apollo against an eclipse sky.

**D14 · Bé (toàn thân)**: walking lost through ruins, flashlight on · frozen startled, looking up · running side view (right) · running away small in the distance · hiding behind a fallen column, peeking · sitting hugging knees, flashlight off.
**D15 · Bé (cận và kết)**: stepping out into sunlight · face curious · face scared (mild) · face relieved · small nod saying "okay".

**F27 · Đạo cụ**: silver bow · golden lyre · green-yellow plague arrow with smoke wisps · cylindrical flashlight · laurel wreath · bright sun disc with flat cel rays · eclipse disc (dark with a thin gold corona ring).

**G28 · Hiệu ứng tia và va chạm** (vẽ cel phẳng có viền nâu, các mảng màu sắc nét, KHÔNG glow mềm; vẽ trên nền #808080)
1. Golden light beam segment, horizontal: bright cream core #FFF0C2, gold shell #E8B84A, brown outline, triangular spike shapes along the edges.
2. Red-black eclipse beam segment, horizontal: dark violet core, blood-red shell #B3362B, jagged edges.
3. Beam-clash burst: a big flat many-pointed star where gold and red meet, split half gold, half red.
4. Impact star burst, flat cel, cream and gold.
5. Shockwave ring seen at an angle, flat cel ring with brown outline.
6. Debris: marble chunks and dust puffs in cel shapes.

**G29 · Hiệu ứng chiêu Sköll**
1. Black iron spikes in 3 sizes bursting out of cracked marble (S2 Ironwood Spires).
2. Dark eclipse orbs: violet-black spheres with red rim, 3 sizes, falling trails (S3).
3. Stream of light being sucked into a point (to place at the wolf's mouth), gold ribbons spiraling inward (S4).
4. Blood-red sky streak and howl sound-ring shapes radiating (S3 howl).
5. Violet smoke puffs and wisps, 4 shapes (Sköll fading).
6. Red claw-slash arcs, 3 shapes (S1 lunge).

**G30 · Hiệu ứng chiêu Apollo**
1. Golden pillar of light from sky to ground, flat cel, with streak edges (A1 Descent).
2. Round golden aegis light-shield with laurel pattern (block).
3. Golden arrow with a short flat-cel trail, 3 angles (A2 volley).
4. Golden musical sound-wave rings from the lyre, concentric flat cel arcs with small note shapes (A4).
5. Green-yellow plague arrow trail and smoke cloud, 3 shapes, colors #9DB04A / #6E8F4E (A5).
6. Golden sunrise rays breaking through clouds, flat cel (victory).

---

## ĐỢT 3: Bối cảnh (11 lần gọi, 2752×1536, không có nhân vật)

Lớp xa (FAR) vẽ kín khung. Lớp giữa (MID) và lớp gần (NEAR) vẽ trên nền #808080 để tách alpha. Ba lớp phải khớp cùng một góc nhìn ngang, chân trời ở 1/3 dưới.

**E16 FAR hoàng hôn**: `[STYLE][WORLD]` sky and distant Parnassus mountains only, blood-red sunset gradient in flat cel bands #E8825A → #8E4A6E, a large orange sun low on the left, long purple clouds.
**E17 FAR nhật thực sâu**: same view, sky #5A2E4A → #2B1B3A, the sun half covered by a dark bite-shaped disc, orange corona #F2A23A, first stars.
**E18 FAR nhật thực toàn phần**: same view, sky #1B1228, black disc with a thin pale-gold corona ring #FFE2A0, red glow on the horizon #B3362B, stars.
**E19 FAR bình minh**: same view, warm golden dawn, soft clouds, peaceful, sun rising in the center.
**E20 MID Delphi**: ruined temple of Apollo: 6 standing marble columns, broken pediment, stone altar, steps, warm stone #C9A57E, violet shadows #5A3A55, lit from the left.
**E21 NEAR Delphi**: foreground fallen column drums, cracked marble slabs, olive branch, a gap behind one fallen column where a child could hide.
**E22 Chỗ nấp**: close view behind a fallen marble column, dim light, flashlight glow spot on stone, dust in the air.
**E23 Rừng Sắt Járnviðr** (intro Sköll): wide: black jagged iron trees like spears, blood-red eclipse sky, black mist rolling on the ground, red eyes faint in the far mist.
**E24 Olympus** (intro Apollo): wide: white marble colonnade above the clouds, golden sunlight halo, laurel carvings, golden haze in flat cel bands.
**E25 Thảm tiên tri**: a woven Norse tapestry look in the same cel style: the sun goddess Sól in her horse-drawn chariot fleeing across the sky, a shadow wolf chasing behind; framed by a woven border.
**E26 Mặt đất vỡ**: cracked marble ground with iron spikes erupting, broken slabs tilted, dust (place behind characters during S2).

---

## Kiểm sau mỗi đợt (Codex tự kiểm trước khi push)
- Cùng một họ nét: viền nâu dày, cel shading theo nhóm, không ảnh nào trông như ảnh thật hay 3D.
- Sköll tối, chỉ mắt và răng sáng. Apollo khớp A2. Bé cầm đèn pin hình trụ.
- Hướng mặt đúng: Sköll sang phải, Apollo sang trái.
- Không máu, không chữ, không watermark.
- Ghi số ảnh và ảnh hỏng vào `long/codex/LOG.md`.
