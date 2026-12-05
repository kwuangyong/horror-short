# 11 · Luật Đạo diễn v2 (2026-12-05) — phản hồi người dùng sau các tập #003–#009

**Hiệu lực**: bắt buộc từ tập #010. Nếu mâu thuẫn với [docs/07](07-format-battle-spin.md) mục 2, 4, 5, 9, 10, 11 thì **file này thắng**. Mục lục: 1 Mở truyện có đầu có đuôi · 2 Ngôn ngữ máy quay đa dạng · 3 Chiêu thức đúng nguyên tác, đa màu · 4 Chuyển động & giãn cách nhân vật · 5 Phá bức tường thứ tư & cảm xúc · 6 Nhịp tập mới · 7 Kiểm tra.

5 lỗi cần diệt: (1) mở đầu chộp giật, bối cảnh trống · (2) góc máy chỉ như game đối kháng · (3) skill một màu, sai nguyên tác · (4) nhân vật khựng, dính chùm vào nhau · (5) thiếu cảm xúc, không tương tác khán giả.

---

## 1. Mở truyện: có đầu, có đuôi (Act 1 dài 14–18 cảnh, ~22–27 s)
Sau VS, người xem phải **hiểu chuyện gì đang xảy ra, với ai, vì sao** trước khi có một cú đấm nào. Act 1 dùng 5 nhịp bắt buộc, mỗi nhịp 2–4 cảnh:

| Nhịp | Nội dung | Gợi ý cảnh (đa dạng, không lặp giữa các tập) |
|---|---|---|
| 1. **Thế giới bình thường** | Địa điểm + người dân/bé đang làm gì, 1 prop sẽ "gài" cho lore | `establish` cực rộng, `high` nhìn từ trên xuống, `insert` prop (đèn, mộ, cánh cửa), `pov` bé đi bộ |
| 2. **Điềm báo** | Dấu hiệu lore có thật: đất rung, chim bay tán loạn, sương dày, đèn tắt, tượng nứt | `insert`, `low` mặt đất rung, `reaction` mặt bé |
| 3. **Monster xuất hiện (cửa vào riêng, mỗi tập 1 kiểu)** | xem **bảng 1.1** | `low` ngước nhìn, `ecu` mắt mở, `wide` quy mô |
| 4. **Nạn nhân gặp nguy** | Monster nhắm vào bé/người dân; bé thấy nó | `pov` / `ots` **góc nhìn của bé nhìn thẳng vào monster**, `cu` hoảng sợ |
| 5. **Guardian giáng lâm (cửa vào riêng)** | xem **bảng 1.2**; chắn đòn đầu → bé chạy khỏi khung | `high`→`low` hạ xuống, `ots` từ sau lưng guardian, `versus` rộng chốt đối đầu |

**1.1 Monster entrance (chọn 1, ghi `00-brief.md`)**: trồi từ **mộ / lòng đất** (`clipY` + đất tung, bàn tay đẩy bia mộ) · đi **ngang qua mặt** khung hình (đi sượt qua camera, bé nấp nhìn theo) · bước ra khỏi **sương / gương / cánh cửa / giếng** · **phá tường / mái nhà** · bò xuống từ **trần / cây** · nổi lên từ **mặt nước / cát** · **đuổi theo** một người dân chạy qua ống kính · **lột xác** từ vật vô hại (tượng, búp bê, xe cũ).

**1.2 Guardian entrance (chọn 1, khác tập liền trước)**: **bay từ trời xuống** (xuyên mây, sét/ánh sáng mở đường) · **nhảy từ nóc nhà** xuống chắn đòn · **phi nước đại / lao xe** từ xa vào · **xuyên cổng / vòng sáng** triệu hồi · **đứng sẵn trên đỉnh tháp** nhìn xuống rồi lao · **chui từ bóng người dân** / vật bảo hộ (tượng, đèn, chuông) · **sấm đánh xuống** thành hình.

Luật: mọi tập có **cảnh bé/người dân thấy monster** (POV) và **cảnh guardian đến kịp lúc** (khoảnh khắc "cứu"). Lời dẫn Act 1 phải trả lời được "ai, ở đâu, vì sao nguy hiểm" bằng ≥ 3 câu liền ý. Cấm cắt thẳng từ VS sang cảnh đánh nhau.

## 2. Ngôn ngữ máy quay như anime (cấm "chỉ nhìn ngang kiểu game")
**Tỉ lệ**: trong 1v1, cảnh `versus` (side-on) **≤ 25 %** số cảnh; **không quá 2 cảnh `versus` liền nhau**; mỗi chuỗi sức mạnh (docs/07 mục 10) **phải mở bằng một góc không phải `versus`**. Cả tập dùng **≥ 9 loại góc khác nhau** trong danh mục dưới.

| Nhóm | Góc máy (shot type engine) | Dùng để |
|---|---|---|
| **Bối cảnh** | `establish` / `wide` cực rộng, `high` toàn cảnh từ trên cao, **drone orbit** (`dutch` + `pan` vòng), `insert` prop | định vị, quy mô, điềm báo |
| **Góc nhìn nhân vật (POV)** | `pov` bé (đèn pin, thở dốc) nhìn **thẳng vào monster**; **POV monster** nhìn xuống con mồi (`high` + vignette đỏ); **POV guardian** lao tới (FPV `follow`) | cảm xúc, hồi hộp |
| **Ngôi thứ ba linh hoạt** | `ots` hai chiều (qua vai guardian vào monster, qua vai monster vào guardian), `follow` bám chuyển động, `low` ground-level sát chân, `high` top-down thấy cả hai | giằng co, áp đảo |
| **Cận mặt/chi tiết** | `cu`, `ecu` (mắt, miệng, tay, vũ khí, nắm đấm, bàn chân dậm đất), `reaction` mặt bé / người dân | xúc cảm, tụ lực |
| **Hành động** | whip-pan, `dutch`, `hand` rung tay, crash-zoom, `slow` bullet-time, **360° orbit** quanh va chạm, **crane up** sau đòn kết | lực + nhịp |
| **Fourth wall** | `ecu` hoặc `cu` + `fw:true` (mục 5) | tương tác khán giả |

Không để máy "đứng canh" hai bên: mỗi 3–4 cảnh phải đổi **trục** (từ phải sang trên cao, từ sau vai sang cận mặt). Luật 180° chỉ áp cho `versus`/`wide`; `ots`/`pov`/`high`/`low` được tự do nhưng monster vẫn nằm phía TRÁI khung khi cả hai cùng hiện.

## 3. Chiêu thức đúng nguyên tác & đa dạng hình-màu
Lỗi cũ: mọi đòn thành "tia sáng một màu". **Mỗi sức mạnh có 1 "Power Signature"** do `scout` ghi trong `01-research-powers.md` (cột mới) và `writer` tuân thủ:

| Cột | Ví dụ (Thor) |
|---|---|
| Tên + nguồn (link) | Mjölnir — Prose Edda, Skáldskaparmál |
| **Hình thái** (vật thể / tia / sóng / triệu hồi / biến đổi / cận chiến / vật lý) | vũ khí ném, bay vòng cung, **tự bay về tay** |
| **Bảng màu riêng** (≤ 2 màu chủ đạo, khác mọi chiêu khác trong tập) | xanh băng + trắng, tia chớp vàng khi trúng |
| **Chuyển động đặc trưng** | xoay tròn, để lại vệt sao chổi, nảy |
| **Âm thanh** | tiếng xoáy rít → ầm sấm |
| Mẫu hoạt họa (docs/07 mục 10 hoặc mẫu mới) | Vũ khí ném |

Luật:
- **Tối đa 2 `beam`/`beam-clash` mỗi tập**; còn lại phải là **vật lý/vật thể/cận chiến/triệu hồi/biến đổi địa hình/ánh mắt…**. Một tập ≥ **5 loại fx khác nhau** trong story (không tính hào quang): vd `weapon-throw`, `melee-combo`, `swarm`, `shockwave`, `summon`, `transform`, `chain`, `grab`, `slash`, `orbs`, `pillar`, `rise`.
- **Hai chiêu liền kề không cùng màu chủ đạo** hay cùng loại fx.
- **Đúng nguyên tác**: chiêu phải là thứ lore có thật (Thor: Mjölnir, Jarngreipr, Megingjörð, sấm sét; Dullahan: roi xương sống, đầu cầm tay, gọi tên cho chết; Cerberus: ba đầu, ngủ nghe nhạc). **Cấm chiêu bịa lấy hình "năng lượng" chung**; cần sáng tạo thì ghi "(story)" và dựa vật lore.
- Monster và guardian phải **khác bảng màu nhau hoàn toàn** (guardian ấm/sáng, monster lạnh/bệnh) và mỗi bên có ≥ 3 màu theo chiêu.
- Khi engine thiếu fx cho một chiêu, `producer` **thêm fx mới vào `sakuga.js`** (backlog gợi ý mục 7) thay vì dùng tạm `beam`.

## 4. Chuyển động & giãn cách nhân vật (chống "khựng" và "dính chùm")
**Giãn cách (staging)** — khung 1080 px, thân rig ~150–250 px:
- Đứng đối đầu: tâm hai nhân vật **cách nhau ≥ 420 px** (monster x ≈ 230–380, guardian x ≈ 700–850). Monster khổng lồ: thân nó là địa hình, **đầu/ngực** mới là điểm đối đầu, guardian đứng xa ≥ 1 chiều ngang rig.
- **Chạm nhau chỉ tại khoảnh khắc va chạm** (≤ 0.4 s): lao vào (`dash` x-tween 0.25–0.4 s) → trúng → **bật ra xa ≥ 300 px** (knockback, `arc`, `recoil` có quãng đường) → hồi thế. Cấm để hai rig chồng lên nhau hay đứng sát nhau suốt cảnh.
- Cảnh đa nhân vật (bé, người dân, ngựa, bầy): rải đều chiều sâu (`y` 940–1080) và `z`, không xếp thành cụm.
- `render.js --check` / `validate.js` cảnh báo khi hai actor chính cách < 300 px trong cảnh `versus`/`wide` (ngoài cửa sổ va chạm).

**Chống khựng**:
- Mọi action di chuyển phải có **`x`/`y` tween thật** (không dịch chuyển tức thời, không "teleport" giữa hai cảnh liền trong cùng góc).
- **Anticipation → action → follow-through** (docs/07 mục 9) có đủ 3 pha; không pose đứng im quá 0.5 s; idle luôn thở/đung đưa; `blend` 0.15–0.25 s; áo choàng/tóc/đuôi chạy overlap trễ pha 0.1–0.2 s.
- Mỗi đòn có **đường đi (arc / easing in-out)**, không tuyến tính; mỗi cú trúng có **recoil có quãng đường + camera shake + dust**.
- Đa dạng động tác: mỗi nhân vật ≥ 6 action khác nhau trong 1v1; không lặp cùng action liền 2 lần; nhịp cắt 1.6–2.0 s nhưng cảnh hành động có chuyển động liên tục xuyên cắt (match cut theo hướng).

## 5. Phá bức tường thứ tư & cảm xúc
**2–4 lần phá tường mỗi tập, mỗi lần ≤ 2 s** (đừng lạm dụng), chia như sau:

| # | Ai | Cảnh | Thoại (≤ 8 từ) |
|---|---|---|---|
| FW1 | **Monster** (bắt buộc) | ở nhịp Act 1 hoặc lúc đang áp đảo: **dí sát mặt vào ống kính** (`ecu` mắt/miệng, `push` mạnh, hơi thở mờ ống kính, vết nứt kính) rồi dọa người xem | *"I see you watching."* · *"You are next."* |
| FW2 | **Guardian** (bắt buộc) | sau khi thắng hoặc giữa lúc nghỉ nhịp: quay mặt nhìn thẳng ống kính, ánh mắt dịu/mệt, **khuyên nhủ** liên quan lore | *"Never go there at night."* · *"Don't look away. Stay brave."* |
| FW3 | Bé / người dân (tuỳ chọn) | thì thầm hướng máy "đừng kể ai" (≤ 3 từ) | *"Shh… don't tell."* |
| FW4 | Cú lửng (có thể gộp vào câu thì thầm mục 7 docs/07) | monster lộ diện nhìn camera, câu thì thầm ≤ 5 từ | *"Next, it's you."* |

Kỹ thuật: shot gắn **`fw:true`** (validator đếm); ngay trước đó có **nhịp lặng ~0.3 s** (nhạc hạ) để cú nhìn thẳng thấm vào; sau khi dọa, cắt mạnh bằng whip hoặc flash trắng. Giọng: monster thì thầm sát tai (lớp thì thầm to hơn), guardian ấm, chậm. Phụ đề của thoại phá tường là khung riêng (kiểu thoại nhân vật), không tính vào lời dẫn.

**Cảm xúc** (thêm cho đỡ lạnh): mỗi tập có **≥ 2 nhịp thở 1–1.5 s** (nhạc hạ, không đòn) — ví dụ mặt bé hoảng sợ, guardian cúi nhìn vết thương, tay run khi cầm vũ khí — và **1 cú "đau"**: guardian bị đánh trúng thật (bị dồn, quỳ gối) rồi gượng dậy trước khi lật kèo. Thoại cuối guardian đối thoại với bé vẫn giữ; FW2 là lời với người xem, không thay thế.

## 6. Nhịp tập mới (mẫu ~135 s, 74–85 cảnh)
| Đoạn | Thời điểm | Cảnh |
|---|---|---|
| Hook | 0–3 | 3 |
| Split-Roll + intro Monster + intro Guardian + VS | 3–21 | 10–11 |
| **Act 1: 5 nhịp mục 1 (+ FW1)** | 21–~46 | **14–18** |
| Guardian chắn + bé chạy khỏi khung + định vị | ~46–~53 | 4–5 |
| **1v1 mở rộng (3–4 nhịp, 5+5 sức mạnh khác hình-màu, ≥ 9 loại góc, nhịp thở + cú "đau")** | ~53–~108 | 30–36 |
| Đòn kết (Impact Frame, Speed Ramp, crane up) | ~108–~117 | 4–5 |
| Hậu trận + thoại cuối + **FW2** | ~117–~124 | 4–6 |
| Kết lửng kéo dài + FW4 | ~124–~137 | 4–5 |

## 7. Kiểm tra & backlog kỹ thuật
`validate.js` đã thêm (WARN, Boss quyết ở Cổng 3): ≥ 9 loại góc khác nhau trong story · `versus` ≤ 25 % · không > 2 `versus` liền · số shot `fw:true` ≥ 2 · ≤ 2 `beam`/`beam-clash` · ≥ 5 loại fx trong story · có `pov` và `high` ở Act 1.

Backlog engine cho `producer` (làm khi tập cần, thêm vào `sakuga.js`/`stage.js`, ghi README):
1. fx **`weapon-throw`** (vật thể xoay, bay vòng cung, vệt sao chổi, tự bay về tay) · **`melee-combo`** (3–5 cú chém/đấm liên hoàn có hit-spark) · **`swarm`** (bầy quạ/dơi/côn trùng) · **`shockwave`** (sóng dậm đất ngoài vòng) · **`summon`** (vòng triệu hồi + thực thể bước ra) · **`chain`** (xích/roi đánh quất) · **`transform`** (đổi hình, nứt vỡ).
2. Shot `orbit` (quay 360° quanh điểm), `crane` (nâng máy lên cao), `povMonster` (nhìn xuống, vignette đỏ), **`fw`** (mặt dí vào ống kính, hơi thở/nứt kính trên lens).
3. Action `dash`/`retreat`/`knockback` có quãng đường cho mọi rig; cảnh báo spacing (mục 4).
