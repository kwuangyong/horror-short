# 07 · Kinh thánh "Battle Spin": Monster vs Guardian

Luật **bắt buộc** cho mọi tập chính thức (bản hợp nhất 2026-12-05: gồm luật Đạo diễn v2). Brief từng tập chỉ ghi phần riêng: cặp đấu, tổ hợp biến thể ([docs/08](08-he-thong-bien-the.md)), sức mạnh có nguồn. Nhân vật lấy từ [docs/09](09-kho-nhan-vat.md). Tập mẫu chuẩn: **`episodes/apep-vs-thor/`**.

Mục lục: 1 Engine · 2 Nhịp tập theo giây · 3 Mở đầu & intro · 4 Cốt truyện (4.1 Act 1 có đầu có đuôi · 4.2 xung đột) · 5 THE KID · 6 Thoại nhân vật · 7 Kết lửng · 8 Tạo hình · 9 Animation (chuyển động + giãn cách) · 10 Hoạt họa sức mạnh (Power Signature) · 11 Camera & continuity · 12 Âm thanh & tempo · 13 Phụ đề & chữ · 14 Kiểm tra tự động · 15 Phạm vi nhân vật · 16 Tập tham chiếu · 17 Phá bức tường thứ tư & cảm xúc

---

## 1. Engine hoạt ảnh động thật (cấm ảnh tĩnh)
- 100% tập dựng bằng **engine khớp xương SVG** `tools/anim/`: `rigs.js` (nhân vật) · `stage.js` (cảnh, camera, shot, split-roll) · `sakuga.js` (đòn năng lượng, lãnh địa, địa hình trồi lên, thân khổng lồ, hào quang, letterbox) · `episode_kit.js` (dựng sẵn phần mở đầu chuẩn) · `render.js` (Playwright → mp4, `--check` luật 180°) · `validate.js` (kiểm tra luật) · `episodes/<slug>/anim/make_timeline.js` (timeline cắt theo mốc từ trong `words.json`).
- **CẤM**: ảnh tĩnh + Ken Burns, thanh HP, thẻ ROUND 1/2/3, khung game đối kháng, chữ K.O./WINNER kiểu game.
- Nhân vật chưa có rig → producer thêm rig vào `rigs.js` trước (turnaround + 3 pose khoe sức mạnh, Boss duyệt).

## 2. Nhịp tập theo giây (120–150 s / > 2 phút, 74–85 cảnh)
| Đoạn | Thời điểm (mẫu ~135 s) | Nội dung | Cảnh |
|---|---|---|---|
| **Hook** | 0 – 3 | Khoảnh khắc cao trào có thật giữa trận + "WHO SURVIVES?" + tua ngược glitch. Không lời dẫn | 3 |
| **Split-Roll + intro Monster + intro Guardian + VS** | 3 – 21 | Quay roulette → khóa MONSTER → zoom xuyên thẻ → lãnh địa, tự giới thiệu ~5–6.5 s; quay ra → khóa GUARDIAN → cùng cấu trúc; VS + "WHO WINS? COMMENT" → nổ tung vào truyện | 10–11 |
| **Act 1: mở truyện (mục 4.1)** | 21 – ~46 | 5 nhịp: đời thường → điềm báo → monster entrance → nạn nhân gặp nguy (POV bé nhìn monster) → guardian entrance; có FW1 | **14–18** |
| **Guardian chắn + giải phóng sân** | ~46 – ~53 | Guardian chắn đòn đầu → **cảnh riêng bé/người dân chạy ra khỏi khung** → cảnh rộng định vị đối đầu | 4–5 |
| **Trận 1v1 mở rộng (A)** | ~53 – ~108 | 3–4 nhịp theo ô A (mục 4.2); mỗi bên phô **≥ 4–5 sức mạnh nguyên tác** mỗi lần là chuỗi 2–4 cảnh (mục 10), ≥ 9 loại góc (mục 11), Match Cut / Whip Pan / Impact Frame / Speed Ramp; địa hình monster trồi lên; ≥ 2 nhịp thở + 1 cú "đau" (mục 17); 1–2 lần cắt về chỗ nấp khi có biến cố (B) | 30–36 |
| **Đòn kết** | ~108 – ~117 | Mẹo lore + đòn quyết định (Speed Ramp 1.5x → 0.3x slow-mo + Impact Frame đen trắng đảo màu + Bass drop + crash-zoom + crane up) | 4–5 |
| **Hậu trận + thoại cuối + FW2** | ~117 – ~124 | Bé/người dân trở về (theo B), guardian ↔ bé 2–3 câu gài lore, guardian khuyên người xem | 4–6 |
| **Kết lửng kéo dài (C) + FW4** | ~124 – ~137 | Bình yên giả → nhạc tắt phụt → dấu hiệu kéo dài → hình lộ diện **giữ thêm vài giây** → câu thì thầm → CTA | 4–5 |

## 3. Mở đầu & 2 màn tự giới thiệu (dựng bằng `episode_kit.opening()`)
| # | Đoạn | Luật |
|---|---|---|
| 1 | **Hook 0–3 s** | *In medias res*: lấy khung có thật trong trận (`beam-clash` đụng độ, đòn siết chí mạng, lưỡi chém xuyên màn…), 2–3 cảnh động (cu → ecu → low), letterbox + tàn lửa. Chữ **"WHO SURVIVES?"** slam ~1 s trước khi hết hook, rồi **tua ngược glitch** + flash. |
| 2 | **Split-Roll** | Hai cột `MONSTER` (TRÁI, máu nhỏ giọt) \| `GUARDIAN` (PHẢI, hào quang vàng) quay nhanh (`spin`). Khóa trái: văng máu + rung. Khóa phải: lóe sáng + rung. |
| 3 | **Intro Monster ~5–6.5 s** | `dive` xuyên thẻ trái → **lãnh địa riêng** (`domain-<key>`, motif + màu theo lore) → `pillar` chớp ≤ 0.75 s lúc cắt vào (đặt lệch, không che mặt) → **2–4 góc máy động `low` → `cu` → `ecu` (+ `wide`)** → bảng danh hiệu (TÊN + dòng nguồn gốc) → monster tự giới thiệu (mục 6.1). Monster khổng lồ: lãnh địa phải cho thấy quy mô. |
| 4 | **Intro Guardian ~5–6.5 s** | `emerge` ra khỏi thẻ trái (trái giữ `locked`) → cột phải quay, khóa → `dive` xuyên thẻ phải → lãnh địa guardian, cùng cấu trúc, hào quang sáng, mắt `glint`. |
| 5 | **VS** | `emerge` về Split-Roll đã khóa cả hai → **VS** slam + **"WHO WINS? COMMENT"** (CTA duy nhất của mở đầu) → `shatter` vào truyện. Phụ đề intro phải kết thúc trước mỗi `emerge` (`captions_dyn.py --cut`). |

## 4. Cốt truyện: guardian vs monster

### 4.1 Act 1: mở truyện có đầu có đuôi (14–18 cảnh, ~22–27 s)
Sau VS, người xem phải **hiểu chuyện gì đang xảy ra, với ai, vì sao** trước khi có một cú đấm nào. 5 nhịp bắt buộc, mỗi nhịp 2–4 cảnh:

| Nhịp | Nội dung | Gợi ý cảnh (đa dạng, không lặp giữa các tập) |
|---|---|---|
| 1. **Thế giới bình thường** | Địa điểm + người dân/bé đang làm gì, 1 prop sẽ "gài" cho lore | `establish` cực rộng, `high` nhìn từ trên xuống, `insert` prop (đèn, mộ, cánh cửa, giếng), `pov` bé đi bộ |
| 2. **Điềm báo** | Dấu hiệu lore có thật: đất rung, chim bay tán loạn, sương dày, đèn tắt, tượng nứt | `insert`, `low` mặt đất rung, `reaction` mặt bé |
| 3. **Monster xuất hiện** (cửa vào riêng, mỗi tập 1 kiểu) | xem bảng 4.1a | `low` ngước nhìn, `ecu` mắt mở, `wide` quy mô |
| 4. **Nạn nhân gặp nguy** | Monster nhắm vào bé/người dân; bé thấy nó | `pov` / `ots` **góc nhìn của bé nhìn thẳng vào monster**, `cu` hoảng sợ |
| 5. **Guardian giáng lâm** (cửa vào riêng) | xem bảng 4.1b; chắn đòn đầu → bé chạy khỏi khung | `high`→`low` hạ xuống, `ots` từ sau lưng guardian, `versus` rộng chốt đối đầu |

**4.1a Monster entrance (chọn 1, ghi `00-brief.md`)**: trồi từ mộ / lòng đất · đi ngang qua mặt khung hình · bước ra khỏi sương / gương / cửa / giếng · phá tường / mái nhà · bò xuống từ trần / cây · nổi lên từ mặt nước / cát · đuổi theo người dân chạy qua ống kính · lột xác từ vật vô hại (tượng, búp bê, xe cũ).

**4.1b Guardian entrance (chọn 1, khác tập liền trước)**: bay từ trời xuống (xuyên mây, sét/ánh sáng mở đường) · nhảy từ nóc nhà xuống chắn đòn · phi nước đại / lao xe từ xa vào · xuyên cổng / vòng sáng triệu hồi · đứng sẵn trên đỉnh tháp rồi lao · chui từ bóng người dân / vật bảo hộ · sấm đánh xuống thành hình.

Luật: mọi tập có **cảnh bé/người dân thấy monster** (POV) và **cảnh guardian đến kịp lúc**. Lời dẫn Act 1 phải trả lời được "ai, ở đâu, vì sao nguy hiểm" bằng ≥ 3 câu liền ý. Cấm cắt thẳng từ VS sang cảnh đánh nhau.

### 4.2 Xung đột
**Tiền đề**: Act 1 (4.1) thiết lập bối cảnh câu chuyện rõ ràng vì sao xảy ra cuộc chiến (cứu một đứa bé, bảo vệ người dân, nạn nhân lạc vào khu rừng / ngôi đền cấm…); monster xuất hiện và nhắm vào nạn nhân; guardian xuất hiện bảo vệ; hai bên đánh nhau phô diễn **nhiều sức mạnh theo nguyên tác (≥ 4–5 skill mỗi bên)**; kết lửng kéo dài.

**Luật xung đột**
- Chọn cặp có **xung đột lore tự nhiên** (kẻ giết rắn vs rắn; chó canh mộ vs xác sống; ánh sáng vs ma đêm). Lý do ghép phải viết được trong 1 câu ở brief.
- **Guardian không bất bại**: luôn có **giới hạn có nguồn** (nọc rắn, cần găng sắt, chỉ mạnh ở ngưỡng cửa, ngủ khi nghe nhạc…). Monster lật kèo bằng chính giới hạn đó.
- **Monster không ngu**: nó thắng ít nhất 1 nhịp bằng sức mạnh thật, đe dọa bé/người dân thật.
- **Thắng bằng lore, không bằng may**: đòn quyết định phải dựa trên **điểm yếu đã cài từ trước bằng lời hoặc hình** (bia khắc, câu dẫn, prop xuất hiện sớm). Chi tiết sáng tạo dẫn chuyện ghi *"(story)"*.
- **3–4 nhịp trận** (theo ô A docs/08), mỗi nhịp có 1 cú đảo và phô diễn đa dạng skill nguyên tác:
  1. **Thử sức & thăm dò**: mỗi bên khoe 1–2 sức mạnh đầu tiên (chuỗi 2–4 cảnh mỗi bên).
  2. **Leo thang chiêu thức**: hai bên tung thêm skill tầm xa / triệu hồi / biến đổi địa hình; địa hình monster trồi lên.
  3. **Lật kèo / áp đảo**: bên yếu thế bị dồn (giới hạn guardian lộ ra, hoặc monster bị thương); biến cố số phận của bé/người dân (B) xảy ra ở đây.
  4. **Đòn quyết định**: mẹo lore + đòn lớn nhất tập (`beam-clash` hoặc chuỗi `pillar`→`beam`), Speed Ramp + Impact Frame + slow-mo + crash-zoom.
- **Tôn trọng nguồn**: không chế giễu thần/tín ngưỡng; guardian thua (A3) phải thua có danh dự.

## 5. THE KID
| Luật | Chi tiết |
|---|---|
| Vai trò | Chỉ là **bối cảnh và lý do để đánh**: không thẻ, không HP, không lời dẫn xoay quanh bé. Gọi "a kid / the kid / they". |
| Ngoại hình (v3, đổi theo tập) | **Không dùng một kiểu cố định.** Mỗi tập thiết kế bé theo bối cảnh văn hóa/địa điểm (Nhật: yukata/happi, dép rơm, đèn lồng giấy; Bắc Âu: áo len, mũ len…) với tóc, mặt, dáng, màu áo riêng, giới tính trung tính, mắt to đọc rõ cảm xúc; giữ nhất quán trong tập. Không dùng lại nguyên kiểu tập trước. |
| **Dân làng / đám đông** | Mỗi tập có **≥ 4 kiểu người dân khác nhau** (độ tuổi, dáng, trang phục, tóc, đạo cụ: người già chống gậy, phụ nữ xách xô, đàn ông cầm đuốc, trẻ con khác bé chính…), không dùng chung một khuôn mặt; cảnh đông người rải lệch tuổi và chiều cao. |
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

## 7. Kết lửng kéo dài (~10–15 s)
- Theo ô **C** (docs/08). Luật vàng: dựa trên **điều kiện lore có thật**, đã được **cài từ trước** (lời dẫn, intro, prop, thoại cuối của guardian).
- **Lộ diện bằng hình**: monster hoặc hậu quả phải hiện rõ trên màn (mắt mở dưới cát, bóng sai hình, tay trồi lên, vết nứt rạn vỡ, cửa sổ, gương…), không chỉ là âm thanh.
- **Cấu trúc 3 nhịp (kéo dài thêm vài giây để tăng độ tò mò & đáng sợ)**:
  1. **Bình yên giả** (~3–4 s): cảnh rộng tĩnh lặng, ánh sáng trở lại / hôm sau.
  2. **Nhạc tắt phụt + dấu hiệu kéo dài** (~3–4 s): khoảng lặng rợn người + dấu hiệu nhỏ lan dần (cát thở, vết nứt tự lành, tiếng gõ cửa, bóng dài ra…).
  3. **Hình lộ diện + giữ khung kinh dị + thì thầm + CTA** (~4–7 s): zoom chậm vào chi tiết lộ diện, **giữ khung hình thêm vài giây** (slow creep / silence dread hold) để người xem kịp cảm nhận nỗi sợ và tò mò → **câu thì thầm ≤ 5 từ** → CTA nhấp nháy.
- CTA đi theo C: "Is it really dead?" · "Did the kid survive?" · "Who should fight it next?" · "Would you let it in?"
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

**Độ đáng sợ & aura (v3, tối thiểu)**: cả hai nhân vật phải **dữ, nặng và có chi tiết**, không phẳng như hình dán. Monster: thân **dày có vảy/da kết cấu** (không phải cổ mảnh như dây), đầu có sừng/râu/gai/răng không đều, mắt phát sáng, nhầy/khói, thân xoắn lớn trồi từ nước/đất có bọt sóng, **aura độc 2–3 lớp + khói chuyển động**. Guardian: giáp/áo chiến có chi tiết (lớp giáp, dây, dải lụa, huy hiệu), cánh/áo choàng nhiều lớp với vệt sáng ở đầu lông, vũ khí có ánh kim, **aura 2–3 lớp + hạt sáng + gió**. Tham chiếu tinh thần (không sao chép): tranh sơn dầu/thủy mặc tối, ánh rim mạnh, tương phản cao.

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

### 9.1 Giãn cách (staging, chống "dính chùm")
Khung 1080 px, thân rig ~150–250 px:
- Đứng đối đầu: tâm hai nhân vật **cách nhau ≥ 420 px** (monster x ≈ 230–380, guardian x ≈ 700–850). Monster khổng lồ: thân là địa hình, **đầu/ngực** mới là điểm đối đầu, guardian đứng xa ≥ 1 chiều ngang rig.
- **Chạm nhau chỉ tại khoảnh khắc va chạm** (≤ 0.4 s): lao vào (`dash` x-tween 0.25–0.4 s) → trúng → **bật ra xa ≥ 300 px** (knockback có `arc`, `recoil` có quãng đường) → hồi thế. Ngoại lệ: bắt giữ bằng tay/xúc tu dài (`chain`/`coil-grab`) khi thân hai bên vẫn cách ≥ 420 px.
- Cảnh đa nhân vật (bé, người dân, ngựa, bầy): rải đều chiều sâu (`y` 940–1080) và `z`, không xếp thành cụm.

### 9.2 Chống "khựng"
- Mọi action di chuyển có **`x`/`y` tween thật**, không dịch chuyển tức thời giữa hai cảnh liền cùng góc.
- Anticipation → action → follow-through đủ 3 pha; không pose đứng im quá 0.5 s; áo choàng/tóc/đuôi chạy overlap trễ pha 0.1–0.2 s.
- Mỗi đòn có **đường đi (arc / easing in-out)**, không tuyến tính; mỗi cú trúng có recoil có quãng đường + shake + dust.
- Mỗi nhân vật ≥ 6 action khác nhau trong 1v1; không lặp cùng action liền 2 lần.

## 10. Hoạt họa sức mạnh (chuỗi 2–4 cảnh) & Power Signature
Mỗi sức mạnh có 1 **Power Signature** do `scout` ghi trong `01-research-powers.md` và `writer` tuân thủ: tên + nguồn (link) · **hình thái** (vật thể / tia / sóng / triệu hồi / biến đổi / cận chiến / vật lý) · **bảng màu riêng** (≤ 2 màu chủ đạo, khác mọi chiêu khác trong tập) · **chuyển động đặc trưng** · **âm thanh** · mẫu hoạt họa.
- **Tối đa 2 `beam`/`beam-clash` mỗi tập**; còn lại là vật thể/cận chiến/triệu hồi/biến đổi/địa hình/ánh mắt. Cả tập ≥ **5 loại fx khác nhau** trong story (`weapon-throw`, `melee-combo`, `swarm`, `gust`, `shockwave`, `summon`, `transform`, `chain`, `slash`, `orbs`, `pillar`, `rise`…).
- **Hai chiêu liền kề không cùng màu chủ đạo hay cùng loại fx.** Monster và guardian có bảng màu khác hẳn nhau; mỗi bên ≥ 3 màu theo chiêu.
- **Đúng nguyên tác**: chiêu phải là thứ lore có thật; cấm bịa "tia năng lượng" chung; sáng tạo thì ghi "(story)" và dựa vật lore. Thiếu fx cho một chiêu → `producer` thêm fx vào `sakuga.js`, không dùng tạm `beam`.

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
Quy tắc: mỗi chuỗi **mở bằng một góc không phải `versus`**; whip-pan **bám hướng bay**; mỗi chuỗi ≥ 1 cảnh cận và ≥ 1 cảnh rộng; letterbox + embers bật trong hành động; `pillar` trong truyện ≤ 0.8 s trừ cảnh thức tỉnh lớn.

## 11. Camera, Chuyển động, Chuyển cảnh & Continuity

### 11.1 Ngôn ngữ máy quay như anime (cấm "chỉ nhìn ngang kiểu game")
**Tỉ lệ**: trong 1v1, cảnh `versus` (side-on) **≤ 25 %** số cảnh, **không quá 2 cảnh `versus` liền**; mỗi chuỗi sức mạnh mở bằng góc không phải `versus`. Cả tập dùng **≥ 9 loại góc khác nhau**; hai cảnh `wide` không liền nhau quá 2 lần. Mỗi 3–4 cảnh đổi **trục** (từ phải sang trên cao, từ sau vai sang cận mặt).

| Nhóm | Góc máy (shot type engine) | Dùng để |
|---|---|---|
| **Bối cảnh** | `establish` / `wide` cực rộng (epic wide: nứt đất, sóng xung kích), `high` toàn cảnh từ trên cao, `orbit` (quay 360°), `insert` prop | định vị, quy mô, điềm báo |
| **Góc nhìn nhân vật (POV)** | `pov` bé nhìn **thẳng vào monster**; `povMonster` nhìn xuống con mồi (vignette đỏ); POV guardian lao tới (`follow` FPV) | cảm xúc, hồi hộp |
| **Ngôi thứ ba linh hoạt** | `ots` hai chiều (qua vai guardian vào monster và ngược lại), `follow` bám chuyển động, `low` ground-level / extreme low-angle (Vị Thần khổng lồ, không thể chạm tới), `high` top-down | giằng co, áp đảo |
| **Cận mặt/chi tiết** | `cu`, `ecu` (mắt phát sáng, tay gồng, vũ khí nứt vỡ, bàn chân dậm đất), `reaction` mặt bé / người dân | xúc cảm, tụ lực |
| **Hành động** | whip-pan, `dutch`, `hand` rung tay, crash-zoom, `slow` bullet-time, `orbit` quanh va chạm, `crane` nâng máy sau đòn kết | lực + nhịp |
| **Fourth wall** | `fw` hoặc `ecu`/`cu` + `fw:true` (mục 17) | tương tác khán giả |

**Cận mặt có chiều sâu (bắt buộc, không để cận mặt trơ trọi trên nền trống)**: ≥ **25 %** số cảnh story là `cu` / `ecu` / `reaction`, và ít nhất **một nửa số đó là cận mặt có lớp** (`layer`): mặt/nửa mặt nhân vật ở tiền cảnh lớn, lệch một bên, nhìn về phía đối thủ; **đối thủ khổng lồ (nhiều đầu, thân xoắn) lấp đầy hậu cảnh, mờ nhẹ (rack focus)**; có biến thể nhìn qua **lưng/vai** người hùng thấy cả cụm đầu monster hoặc thân cuộn trồi từ nước. Mặt người hùng biểu cảm (sợ, quyết tâm, đau), mắt monster sáng. Mỗi chuỗi chiêu có ≥ 1 cận mặt có lớp.

Luật 180° áp cho `versus`/`wide`; `ots`/`pov`/`high`/`low` tự do nhưng monster vẫn ở phía TRÁI khung khi cả hai cùng hiện.

### 11.2 4 Chuyển động Camera để "phô trương" Skill (không để camera đứng yên)
| Giai đoạn chiêu thức | Chuyển động Camera | Từ khóa / Hiệu ứng mang lại |
|---|---|---|
| **1. Tụ lực (Charge up)** | Zoom chậm vào / Xoay vòng quanh | `slow dolly in, orbiting camera, 360-degree tracking shot` — gom toàn bộ chú ý vào luồng năng lượng đang cuộn xoáy. |
| **2. Lao vào tấn công (Dash)** | Bám đuổi tốc độ cao | `fast FPV tracking shot, high-speed camera chase, motion blur` — cảm giác xé gió lao đi tốc độ ánh sáng. |
| **3. Khoảnh khắc va chạm (Impact)** | Rung lắc mạnh / Giật lùi | `violent camera shake, whip pan, sudden zoom out` — đánh lừa thị giác cú đánh nặng hàng ngàn tấn. |
| **4. Khoảnh khắc đỉnh cao (Climax)** | Làm chậm (Slow-mo) / Đóng băng | `super slow motion, bullet time, frozen in mid-air` — chiêm ngưỡng chi tiết tia lửa, mảnh vỡ và uy lực skill. |

### 11.3 4 Kỹ thuật Chuyển cảnh (Transitions) tăng độ mượt & lực (ghép clip/cảnh ngắn 1.5–4 s)
- **Match Cut (Chuyển cảnh đồng dạng)**: nối 2 cảnh có hình khối/chuyển động tương đồng (vd. cận con ngươi rực lửa → quả cầu lửa khổng lồ lao xuống từ bầu trời).
- **Whip Pan (Lia máy cực nhanh)**: lia camera cực nhanh theo hướng lưỡi kiếm / tia năng lượng (tạo vệt mờ `tr:{type:'whip',dir}`) → cắt sang cảnh đối thủ đỡ/trúng từ hướng tương ứng.
- **Impact Frame (Khung hình va chạm chớp nhoáng)**: ngay tại 1–2 khung hình lúc hai chiêu thức va chạm, chèn khung hình **đen trắng tương phản cực cao (hoặc đảo ngược màu sắc)** kèm tiếng nổ trầm (**Bass drop**) để cú đánh "lực" gấp bội.
- **Speed Ramp (Biến thiên tốc độ)**: lao tới cực nhanh (**1.5x**) → ngay trước khi mũi kiếm/đòn chạm mục tiêu hạ xuống **0.3x (Slow-motion)** trong ~1 s → tua nhanh trở lại khi vụ nổ xảy ra.

### 11.4 Luật Continuity
- **Một chiến trường duy nhất** cho truyện (scene `domain-<field>`); địa hình monster **trồi lên ngay trên đó** (track `rise`), không đổi phông giữa trận. Lãnh địa riêng chỉ ở 2 intro; cảnh khác chỉ cho mở truyện / kết lửng (cùng địa điểm, khác giờ: vd. `dusk`).
- **Không khung nào đứng máy**: mọi shot có `push` + `pan`. Nối trái ↔ phải bằng whip (`tr:{type:'whip',dir}`) theo hướng đạn; `follow`, `dutch` khi không gian biến dạng, `slow` + `crash` ở đòn kết.
- **Trục 180°**: Monster luôn TRÁI, Guardian luôn PHẢI (`sides`); `render.js --check` phải in `180-RULE OK`.
- Sau 2–3 cảnh cận phải có 1 cảnh rộng định vị. Bé không bị che trong cảnh rộng (trước khi chạy đi).

## 12. Âm thanh & tempo (tempo vừa, dễ hiểu)
- Lời dẫn: edge-tts `en-US-ChristopherNeural` (`--proxy "$HTTPS_PROXY"`, host `speech.platform.bing.com`), pitch −10Hz, **rate +10–15% (mặc định +12%)**, nghỉ giữa câu **0.30–0.35 s**, rồi `tools/voice_fx.sh deep`. **Phương án offline / không có mạng**: Kokoro-82M blend `60% am_onyx + 40% bm_george` qua `tools/tts_kokoro.py --fx deep` (khi đó lấy mốc từng từ bằng `tools/transcribe_words.py`).
- **Giọng intro/nhân vật phải SẠCH, không rè**: dùng blend Kokoro 60% am_onyx + 40% bm_george, **không distortion/bitcrush, không time-stretch > ±5 %** (đổi độ dài bằng tham số `speed` của Kokoro hoặc đệm lặng, không dùng atempo/rubberband mạnh), không để limiter nén méo (kiểm clipping và độ méo trên đoạn intro trước khi giao); khác biệt giữa các nhân vật chỉ bằng pitch nhẹ, reverb, lớp thì thầm nhỏ.
- Giọng nhân vật đa tầng, chậm hơn lời dẫn ~20%: **monster** = giọng chính hạ pitch + lớp thì thầm lệch ~40 ms + lớp rít/gầm méo + lớp bóng trầm; **guardian** = trầm vang + reverb sảnh + lớp sấm/gầm hợp lore (+ biến thể khàn khi bị thương); **bé** = giọng trẻ con thì thầm.
- Nhạc tổng hợp bằng code: drone + **trống chiến trận ~125 BPM**, ratchet khi Split-Roll quay, hit khi khóa thẻ / VS / va chạm, **SFX nạp + phóng plasma** khớp `beam`/`beam-clash`, whoosh cho ném/chém, rumble cho động đất; đỉnh trận = **Bass drop** (khớp Impact Frame) + trống tắt 1 ô nhịp; nhịp trống nền giữ căng ở đoạn cuối; **tắt phụt** trước khoảng lặng kinh dị & câu thì thầm. Mix **−14 LUFS** (loudnorm 2 lượt + limiter), true peak ≤ −1 dBTP.
- **120–150 s (> 2 phút)**, **74–85 cảnh** (~1.6–2.0 s/cảnh), lời dẫn + thoại **~290–360 từ**.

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
`--check` phải in `180-RULE OK`; `validate.js` phải **0 FAIL** (WARN thì Boss quyết ở Cổng 3). Validator kiểm: không HUD/ROUND, thời lượng, số cảnh, push/pan, hook + glitch, 3 instance split-roll (dive L, dive R, 2 emerge), VS + CTA, độ dài + góc máy + pillar của 2 intro, `sides`, số scene của truyện, đủ 5 loại fx, letterbox, embers, slow-mo + crash, whip, bé bị ẩn suốt 1v1, số từ, từ khóa, giọng nhân vật, cờ "(story)"; luật Đạo diễn v2 (WARN): ≥ 9 loại góc, `versus` ≤ 25 % và ≤ 2 liền, ≥ 2 shot `fw:true`, ≤ 2 `beam`/`beam-clash`, ≥ 5 loại fx, có `pov` và `high` ở Act 1, có Impact Frame / speed ramp.

## 15. Phạm vi nhân vật
Theo [docs/09](09-kho-nhan-vat.md): nhân vật nổi tiếng trong thần thoại / truyền thuyết / truyền thuyết đô thị **phương Tây**, **Ai Cập cổ**, **Lưỡng Hà** + **Nhật Bản**. Không Việt Nam và châu Á khác; không nhân vật có bản quyền; không tín ngưỡng bản địa đang sống; không thiết kế từ phim/game.

## 16. Tập tham chiếu
- **`episodes/apep-vs-thor/` (tập #003 v2) = TẬP MẪU CHUẨN**: brief, research + bảng sức mạnh, kịch bản, âm thanh, timeline (`anim/make_timeline.js`), `build-anim.sh`, QC, review 3 cổng; preview 94 s. Khi tái dùng timeline: hàm `M()` quy đổi giây v1→v2; mốc lấy từ `sections.json`/`words.json` đã là giây hiện tại thì dùng `RAW = true`.
- `tools/anim/episode_kit.js`: dựng phần mở đầu chuẩn cho tập mới (khuyến nghị thay vì chép tay).
- `tools/anim/demo/sakuga_demo.js`: cấu trúc tối giản 26 s.
- `episodes/black-eyed-children-vs-cerberus/`, `episodes/vrykolakas-vs-church-grim/`: legacy, chỉ tham khảo lịch sử.
## 17. Phá bức tường thứ tư & cảm xúc
**2–4 lần phá tường mỗi tập, mỗi lần ≤ 2 s** (đừng lạm dụng):

| # | Ai | Cảnh | Thoại (≤ 8 từ) |
|---|---|---|---|
| FW1 | **Monster** (bắt buộc) | Act 1 hoặc lúc đang áp đảo: **dí sát mặt vào ống kính** (shot `fw`, hơi thở mờ lens, vết nứt kính) rồi dọa người xem | *"I see you watching."* · *"You are next."* |
| FW2 | **Guardian** (bắt buộc) | sau thắng/giữa nhịp nghỉ (hoặc trước khi ngã nếu thua): nhìn thẳng ống kính, mắt dịu/mệt, **khuyên nhủ** liên quan lore | *"Never go there at night."* · *"Never drink from the marsh."* |
| FW3 | Bé / người dân (tuỳ chọn) | thì thầm hướng máy (≤ 3 từ) | *"Shh… don't tell."* |
| FW4 | Cú lửng | monster lộ diện nhìn camera, thì thầm ≤ 5 từ (gộp với mục 6.4) | *"Thirsty? Drink."* |

Kỹ thuật: shot gắn **`fw:true`**; **nhịp lặng ~0.3 s** (nhạc hạ) ngay trước; sau đó cắt mạnh bằng whip hoặc flash trắng. Giọng: monster thì thầm sát tai, guardian ấm và chậm. Thoại phá tường là khung phụ đề riêng.

**Cảm xúc**: mỗi tập **≥ 2 nhịp thở 1–1.5 s** (nhạc hạ, không đòn: mặt bé hoảng sợ, guardian nhìn vết thương, tay run) và **1 cú "đau"**: guardian bị đánh trúng thật (bị dồn, quỳ gối) rồi gượng dậy trước khi lật kèo. Thoại cuối với bé (mục 6.3) vẫn giữ; FW2 là lời với người xem, không thay thế.
