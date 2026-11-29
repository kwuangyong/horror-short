# 07 · Kinh thánh "Battle Spin": Monster vs Guardian

Luật **bắt buộc** cho mọi tập chính thức (bản đầy đủ 2026-11-26). Brief từng tập chỉ ghi phần riêng: cặp đấu, tổ hợp biến thể ([docs/08](08-he-thong-bien-the.md)), sức mạnh có nguồn. Nhân vật lấy từ [docs/09](09-kho-nhan-vat.md). Tập mẫu chuẩn: **`episodes/apep-vs-thor/`**.

Mục lục: 1 Engine · 2 Nhịp tập theo giây · 3 Mở đầu & intro · 4 Cốt truyện guardian vs monster · 5 THE KID · 6 Thoại nhân vật · 7 Kết lửng · 8 Tạo hình · 9 Animation · 10 Hoạt họa sức mạnh · 11 Camera & continuity · 12 Âm thanh & tempo · 13 Phụ đề & chữ · 14 Kiểm tra tự động · 15 Phạm vi nhân vật · 16 Tập tham chiếu

---

## 1. Engine hoạt ảnh động thật (cấm ảnh tĩnh)
- 100% tập dựng bằng **engine khớp xương SVG** `tools/anim/`: `rigs.js` (nhân vật) · `stage.js` (cảnh, camera, shot, split-roll) · `sakuga.js` (đòn năng lượng, lãnh địa, địa hình trồi lên, thân khổng lồ, hào quang, letterbox) · `episode_kit.js` (dựng sẵn phần mở đầu chuẩn) · `render.js` (Playwright → mp4, `--check` luật 180°) · `validate.js` (kiểm tra luật) · `episodes/<slug>/anim/make_timeline.js` (timeline cắt theo mốc từ trong `words.json`).
- **CẤM**: ảnh tĩnh + Ken Burns, thanh HP, thẻ ROUND 1/2/3, khung game đối kháng, chữ K.O./WINNER kiểu game.
- Nhân vật chưa có rig → producer thêm rig vào `rigs.js` trước (turnaround + 3 pose khoe sức mạnh, Boss duyệt).

## 2. Nhịp tập theo giây (~2:15 = 130–140 s, 80–95 cảnh)
| Đoạn | Thời điểm (mẫu 135 s) | Nội dung | Cảnh |
|---|---|---|---|
| **Triple Hook** | 0 – 5 | Context → Lean → Snapback (mục 3), khung có thật trong trận + "WHO SURVIVES?" + tua ngược glitch | 3–4 |
| **Roulette + intro Monster** | 3 – ~11 | Quay → khóa MONSTER → zoom xuyên thẻ → lãnh địa, tự giới thiệu ~6 s | 4–5 |
| **Intro Guardian** | ~11 – ~19 | Quay → khóa GUARDIAN → lãnh địa, tự giới thiệu ~6 s | 4–5 |
| **VS** | ~19 – 20 | VS + "WHO WINS? COMMENT" → nổ tung vào truyện | 1 |
| **Bối cảnh (ô J)** | 20 – ~40 | Ai cần được cứu, vì sao ở đây (lạc rừng, làng bị đe dọa, nghi lễ bị phá…); monster xuất hiện **từ từ**, gieo sợ, tấn công | 10–12 |
| **Guardian chắn + người cần cứu chạy nấp** | ~40 – ~46 | Guardian giáng xuống chắn đòn đầu → cảnh riêng nạn nhân chạy ra khỏi khung → cảnh rộng định vị | 3–4 |
| **Hiệp 1: thăm dò** | ~46 – ~70 | Mỗi bên 2 skill (đủ 4 giai đoạn camera, mục 10.1) | 14–16 |
| **Hiệp 2: leo thang** | ~70 – ~98 | Địa hình monster trồi lên, giới hạn guardian lộ ra, guardian bị dồn; biến cố ô B; mỗi bên +2 skill | 16–18 |
| **Hiệp 3: cao trào** | ~98 – ~115 | Ultimate vs Ultimate (`beam-clash`), mẹo lore đánh điểm yếu đã cài; speed ramp + slow-mo + crash-zoom | 8–10 |
| **Hậu trận + thoại cuối** | ~115 – ~123 | Nạn nhân trở về, guardian ↔ nạn nhân 2–3 câu | 4–5 |
| **Kết lửng kéo dài (C)** | ~123 – hết (10–12 s) | 5 nhịp (mục 7) | 5–6 |

"Hiệp" chỉ là nhịp kể chuyện: **không** hiện thẻ ROUND trên màn.

## 3. Mở đầu & 2 màn tự giới thiệu (dựng bằng `episode_kit.opening()`)
| # | Đoạn | Luật |
|---|---|---|
| 1 | **Triple Hook 0–5 s** | 3 lớp nối liền, có lời dẫn ngắn (≤ 18 từ tổng) + chữ lớn trên màn: **(1) Context ~0–1.5 s**: ai, ở đâu, cái gì đang bị đe dọa, bằng khung có thật trong trận (cu → low), vd. *"A kid wandered into the desert of the dead."* **(2) Lean ~1.5–3 s**: kéo người xem nghiêng vào, mở khoảng trống tò mò, vd. *"The thing that lives there swallows the sun."* (cận mắt monster, `ecu`). **(3) Snapback ~3–5 s**: bẻ ngược kỳ vọng bằng cú đảo bất ngờ / trái chiều, vd. *"But tonight, a god came to hunt it."* + `beam-clash` + impact frame, chữ **"WHO SURVIVES?"** slam, rồi **tua ngược glitch** + flash. Snapback phải là sự thật trong truyện, không lừa người xem. |
| 2 | **Split-Roll** | Hai cột `MONSTER` (TRÁI, máu nhỏ giọt) \| `GUARDIAN` (PHẢI, hào quang vàng) quay nhanh (`spin`). Khóa trái: văng máu + rung. Khóa phải: lóe sáng + rung. |
| 3 | **Intro Monster ~5–6.5 s** | `dive` xuyên thẻ trái → **lãnh địa riêng** (`domain-<key>`, motif + màu theo lore) → `pillar` chớp ≤ 0.75 s lúc cắt vào (đặt lệch, không che mặt) → **2–4 góc máy động `low` → `cu` → `ecu` (+ `wide`)** → bảng danh hiệu (TÊN + dòng nguồn gốc) → monster tự giới thiệu (mục 6.1). Monster khổng lồ: lãnh địa phải cho thấy quy mô. |
| 4 | **Intro Guardian ~5–6.5 s** | `emerge` ra khỏi thẻ trái (trái giữ `locked`) → cột phải quay, khóa → `dive` xuyên thẻ phải → lãnh địa guardian, cùng cấu trúc, hào quang sáng, mắt `glint`. |
| 5 | **VS** | `emerge` về Split-Roll đã khóa cả hai → **VS** slam + **"WHO WINS? COMMENT"** (CTA duy nhất của mở đầu) → `shatter` vào truyện. Phụ đề intro phải kết thúc trước mỗi `emerge` (`captions_dyn.py --cut`). |

## 4. Cốt truyện: guardian vs monster
**Tiền đề**: theo **ô J (docs/08), bối cảnh xoay vòng mỗi tập**: ai đó (bé lạc rừng, dân làng, lữ khách, người canh đền…) rơi vào nơi monster ngự trị; monster nhắm vào họ; guardian xuất hiện bảo vệ; hai bên đánh nhau bằng **sức mạnh có nguồn**; kết lửng. Đoạn bối cảnh ~20 s phải trả lời được: *ai, ở đâu, vì sao monster thức dậy, vì sao guardian đến*.

**Luật xung đột**
- Chọn cặp có **xung đột lore tự nhiên** (kẻ giết rắn vs rắn; chó canh mộ vs xác sống; ánh sáng vs ma đêm). Lý do ghép phải viết được trong 1 câu ở brief.
- **Guardian không bất bại**: luôn có **giới hạn có nguồn** (nọc rắn, cần găng sắt, chỉ mạnh ở ngưỡng cửa, ngủ khi nghe nhạc…). Monster lật kèo bằng chính giới hạn đó.
- **Monster không ngu**: nó thắng ít nhất 1 nhịp bằng sức mạnh thật, đe dọa bé thật.
- **Thắng bằng lore, không bằng may**: đòn quyết định phải dựa trên **điểm yếu đã cài từ trước bằng lời hoặc hình** (bia khắc, câu dẫn, prop xuất hiện sớm). Chi tiết sáng tạo dẫn chuyện ghi *"(story)"*.
- **3 hiệp trận** (theo ô A docs/08), mỗi hiệp có 1 cú đảo; **mỗi bên ≥ 5 skill có nguồn** (1 Ultimate):
  1. **Thử sức**: mỗi bên khoe sức mạnh đầu tiên (chuỗi 2–4 cảnh mỗi bên).
  2. **Lật kèo / áp đảo**: bên yếu thế bị dồn (giới hạn guardian lộ ra, hoặc monster bị thương); địa hình monster trồi lên; biến cố số phận của bé (B) xảy ra ở đây.
  3. **Đòn quyết định**: mẹo lore + đòn lớn nhất tập (`beam-clash` hoặc chuỗi `pillar`→`beam`), slow-mo + crash-zoom.
- **Tôn trọng nguồn**: không chế giễu thần/tín ngưỡng; guardian thua (A3) phải thua có danh dự.

## 5. THE KID
| Luật | Chi tiết |
|---|---|
| Vai trò | Chỉ là **bối cảnh và lý do để đánh**: không thẻ, không HP, không lời dẫn xoay quanh bé. Gọi "a kid / the kid / they". |
| Ngoại hình cố định | Tóc rối sẫm (không trùm mũ), mắt to, pyjama sọc rộng, khăn quàng đỏ, giày đỏ, đèn pin to quá khổ, giới tính trung tính. |
| Giải phóng sân đấu | Ngay sau khi guardian **chắn đòn đầu tiên**: **1 cảnh riêng bé quay lưng chạy vút ra khỏi khung** (`kit.kidFlee`), nấp sau vật cản ở xa. Sau đó **ẩn hoàn toàn** khỏi khung chiến trường (actor `vis`) suốt 1v1. |
| Cắt về chỗ nấp | Chỉ khi có **đòn lạc / biến cố số phận** (ô B) và **lúc kết trận** (`insert`/`wide`, mỗi lần ≤ 3 s). |
| An toàn tuyệt đối | Không bao giờ có máu trên người bé. Bé gặp nạn (B2/B3) chỉ bằng ẩn ý: đèn pin lăn rồi tắt phụt, tay buông, cát sụt, chớp trắng. |

## 6. Thoại nhân vật
Ngôn ngữ: tiếng Anh. Cú pháp trong `script-anim.md`: `> (apep's voice, layered hiss) …` / `> (thor's voice, deep boom) …` / `> (kid's voice) …` (đúng regex `tools/narration.py`).

**6.1 Màn tự giới thiệu (ngôi thứ nhất, 12–18 từ)**: công thức **"Tôi là ai → nguồn gốc / chiến tích có nguồn → đe dọa hoặc thề bảo vệ"**.
- Monster: *"I am Apep, serpent of chaos. Each night I devour the sun. Tonight, I devour you."*
- Guardian: *"I am Thor, son of Odin. I hooked the World Serpent. Crawl back, worm."*
- Câu cuối của intro monster **nhắm vào người xem/bé**; câu cuối của guardian **thách thức monster**.

**6.2 Trong trận (tùy chọn, tối đa 1 câu mỗi bên, ≤ 6 từ)**: câu khiêu khích hoặc hô tên chiêu đúng lore ("Mjölnir!", "Bow, worm."). Đặt ở cú đảo nhịp 2 hoặc ngay trước đòn quyết định. Lời dẫn vẫn là chính.

**6.3 Thoại cuối (sau trận)**: guardian 1–2 câu với bé, giọng mệt/khàn hoặc trang nghiêm, chứa **một lời dặn liên quan lore** (gài cho cú lửng): *"Go home, little one. Never sleep under a dark sun."* Bé đáp **1 câu rất ngắn** (≤ 3 từ, thì thầm): *"…Okay."* Không thoại cuối nếu ô B là mất tích (B4).

**6.4 Câu thì thầm kết lửng**: monster (hoặc giọng bí ẩn) **≤ 5 từ**, khô, sát tai, ngay sau khi nhạc tắt: *"I always come back."*

**6.5 Giọng**: mỗi nhân vật một giọng **đa tầng** khác nhau rõ (mục 12). Lời dẫn: ngôi thứ ba, giọng bình luận viên trận tử thần, kể liền mạch (but, so, until, then, as…), câu 6–14 từ, mỗi câu ≤ 1 từ khóa `*...*`.

## 7. Kết lửng (kéo dài 10–12 s, 5 nhịp)
- Theo ô **C** (docs/08). Luật vàng: dựa trên **điều kiện lore có thật**, đã được **cài từ trước** (lời dẫn, intro, prop, thoại cuối của guardian).
- **Lộ diện bằng hình**: monster hoặc hậu quả phải hiện rõ trên màn, không chỉ là âm thanh.
- **5 nhịp**: (1) bình yên giả (cảnh rộng, ánh sáng trở lại, nạn nhân bước ra) ~2.5 s → (2) **nhạc tắt phụt** + dấu hiệu nhỏ (vết nứt còn sáng, tiếng cào…) ~2 s → (3) dolly-in **rất chậm** vào chỗ tối, chỉ còn nhịp tim ~2.5 s → (4) lộ diện **từng phần** (mắt mở → vảy/bóng → toàn hình) + câu thì thầm ≤ 5 từ ~2.5 s → (5) **cắt đen giữ ~1 s** im lặng, rồi CTA nhấp nháy.
- CTA đi theo C: "Is it really dead?" · "Did they survive?" · "Who should fight it next?" · "Would you let it in?"
- Không dùng C trùng 3 tập liền (registry).

## 8. Tạo hình
**Phong cách chung**: flat-vector, không viền, khối hình rõ, nền tối có ánh trăng/ánh lửa, máu ở mức hoạt hình.

| | Guardian | Monster |
|---|---|---|
| Cảm giác | Năng lượng, thần thánh, vững chãi | Kinh dị, bệnh hoạn, bất ổn |
| Shape | Khối vững, đường cong mạnh, đối xứng | Tam giác, gai nhọn, **bất đối xứng** (tay dài, xúc tu, đốt xương, miệng xé tới mang tai) |
| Ánh sáng | `rim` sáng rõ + `aura` 2–3 lớp màu theo nguồn (Hy Lạp vàng–trắng, Bắc Âu xanh băng–trắng, Ai Cập vàng kim–lam, Slav lửa cam, Celtic bạc–xanh trăng, Nhật trắng–đỏ son) | `aura` màu bệnh hoạn (xanh độc, tím, đỏ máu) + `rim` đủ để không chìm vào nền tối |
| Mắt | Lóe vệt sáng (`glint`), luôn đọc được ở cảnh cận | Phát sáng dị dạng (đồng tử dọc, xoáy thôi miên) hoặc đen kịt |
| Chi tiết | Ký hiệu / rune / phù chú phát sáng khi dùng sức mạnh | Gân sáng, vết nứt, nhầy, vết chém cổ |
| Nguồn | Theo văn bản gốc (Thor râu đỏ theo Edda), **không lấy thiết kế phim/game** (Marvel, God of War, Universal…) | Như vậy |

**Quy mô**: monster có lore khổng lồ (rắn thế giới, rồng, titan, Kraken, Cthulhu…) phải **áp đảo khung hình**: guardian cao ~1/4–1/5 monster khi nó vươn lên; **thân monster thành địa hình chiến trường** (`serpent-coils`: vòng thân/xúc tu trồi lên khỏi đất và lặn xuống từ tiền cảnh tới chân trời, có sương xa); nhiều góc thấp nhìn lên đầu monster và cảnh rộng cực xa. Monster cỡ người giữ cỡ người. **Mặt guardian không bị che** trong cảnh siết/cắn (`coilLift`, `headRot`).

**Ngoại lệ an toàn**: monster hình trẻ con → kinh dị bằng mắt, da, tư thế; không máu.

## 9. Animation (nguyên tắc chuyển động)
- **Mọi nhân vật luôn chuyển động**: idle có thở/đung đưa; không pose đứng im quá 1 cảnh.
- **Anticipation → action → follow-through**: mỗi đòn có lấy đà (0.2–0.4 s), ra đòn nhanh (0.1–0.2 s), dư âm (tóc/râu/áo choàng/đuôi đung đưa 0.3–0.6 s).
- **Impact frame**: lúc trúng đòn = `flash` 0.1–0.15 s + `shake` + `impact`/`sparks` + nhân vật bị đẩy lùi (recoil/stagger), có thể `freeze` 2–4 khung.
- **Bộ action tối thiểu của rig**: guardian `idle, land-hero, walk/run, attack (throw/swing), power-up, block, hurt/stagger, kneel, talk`; monster `idle, rise/appear, strike, special (gaze/coil/breath), roar, hurt/recoil, sink/defeat, talk`; bé `sleep, wake, walk, run, cower, peek, look-up, talk`.
- `talk` mở miệng theo biên độ giọng (`voice`), không để miệng đứng yên khi đang nói.
- Đổi pose mượt bằng `blend` (0.15–0.25 s); đòn mạnh dùng ease `out`/`outBack`; rơi/ngã dùng `in`.
- Pose override (`pose:{}` theo actor/cue) để tăng `eyeGlow`, thêm `venom`, đổi tư thế mà không cần action mới.

## 10. Hoạt họa sức mạnh (chuỗi 2–4 cảnh)
Mỗi sức mạnh có nguồn = 1 chuỗi **chuẩn bị → kích hoạt → tác động → hậu quả** (dùng `kit.chain`). Công thức theo loại:
| Loại sức mạnh | Chuẩn bị | Kích hoạt | Tác động | Hậu quả |
|---|---|---|---|---|
| **Tia / hơi thở / sét** | `cu` nạp năng lượng (charge orb, glint mắt) | `versus` `beam` bắn | `cu` mục tiêu trúng, `impact` + shake | `wide` khói/đất cháy, nạn nhân lùi |
| **Vũ khí ném (búa, giáo)** | `cu` vung tay lấy đà | `versus` + whip theo hướng bay, `slash` vệt cong | `cu` trúng, flash | `cu` vũ khí bay về tay (bắt + glint) |
| **Đạn cầu / bầy** | `low` monster gầm, cầu hình thành | `versus` `orbs` bay vòng cung, whip theo hướng | `cu` nổ liên hoàn | `wide` nạn nhân bị hất văng |
| **Lưỡi chém** | `cu` tư thế chém | `slash` xuyên màn, whip | `cu` vết cắt / tia lửa | `wide` địa hình nứt |
| **Thức tỉnh / buff** | `cu` chạm vật phẩm (đai, bùa) | `pillar` + `aura` tăng (`aura:[1,1.6]`) | `wide` sóng xung kích, cát/đá văng | `ecu` mắt lóe |
| **Ánh mắt / lời nguyền** | `ecu` mắt (xoáy, glint) | `cu` nạn nhân đông cứng | `wide` bị khống chế (siết/nhấc bổng) | `cu` cố chống cự |
| **Bắt giữ / siết** | `wide` thân/xúc tu lao tới | `coil-squeeze` | `cu` nạn nhân bị siết (mặt vẫn thấy) | thoát bằng flare năng lượng |
| **Địa hình / triệu hồi** | `low` dutch, đất rung | `rise` (`spire`/`monolith`/`serpent-coils`) | `wide` chiến trường biến dạng | `cu` đối thủ mất thăng bằng |
| **Đụng chưởng (đỉnh trận)** | cả hai nạp | `beam-clash` giằng co (`win`) | slow-mo + crash-zoom | nổ lớn, bên thua văng |
Quy tắc: whip-pan **bám hướng bay**; mỗi chuỗi ≥ 1 cảnh cận và ≥ 1 cảnh rộng; letterbox + embers bật trong hành động; `pillar` trong truyện ≤ 0.8 s trừ cảnh thức tỉnh lớn.

### 10.1 Ngữ pháp camera "Thần thánh & Áp đảo"
**4 góc luân phiên** (mỗi hiệp phải dùng đủ 4):
| Góc | Dùng khi | Engine |
|---|---|---|
| **Worm's-eye** (hất từ dưới lên cực đại) | Thần chuẩn bị Ultimate, lơ lửng trên trời; monster khổng lồ vươn lên | `low` + độ nghiêng cực đại |
| **OTS từ phía người nhỏ bé** | Đòn khổng lồ ập về phía nạn nhân/guardian; đặt người xem vào chỗ nạn nhân | `ots` (vai/lưng tiền cảnh mờ), **producer bổ sung** |
| **Wide / establishing** | Phô sức phá môi trường: nứt đất, sóng xung kích, mây rẽ đôi | `wide` + FX `crack`/`shockwave`/`cloud-part` |
| **ECU** | Mắt phát sáng, bàn tay gồng lực, vũ khí nứt vì quá tải; nhịp nghỉ trước bùng nổ | `ecu` + `sparks` + `aura` |

**Mỗi skill = 4 giai đoạn chuyển động** (ghép với công thức bảng trên):
| Giai đoạn | Camera | Engine |
|---|---|---|
| 1. Tụ lực | dolly-in chậm / orbit quanh nhân vật | `push` chậm, `orbit` |
| 2. Lao tới | tracking tốc độ cao + motion blur | `follow` + `blur` |
| 3. Va chạm | rung mạnh, whip-pan, zoom-out đột ngột | `shake`, `tr:whip`, `pull` |
| 4. Đỉnh | slow-mo / bullet time / đóng băng | `slow`, `freeze` |

### 10.2 Chuyển cảnh
- **Impact frame**: 1–2 khung đen-trắng tương phản cực cao hoặc đảo màu đúng lúc va chạm + **bass drop**. Bắt buộc ở mọi va chạm lớn và đòn kết (`fx:'impact-frame'`, producer bổ sung).
- **Speed ramp**: lao tới 1.5x → ngay trước khi chạm hạ 0.3x ~1 s → trả lại 1x khi nổ (`ramp:[1.5,0.3,1]`). Bắt buộc ở Ultimate.
- **Match cut**: ≥ 2 lần mỗi tập, writer thiết kế trong SHOT LIST (vd. con ngươi rực lửa → quả cầu lửa cùng hình).
- **Whip-pan theo hướng đòn**: vung trái→phải thì lia cùng hướng, cắt sang cảnh đỡ đòn từ hướng tương ứng.

## 11. Camera & continuity
- **Một chiến trường duy nhất** cho truyện (scene `domain-<field>`); địa hình monster **trồi lên ngay trên đó** (track `rise`), không đổi phông giữa trận. Lãnh địa riêng chỉ ở 2 intro; cảnh khác chỉ cho mở truyện / kết lửng (cùng địa điểm, khác giờ: vd. `dusk`).
- **Không khung nào đứng máy**: mọi shot có `push` + `pan`. Nối trái ↔ phải bằng whip (`tr:{type:'whip',dir}`) theo hướng đạn; `follow`, `dutch` khi không gian biến dạng, `slow` + `crash` ở đòn kết.
- **Trục 180°**: Monster luôn TRÁI, Guardian luôn PHẢI (`sides`); `render.js --check` phải in `180-RULE OK`.
- Sau 2–3 cảnh cận phải có 1 cảnh rộng định vị. Bé không bị che trong cảnh rộng (trước khi chạy đi).

## 12. Âm thanh & tempo (tempo vừa, dễ hiểu)
- Lời dẫn: edge-tts `en-US-ChristopherNeural` (`--proxy "$HTTPS_PROXY"`, host `speech.platform.bing.com`), pitch −10Hz, **rate +10–15% (mặc định +12%)**, nghỉ giữa câu **0.30–0.35 s**, rồi `tools/voice_fx.sh deep`. **Phương án offline / không có mạng**: Kokoro-82M blend `60% am_onyx + 40% bm_george` qua `tools/tts_kokoro.py --fx deep` (khi đó lấy mốc từng từ bằng `tools/transcribe_words.py`).
- Giọng nhân vật đa tầng, chậm hơn lời dẫn ~20%: **monster** = giọng chính hạ pitch + lớp thì thầm lệch ~40 ms + lớp rít/gầm méo + lớp bóng trầm; **guardian** = trầm vang + reverb sảnh + lớp sấm/gầm hợp lore (+ biến thể khàn khi bị thương); **bé** = giọng trẻ con thì thầm.
- Nhạc tổng hợp bằng code: drone + **trống chiến trận ~125 BPM**, ratchet khi Split-Roll quay, hit khi khóa thẻ / VS / va chạm, **SFX nạp + phóng plasma** khớp `beam`/`beam-clash`, whoosh cho ném/chém, rumble cho động đất; đỉnh trận = sub drop + trống tắt 1 ô nhịp; nhịp trống nền giữ căng ở đoạn cuối; **tắt phụt** trước câu thì thầm. Mix **−14 LUFS** (loudnorm 2 lượt + limiter), true peak ≤ −1 dBTP.
- **130–140 s (~2:15)**, **80–95 cảnh** (~1.4–1.7 s/cảnh), lời dẫn + thoại **~300–350 từ**.

## 13. Phụ đề & chữ trên màn
- `tools/make_captions.py --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22`; không cụm nào vượt câu; từ khóa `*...*` tô đỏ.
- `tools/anim/captions_dyn.py captions.ass timeline.json out.ass --cut <emerge times>`: dời phụ đề xuống dải thấp ở `cu`/`ecu`/`reaction`/`low`; cắt phụ đề intro trước mỗi `emerge`.
- Chữ trên màn chỉ gồm: "WHO SURVIVES?", bảng danh hiệu 2 intro, "VS", "WHO WINS? COMMENT", CTA cuối. Không ROUND, không HP, không chữ giải thích.

## 14. Kiểm tra tự động (bắt buộc trước khi dựng toàn tập)
```bash
node tools/anim/render.js --timeline episodes/<slug>/anim/timeline.json --check
```
```bash
node tools/anim/validate.js episodes/<slug>/anim/timeline.json --script episodes/<slug>/script-anim.md
```
`--check` phải in `180-RULE OK`; `validate.js` phải **0 FAIL** (WARN thì Boss quyết ở Cổng 3). Validator kiểm: không HUD/ROUND, thời lượng, số cảnh, push/pan, hook + glitch, 3 instance split-roll (dive L, dive R, 2 emerge), VS + CTA, độ dài + góc máy + pillar của 2 intro, `sides`, số scene của truyện, đủ 5 loại fx, letterbox, embers, slow-mo + crash, whip, bé bị ẩn suốt 1v1, số từ, từ khóa, giọng nhân vật, cờ "(story)".

## 15. Phạm vi nhân vật
Theo [docs/09](09-kho-nhan-vat.md): nhân vật nổi tiếng trong thần thoại / truyền thuyết / truyền thuyết đô thị **phương Tây**, **Ai Cập cổ**, **Lưỡng Hà** + **Nhật Bản**. Không Việt Nam và châu Á khác; không nhân vật có bản quyền; không tín ngưỡng bản địa đang sống; không thiết kế từ phim/game.

## 16. Tập tham chiếu
- **`episodes/apep-vs-thor/` (tập #003 v2) = TẬP MẪU CHUẨN**: brief, research + bảng sức mạnh, kịch bản, âm thanh, timeline (`anim/make_timeline.js`), `build-anim.sh`, QC, review 3 cổng; preview 94 s. Khi tái dùng timeline: hàm `M()` quy đổi giây v1→v2; mốc lấy từ `sections.json`/`words.json` đã là giây hiện tại thì dùng `RAW = true`.
- `tools/anim/episode_kit.js`: dựng phần mở đầu chuẩn cho tập mới (khuyến nghị thay vì chép tay).
- `tools/anim/demo/sakuga_demo.js`: cấu trúc tối giản 26 s.
- `episodes/black-eyed-children-vs-cerberus/`, `episodes/vrykolakas-vs-church-grim/`: legacy, chỉ tham khảo lịch sử.
