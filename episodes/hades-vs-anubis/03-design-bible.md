# 03 · SÁCH TẠO HÌNH (Design Bible) · tập #011 `hades-vs-anubis`

Dành cho Codex vẽ ảnh. Mọi mô tả "VẼ" viết sẵn dạng prompt tiếng Anh dùng lại được; phần giải thích bằng tiếng Việt. File `04-codex-image-prompts.md` sẽ tham chiếu **tên file ở mục 9** và **mã màu ở mục 1–6**.

Thuật ngữ: MUST = phải có; AVOID = phải tránh. Quy tắc 180°: **Hades luôn ở TRÁI khung, Anubis luôn ở PHẢI khung** trong mọi key frame đối đầu (Hades quay mặt sang phải, Anubis quay mặt sang trái).

Ảnh tham khảo phong cách có sẵn trong repo: `assets/reference/contact-sheet.jpg` (tập La Llorona: flat-vector, phông tối navy, bé pyjama, chữ Bebas Neue đỏ/trắng). Lấy **độ phẳng, khối màu, ánh sáng trăng/cửa sổ** từ đó; KHÔNG lấy thẻ HUD "HORROR SPIN" lên ảnh nhân vật.

---

## 1. PHONG CÁCH CHUNG

**Một câu prompt nền (dán vào mọi ảnh):**
`flat vector illustration, no outlines, no strokes, bold simple shapes, solid color fills with 2-3 tone cel shading, subtle gradient only for glow and fog, dark night fog atmosphere, cinematic horror cartoon, clean edges, no text, no watermark`

| Quy tắc | Chi tiết |
|---|---|
| Nét | **Không viền** (no outline). Hình nhận biết bằng khối màu + rim light. |
| Đổ bóng | Tối đa 3 tông mỗi vật (nền, bóng, sáng). Không texture ảnh thật, không noise realistic, không lông/vải tả thực. |
| Nền | Tối, sương mù nhiều lớp (3 lớp xa–giữa–gần, lớp xa nhạt nhất). Đêm **không trăng**, không mặt trăng trên trời. |
| Rim light | Mỗi nhân vật có 1 viền sáng mỏng ở mép (1–2% bề rộng) theo màu nguồn sáng của bên đó, để không chìm vào nền. |
| Aura | 2–3 lớp gradient mờ phía sau nhân vật, tròn/oval, độ trong suốt giảm dần ra ngoài. |
| Máu/kinh dị | **Hoạt hình, không gore**: không máu, không nội tạng, không xác thật, không vết thương hở. Vết thương Hades chỉ là vết nứt phát sáng + tro. Kinh dị đến từ hình dáng, mắt, bóng, sương. |
| Khung | Key frame dọc 9:16 (1080×1920). Chừa **dải dưới 22%** thoáng (phụ đề) và **dải trên 8%**. Mặt nhân vật không nằm trong dải phụ đề. |

### Hệ màu chung của tập (hex)
| Vai trò | Hex | Ghi chú |
|---|---|---|
| Đêm sâu (nền xa) | `#070A14` | |
| Đêm navy | `#0E1426` | nền chính |
| Sương xa | `#2B3556` | lớp sương nhạt xa nhất |
| Sương gần | `#46517A` (alpha 35%) | |
| Cát tối | `#3B3226` | nền nghĩa địa |
| Cát sáng (rim cát) | `#7A6A4C` | |
| Đá sphinx | `#5B5A58` (bóng `#34332F`, sáng `#8B8A84`) | |
| Rêu đá | `#3E5A44` | chỉ vài mảng |
| **Hades: lửa ma / Styx** | `#2FE0C9` (sáng), `#12A69A` (giữa), `#0D4F5A` (tối) | xanh lục-lam lạnh |
| **Hades: bóng** | `#05060B`, `#10131F`, `#1B2038` | |
| **Anubis: vàng kim** | `#FFD95A` (sáng), `#E8B923` (chính), `#A8761A` (bóng) | |
| **Anubis: lam lapis** | `#1F4FA8`, `#3C7DE0` (aura ngoài) | |
| **Anubis: linen** | `#F1E9D6`, bóng `#CFC3A8` | |
| Điểm nhấn đỏ (quả lựu, khăn bé, mắt Cerberus) | `#C8202F` | màu **duy nhất** đỏ trong tập, dùng tiết kiệm |
| Đèn pin bé | `#FFE08A` lõi, `#FFC94D` quầng | ấm, nhỏ, đối lập xanh ma |

**Nguyên tắc màu**: bên TRÁI (Hades) = lạnh, xanh lục-lam trên đen. Bên PHẢI (Anubis) = ấm, vàng trên đen + lam. Khi hai bên va chạm, vùng giao là trắng ngà `#F4FFF8`. Đỏ chỉ xuất hiện ở bé, quả lựu, mắt Cerberus.

---

## 2. HADES (MONSTER · cột TRÁI)

### 2.1 Tinh thần
Chúa tể người chết, **đáng sợ vì lạnh lùng**, không gào thét. Cao ≈ **2,5–3× người** (bé cao khoảng bằng đầu gối/bắp chân Hades). Dáng **gầy, cao, gù nhẹ, bất đối xứng**, như tượng cổ bị bóng đen nuốt. Một vị thần cổ, không phải "quỷ đỏ".

### 2.2 Shape language (MUST)
- **Tam giác và gai**: vai nhọn, khuỷu gai, mép áo choàng rách tua nhọn như ngọn lửa đen.
- **Bất đối xứng rõ**: tay **trái** (phía người xem nhìn thấy bên trái) dài quá mức, tới gần đầu gối, ngón dài 5 đốt, móng nhọn; tay phải ngắn hơn, cầm bident. Vai phải cao hơn vai trái 1 nấc.
- **Mặt nứt**: nửa mặt trái nứt như đất khô, vết nứt phát sáng `#2FE0C9` chạy từ hốc mắt xuống má và cằm. Nửa phải mặt phẳng, xám lạnh.
- **Hốc mắt**: đen kịt, trong đó có **đốm sáng xanh Styx** `#2FE0C9` hình quả hạnh nhọn (không đồng tử rõ). Hai mắt hơi lệch cao thấp.
- **Râu/tóc**: tóc dài đen chảy thành khói, không có chi tiết sợi; râu nhọn như ngọn tam giác.
- **Áo choàng khói**: phủ vai và kéo dài thành đuôi khói tới chân, rìa tan thành khói `#1B2038` → trong suốt. Phần dưới không thấy rõ chân (trôi).
- **Mũ Bóng Tối (Helm of Hades)**: mũ/mặt nạ cổ, dáng mũ chiến Hy Lạp kiểu Corinth giản hóa, bóng đen `#10131F` với rim xanh mỏng; **viền mũ tan thành sương** nên khó nhìn rõ. Mặc định **đội mũ phủ nửa trán và sống mũi**, chừa hai hốc mắt. Khi "vô hình": cả thân tan vào sương, chỉ còn hai đốm mắt hoặc không còn gì.
- **Bident (đinh ba hai mũi)**: cán dài ≈ 1,3× chiều cao Hades, đen sắt `#2B2F36`, **hai mũi nhọn** cong nhẹ vào trong, rìa sáng xanh `#2FE0C9`, quấn khói. Ghi chú trong tài liệu: bident là hình ảnh hậu kỳ, Poseidon mới là trident cổ; **bident luôn có đúng 2 mũi** để không bị nhầm trident.
- Thân: khoác **chiton + himation** cổ Hy Lạp, kết cấu thành các khối phẳng đen-xám, có viền chữ vuông (meander) xanh nhạt mờ ở gấu áo (đề xuất tạo hình). Trên ngực: **chùm chìa khóa xương** cổ (chìa khóa là thuộc tính cổ điển của Hades) đeo bên hông.
- Vai trái: vết nứt tro cũ, sáng xanh yếu (gợi vết thương mũi tên Heracles, Iliad 5; ẩn ý, không máu).

### 2.3 Turnaround (sheet 16:9, 4 góc đứng thẳng, cùng chiều cao, nền tối phẳng `#0E1426`)
| Góc | Mô tả bắt buộc |
|---|---|
| **Trước** | Đứng thẳng, hai chân khuất trong khói. Tay trái dài buông gần đầu gối, tay phải cầm bident chống đất. Mặt nứt nhìn thẳng, hai mắt xanh. Áo choàng khói mở hai bên. |
| **Bên (profile phải, nhìn về phải)** | Gù, đầu nhô ra trước, gai vai nhìn rõ, mũ nghiêng. Bident nghiêng trước. Đuôi áo choàng kéo ra sau. |
| **Sau** | Áo choàng khói rách thành 5–6 tua nhọn, giữa lưng có **vệt nứt xanh dọc cột sống**, mũ nhìn từ sau (có cái gáy nhọn). Chìa khóa xương đung đưa ở hông. |
| **3/4 (nhìn sang phải)** | Góc **dùng nhiều nhất trong key frame** (Hades TRÁI nhìn sang PHẢI). Mặt nứt hé 3/4, một hốc mắt sáng hơn. |
| Kèm | Dải 3 hình đầu (mặt trước phóng to): mặt trung tính / mặt nghiêng cười lạnh / mặt đang bị đau. Dải chấm màu hex. |

### 2.4 Bảng màu Hades
| Phần | Hex |
|---|---|
| Da nửa mặt phẳng | `#6E7A7C`, bóng `#454F52` |
| Da nứt | `#3A4244` + vết nứt `#2FE0C9` |
| Áo choàng khói | `#05060B` → `#10131F` → `#1B2038` (rìa, alpha giảm) |
| Chiton | `#171B2C`, himation `#0A0C14` |
| Mũ | `#10131F`, rim `#2A3A44`, viền sương `#2B3556` |
| Bident | `#2B2F36`, rim `#2FE0C9` |
| Mắt, vết nứt | `#2FE0C9`, lõi `#D5FFF6` |
| Chìa khóa xương | `#C9C2AE` |
| Rim light | `#2FE0C9` 1–2% |

### 2.5 Aura & ánh sáng
Aura **lạnh bệnh hoạn**: 3 lớp từ trong ra ngoài `#12A69A` (alpha 45%) → `#0D4F5A` (30%) → `#070A14` (vầng tối đè ra ngoài, **tối hơn nền**, như "lỗ đen mềm"). Điểm đặc biệt: aura Hades **hút sáng** (vòng sương quanh hắn tối hơn môi trường). Ánh sáng từ dưới lên (nước Styx), hắt xanh lên cằm và mép áo.

### 2.6 Ba pose khoe sức mạnh
1. **POSE H-A "Helm / vô hình"** (H1): thân nửa tan vào sương, chỉ còn **hai đốm mắt xanh + đường viền mũ**; tay trái dài giơ lên, ngón xòe, bóng của tay hiện trên cát nhưng không có tay. Góc nhìn 3/4 thấp. Vẽ **hai phiên bản**: (a) mờ 60%, (b) chỉ còn mắt (dùng ghép).
2. **POSE H-B "Cerberus"** (H2): bident đâm xuống đất, hai tay dang, bóng đen dưới chân Hades phình ra thành **ba đầu chó khổng lồ** (đầu bóng, mắt đỏ `#C8202F`). Đứng uy nghi, mặt nghiêng xuống nhìn đối thủ.
3. **POSE H-C "Styx"** (H3): hai tay đẩy ra trước, mặt đất dưới chân nứt, **nước đen `#05060B` + viền sáng `#2FE0C9` trào lên quanh người**, áo choàng khói bay ngược lên theo dòng nước. Đây cũng là tư thế cho `beam` đen–xanh.
Bonus (tùy chọn): **POSE H-D "bident slash"**: vung bident chéo, vệt cong xanh.

### 2.7 Biểu cảm (3, dải mặt phóng to)
- **E1 Lạnh lùng**: miệng thẳng mỏng, hai mắt xanh nhỏ, vết nứt sáng yếu.
- **E2 Đòi nợ**: đầu hơi nghiêng, khóe miệng nhếch cực nhẹ một bên (nửa nứt), mắt sáng gấp đôi.
- **E3 Bị thương / lùi bước**: mắt một bên chớp tối, vết nứt vai sáng rực, miệng mím, kinh ngạc kiềm chế (vẫn **uy nghiêm**, không hài).

### 2.8 Biến thể bị thương (cho đòn kết)
Vết nứt xanh lan khắp nửa người, một mảnh mũ vỡ rơi, áo choàng khói tan từng phần, bident một mũi nứt gãy sáng trắng. Mắt dịu xuống `#12A69A`. **Không máu**. Khi "rút lui có danh dự": đứng thẳng lại, cúi đầu nhẹ, tan thành khói xanh.

### 2.9 TRÁNH (Hades)
- Hades của **Disney Hercules** (tóc lửa xanh, da xanh lơ, hài hước).
- **Hades game (Supergiant)**: tóc trắng đỏ, vương miện lửa, thân cơ bắp.
- **God of War**, **Percy Jackson** (áo vest, cổ phục hiện đại).
- Không dùng sừng quỷ, đuôi, cánh dơi, màu đỏ/lửa cam (Hades không phải ma quỷ Kitô).
- Không đội vương miện vàng. Không râu xồm kiểu Zeus.
- Không để mặt bị che hoàn toàn trừ pose vô hình.
- Không máu, không nội tạng, không đầu lâu to lố.
- Không trident ba mũi (phải là **bident**, hai mũi).

---

## 3. ANUBIS (GUARDIAN · cột PHẢI)

### 3.1 Tinh thần
**Trang nghiêm, công bằng, vững chãi, không ác, không hài.** Cao ≈ 2,5–3× người, cùng tầm Hades nhưng dáng **đứng vững, ngực mở, đường cong mạnh, đối xứng**. Kinh dị = 0, thần thánh = tối đa. Là người cầm cân, **không tự phán**.

### 3.2 Shape language (MUST)
- **Đầu chó rừng (jackal) đen**: mõm dài thon, tai **cao, nhọn, dựng thẳng**, mắt hạnh nhân **vàng** `#FFD95A` có `glint`. Lông phẳng khối đen `#0D0D10`, bóng `#1A1A20`. Biểu cảm nghiêm.
- **Thân người** cơ bắp mịn, da đen–nâu sẫm `#1C1713` (đồng sắc với đầu), vai rộng, thế đứng đối xứng (trọng tâm vững, hai chân rộng bằng vai).
- **Shendyt**: váy quấn linen trắng `#F1E9D6` xếp nếp phẳng dạng quạt phía trước, thắt lưng vàng.
- **Usekh**: vòng cổ rộng dạng cổ áo (broad collar) nhiều lớp: vàng `#E8B923`, lam `#1F4FA8`, ngọc lam `#2AA7A0`, carnelian `#B3322B` (hình bán nguyệt đồng tâm).
- **Bracers/armlets vàng** hai cổ tay và bắp tay.
- **Trượng was (uas)**: cán thẳng dài ≈ chiều cao Anubis, đầu **hình chó/Set-animal cách điệu có hai chạc nhọn ở đáy**, vàng `#E8B923`, `glint` ở đầu trượng. Chỉ là vật tượng trưng quyền lực (story khi dùng trong chiến đấu).
- **Cán cân vàng** (xem 3.6) và **lông Ma'at** trắng.
- **Đề xuất tạo hình (story)**: **giáp ngực vảy đồng mờ ánh vàng** phủ nhẹ phía trên usekh (nhắc Hermanubis thời Hy–La), **không** biến thành lính La Mã; giữ đầu chó + cán cân làm chủ đạo. Ghi rõ "đề xuất tạo hình (story)" trong mọi prompt dùng phần này. Có thể kèm **khăn vải linen chéo qua vai** (nguồn cho `slash` băng vải).
- Mũ: **không** vương miện; tai trần. Có thể có **khăn nemes nhỏ** (đề xuất, chưa xác minh) ở sau gáy: **bỏ qua nếu khó vẽ**.

### 3.3 Turnaround (sheet 16:9, 4 góc, cùng chiều cao)
| Góc | Mô tả |
|---|---|
| **Trước** | Đứng thẳng đối xứng, tay phải (bên người xem trái) cầm was, tay trái cầm cán cân nhỏ hoặc buông. Mặt nghiêm nhìn thẳng. |
| **Bên (profile nhìn trái)** | Mõm dài rõ, tai dựng, usekh nhìn nghiêng, shendyt xòe góc. |
| **Sau** | Lưng thẳng, khăn linen chéo vai, không vẽ đuôi (dễ vẽ, giữ silhouette). Hai tay vàng, nếp váy sau. |
| **3/4 (nhìn sang TRÁI)** | Góc **chính trong key frame** (Anubis PHẢI nhìn sang TRÁI về phía Hades). |
| Kèm | 3 biểu cảm mặt, dải hex. |

### 3.4 Bảng màu Anubis
| Phần | Hex |
|---|---|
| Lông đầu / da | `#0D0D10`, `#1A1A20`, da thân `#1C1713` |
| Mắt | `#FFD95A`, lõi `#FFF6C8` |
| Vàng trang sức | `#FFD95A` / `#E8B923` / `#A8761A` |
| Lam | `#1F4FA8`, `#3C7DE0` |
| Ngọc lam | `#2AA7A0` |
| Carnelian | `#B3322B` (chỉ chấm nhỏ ở usekh) |
| Linen | `#F1E9D6`, bóng `#CFC3A8` |
| Rim light | `#FFD95A` 1–2% (mép vai, mõm, tai) |

### 3.5 Aura & ánh sáng
Aura **vàng–lam**, 3 lớp: `#FFD95A` (alpha 55%, sát thân) → `#3C7DE0` (35%) → `#1F4FA8` (20%, ngoài cùng). Aura dạng **đĩa sáng tròn sau lưng** (như mặt trời thần), ổn định, không giật. Ánh sáng từ trên-sau (rim vàng), bóng đổ ấm. Rune/hieroglyph-style **ký hiệu hình học vàng** phát sáng dưới chân khi dùng sức mạnh (chỉ hình học đơn giản: vòng tròn, bậc thang, đường lượn sóng; **KHÔNG** viết chữ tượng hình thật hay câu chú thật).

### 3.6 Cán cân & lông (đạo cụ chính)
- **Cán cân vàng**: trụ đứng + đòn ngang + hai đĩa treo xích, kim giữa ở đỉnh. Hai kích thước: (a) **cán cân cầm tay**, (b) **Cán cân Lớn** trong Sảnh Ma'at (cao ≈ 2× Anubis).
- **Đĩa trái**: trống/hơi đỏ nhạt mờ (chỗ đặt trái tim, **chỉ là quả cầu ánh sáng ấm, KHÔNG vẽ trái tim thật**). **Đĩa phải**: một **lông Ma'at** trắng `#F1E9D6`, cuống vàng, dáng lông đà điểu dài cong.
- Khi cân bé: quả cầu ánh sáng **nhẹ hơn lông** (đĩa lông nặng hơn; đòn nghiêng về phía lông, ẩn ý "tim nhẹ").

### 3.7 Ba pose khoe sức mạnh
1. **POSE A-A "Cân tim"** (A1): đứng vững, tay giơ cán cân trước ngực, mắt vàng nhìn xuống đĩa, lông trắng rơi lên đĩa phải, `pillar` vàng dọc theo trục cân. 3/4 trái, aura tăng.
2. **POSE A-B "Mở đường / trượng"** (A3 + A5, story): cắm was xuống đất, **vệt vàng nứt cát thành một đường thẳng sáng** từ chân trượng chạy về phía đối thủ, `orbs` vàng xếp thành lối. Một chân bước tới, áo choàng linen bay.
3. **POSE A-C "Băng linen"** (A4): tay giơ, từ cánh tay và khăn vai **bắn ra dải vải linen trắng** xoáy quanh đối thủ (vải sạch, phẳng, tượng trưng; **không** quấn xác ướp, không quấn người sống ở mặt/cổ).
Bonus: **POSE A-D "chắn đòn"** (guardian giáng xuống chắn đòn đầu): giáng từ trên cao, hai chân tách đôi đất vỡ, was chắn ngang trước ngực, tia vàng tỏa ra thành khiên hình vòng cung.

### 3.8 Biểu cảm (3)
- **E1 Nghiêm trang**: mõm khép, tai thẳng, mắt vàng tĩnh.
- **E2 Phán xử/cảnh cáo**: mắt hẹp, tai hơi cụp ra sau, tia vàng sáng hơn.
- **E3 Mệt nhưng vững**: mắt hơi nhắm một nửa, aura mờ, vẫn đứng thẳng (cho hậu trận, thoại cuối với bé).

### 3.9 Quy tắc tôn trọng tín ngưỡng Kemetic (MUST)
1. Không hài, không méo mó mặt, không tư thế lố, không "dễ thương hóa".
2. Không thua nhục: không bị đè xuống đất mặt úp, không bị vật, không bị hạ xuống thấp hơn Hades. Nếu "mất đường" thì chỉ mờ aura, quỳ một gối **có danh dự** rồi đứng dậy.
3. **Không vẽ nghi lễ thật**: không Opening of the Mouth, không dụng cụ ướp xác thật, không canopic, không chữ tượng hình thật/câu chú thật. Băng linen chỉ là vệt vải tượng trưng.
4. Không xác ướp thật bị chém/đốt/nát. Không thi thể.
5. Không biến ankh / Mắt Horus thành logo; không dùng chúng như trang trí lặp.
6. Anubis **không ác**: không mắt đỏ, không răng lộ, không nanh dọa.
7. Không thiết kế từ phim/game (Gods of Egypt, Assassin's Creed, Mummy, Stargate, Smite…).

### 3.10 TRÁNH (Anubis)
Mắt đỏ; răng nanh lộ; chó rừng dễ thương/hoạt hình hài (kiểu Anubis trong phim hoạt hình trẻ em); giáp La Mã đầy đủ; mũ giáp; gươm kiếm; da màu xanh/vàng; mặt người; mặt chó kiểu Husky/Doberman hiện đại thái quá. Không vẽ đuôi nếu làm lệch silhouette.

---

## 4. THE KID (BÉ)

**Vai trò**: bối cảnh và lý do để đánh. Giới tính **trung tính**. Tuổi ≈ 7–9. Cao ≈ 1/5 Anubis. Chuẩn docs/07 mục 5.

### 4.1 Ngoại hình cố định (MUST, mọi ảnh)
| Chi tiết | Mô tả | Hex |
|---|---|---|
| Tóc | **Rối, sẫm, không mũ**, vài lọn dựng, che nửa trán | `#2A1E22`, sáng `#4A3640` |
| Mắt | **To**, tròn, đồng tử lớn, highlight trắng nhỏ | `#1B1218` / highlight `#FFFFFF` |
| Da | ấm trung tính | `#E3B491`, bóng `#C58F6E` |
| Áo/quần | **Pyjama sọc rộng**: sọc ngang xanh nhạt–trắng, quần dài | `#8FA9C9` / `#EDEFF4` |
| Khăn quàng | **Đỏ**, dài, đuôi khăn bay | `#C8202F`, bóng `#8F1521` |
| Giày | **Đỏ** (giày vải/sneaker đơn giản) | `#C8202F` |
| Đèn pin | **To quá khổ** (dài bằng nửa chiều cao bé), thân xám `#3C3F4A`, đầu loe, chùm sáng vàng | lõi `#FFE08A`, quầng `#FFC94D` |
| Biểu cảm | Sợ nhưng tò mò, miệng nhỏ, không khóc lóc lố | |

### 4.2 Sáu pose (sheet 16:9, mỗi pose trên nền tối phẳng)
1. **K1 Ngủ** (trong lều hoặc giường): nằm nghiêng, chăn kéo tới vai, tóc rối, đèn pin ôm trong tay, mặt yên tĩnh, **có khăn đỏ đặt cạnh gối**.
2. **K2 Theo quả lựu**: đi rón rén, cúi nhìn xuống, **quả lựu đỏ lăn phía trước**, đèn pin chiếu xuống quả lựu. Mặt tò mò.
3. **K3 Chạy**: **quay lưng** chạy ra khỏi khung, khăn bay ngang, tay vung, đèn pin nảy; phải đọc rõ sọc pyjama và giày đỏ từ phía sau.
4. **K4 Nấp**: co quắp sau chân sphinx đổ, ôm đèn pin, chỉ ló nửa mặt và hai mắt to, ánh đèn pin tắt/nhỏ.
5. **K5 Tỉnh dậy trên cát ẩm**: ngồi dậy, tay cầm **lông trắng nhỏ** (Ma'at), nhìn xuống lông, đồng xu bạc lấp lánh trên lưỡi **KHÔNG vẽ rõ** (có thể một tia bạc ở khóe miệng, đừng lố; hoặc chỉ ngụ ý bằng một đồng xu rơi cạnh).
6. **K6 Ở nhà**: ngủ trong giường phòng ngủ (khác K1: chăn kẻ ô, gối, có thể có gấu bông), ánh bình minh vàng dịu qua cửa sổ.

### 4.3 An toàn tuyệt đối
- **KHÔNG máu, KHÔNG vết thương, KHÔNG nước mắt chảy ròng, KHÔNG bị chạm tay quái vật vào mặt/cổ**.
- B2 (Styx nuốt bé) chỉ bằng **ẩn ý**: đèn pin lăn trên cát, chùm sáng xoay rồi **tắt**; cát sụt; chớp trắng. **Không vẽ bé chìm hay bị kéo**.
- Không cảnh bé bị đe dọa trực diện sát mặt.
- Không vẽ bé trong khung chiến trường 1v1 sau khi chạy (trừ cảnh "chỗ nấp" riêng).

### 4.4 TRÁNH (bé)
Mũ trùm, mũ len; giới tính rõ (váy/nơ); gương mặt người lớn; áo quần hiệu cụ thể; đèn pin nhỏ; vẻ "dễ thương chibi" quá đà làm mất kinh dị; vẻ giống nhân vật cụ thể (Stranger Things, Coraline…).

---

## 5. CERBERUS (triệu hồi của Hades, vẽ cực đơn giản)

- Dạng **bóng đen phẳng** `#05060B` với rìa khói `#10131F`, **3 đầu chó** to (số 3 theo hình phổ biến; Hesiod ghi 50, không cần), mõm dài gai, tai nhọn, đầu đặt hơi lệch nhau như cụm hoa.
- Mắt: **ba cặp chấm đỏ** `#C8202F` (có lõi `#FF8A7A`), nhỏ nhưng sáng; không răng chi tiết, miệng chỉ là vệt sáng xanh `#2FE0C9` mỏng.
- Thân: không thấy chân; thân tan thành khói nước Styx phía dưới. Cỡ: cao ≈ 1,2× Anubis, nhưng đủ để trông áp đảo khi `low`.
- Dạng 2: **orbs**: chỉ vẽ 3 cặp mắt đỏ lơ lửng trong sương (khi triệu hồi lúc đầu).
- Dạng 3: **bóng dưới chân Hades** hình 3 đầu chó chồng lên bóng người.
- TRÁNH: Cerberus của God of War/Harry Potter/Disney; lông thú tả thực; máu, nước dãi; con rắn mọc đuôi (không vẽ rắn).

---

## 6. BỐI CẢNH

### 6a. Lãnh địa Hades: Erebus / Asphodel + Styx (chỉ dùng ở intro, 9:16)
- **Mô tả**: bầu trời **không có sao**, trần hang vô tận tối. Sông **Styx** đen cắt ngang tiền cảnh, mặt nước phản chiếu ánh xanh. Cánh đồng **asphodel** (hoa trắng xám nhỏ trên thân mảnh) mờ hai bên. Trong sương xa: **cột `columns` đổ nghiêng** và **gai đá `spires` đen** mọc từ nước. Vài **bóng hồn** nhạt như khói (chỉ hình dáng mờ, không mặt). Thấp thoáng **bến đò** (không Charon).
- **Bảng màu**: nền `#070A14` → `#0E1426`; nước Styx `#05060B` với viền `#2FE0C9`; asphodel `#9AA6A8`; sương `#2B3556`; cột `#171B2C`.
- **Ánh sáng**: nguồn là nước Styx dưới thấp (hắt xanh lên); không có nguồn trên cao.
- **3 góc máy gợi ý**: (1) **epic wide** từ rìa bờ Styx, cột spire khổng lồ lấn hết ngang khung, nhân vật rất nhỏ, thể hiện quy mô; (2) **extreme low-angle** sát mặt nước, nhìn lên các cột nghiêng; (3) **OTS** sau vai bóng hồn nhìn về phía cổng, nơi bóng Hades hiện.

### 6b. Lãnh địa Anubis: Sảnh Ma'at (Hall of Two Truths), Duat (chỉ dùng ở intro, 9:16)
- **Mô tả**: sảnh đá khổng lồ, **hai hàng cột lotus** (đầu cột nở hoa sen, thân gờ) vàng–đen, sàn bóng như gương phản chiếu. Giữa sảnh: **Cán cân Lớn** vàng (cao ≈ 2× Anubis), đĩa phải có **lông Ma'at lớn**, đĩa trái trống. Trên cao: hai hàng **42 ô vuông phát sáng nhỏ** (gợi 42 thẩm phán, chỉ là ô sáng/không mặt). Cổng và **tượng Ma'at** mờ (không cần). Hào quang vàng ấm, không sương, không bóng ma.
- **Bảng màu**: tường `#10162E` (lam đen), cột `#0D0D10` + vàng `#E8B923`, sàn `#1A1A20` phản chiếu vàng, cán cân `#FFD95A`, ánh `#3C7DE0` ở nền xa.
- **Ánh sáng**: ánh vàng từ cán cân, rim sáng trên đầu cột; bóng cột dài hướng ra sau.
- **3 góc máy**: (1) epic wide trục đối xứng, cán cân ở tâm; (2) extreme low-angle nhìn lên đĩa cân khổng lồ; (3) OTS sau vai Anubis nhìn xuống sảnh dài.

### 6c. CHIẾN TRƯỜNG DUY NHẤT: nghĩa địa Hy–Ai Cập kiểu Serapeum Saqqara ở rìa sa mạc (9:16 + bản wide 16:9)
- **Mô tả** (cùng một địa điểm trong toàn bộ trận; trục chính chạy ngang khung, trái → phải):
  - **Đại lộ sphinx** (dromos) kéo dài từ tiền cảnh vào sương: hai hàng tượng sphinx đá thấp, nhiều bức **gãy đầu hoặc đổ**; đường lát đá phủ cát.
  - **Cột đổ** (cột Hy Lạp kiểu Doric đơn giản, lẫn cột lotus), vài cột còn đứng gãy ngọn.
  - **Bàn thờ vỡ** (khối đá vuông nứt), vài **tượng bán thân Hy Lạp** (exedra, mờ) đổ trên cát: nhắc 11 tượng triết gia Hy Lạp của Serapeum.
  - **Giếng hầm mộ**: miệng giếng vuông mở xuống bóng đen, ở **TRÁI-giữa khung** (phía Hades): nguồn Styx trào lên.
  - **Chân sphinx đổ** ở **PHẢI xa** (phía Anubis): tượng nằm nghiêng, bàn chân to là chỗ bé nấp, có khe lõm đủ che bé.
  - **Sa mạc**: đường chân trời cồn cát mờ xa, **sương lan từ hầm mộ** thành dải thấp cuộn.
  - Đá có **rêu xanh xám** vài mảng. **Không có trăng, không có sao** (đêm không trăng, sương dày).
- **Bảng màu**: nền trời `#070A14`; sương `#2B3556`; cát `#3B3226`/`#7A6A4C`; đá `#5B5A58`; rêu `#3E5A44`; nguồn lửa ma xanh `#2FE0C9` (tâm trái), nguồn vàng `#FFD95A` (tâm phải), đèn pin bé `#FFE08A` (điểm nhỏ).
- **Ánh sáng** (3 nguồn, nêu rõ): (1) **lửa ma xanh** hắt từ giếng bên TRÁI; (2) **vàng kim** hắt từ Anubis bên PHẢI; (3) **đèn pin vàng nhỏ** của bé ở cảnh mở. Hai nguồn lớn gặp nhau ở giữa, vùng ngà trắng.
- **3 góc máy**: (1) **epic wide** đại lộ nhìn dọc, Hades TRÁI nhỏ trong sương, Anubis PHẢI, giếng ở giữa-trái; (2) **extreme low-angle** từ nền cát nhìn lên cột đổ và thân Hades; (3) **OTS** từ sau vai bé (nấp) nhìn qua chân sphinx ra trận.
- Biến thể: **dusk/day-after** (cú lửng dùng cùng địa điểm giờ bình minh, không sương dày, ánh `#E9C48A` ấm); **lều cắm trại** nhỏ ở rìa phải xa, cạnh một **hố khai quật** có lưới bạt (bối cảnh khu khảo cổ).

### 6d. Lều cắm trại + phòng/giường bé (cho mở truyện và cú lửng)
- **Lều** (mở truyện): lều vải xanh đậm `#243556` ở rìa khu khảo cổ, phía sau là cồn cát và hàng sphinx mờ; bên trong ấm `#FFC94D` từ đèn pin dựng. Bé ngủ bên trong (K1). Quả lựu đỏ lăn ngoài cửa lều trong sương.
- **Phòng bé** (cú lửng): phòng ngủ hiện đại giản dị, tường `#2B3556` (ban đêm) / `#E9C48A` (bình minh), giường chăn kẻ ô, bàn đầu giường có đèn pin, cửa sổ. **Cán cân vàng mờ** (alpha 40%) nổi cạnh giường, **lông trắng** rơi chậm xuống đĩa, đôi mắt vàng chó rừng trong bóng góc phòng. 3 giai đoạn:
  1. **Bình yên giả**: bình minh vàng dịu, bé ngủ yên.
  2. **Dấu hiệu**: sương mỏng cuộn dưới chân giường, cát chảy rơi lách tách trên sàn, **bóng tai chó nhọn** trên tường.
  3. **Lộ diện**: cán cân vàng mờ + lông trắng rơi; đôi mắt vàng trong bóng; **giữ khung**.
- **3 góc máy**: (1) wide cả phòng, bé nhỏ trong giường, cán cân ở cạnh; (2) ECU lông trắng rơi chậm; (3) ECU mắt vàng trong bóng.

### 6e. Địa hình trồi lên (trên chính chiến trường 6c)
- **Styx trào** (`serpent-coils`-style): từ giếng, **dòng nước đen `#05060B` viền `#2FE0C9`** cuộn thành vòng như thân rắn, nhấp nhô từ tiền cảnh tới chân trời, có sương xa phủ; áp đảo khung hình; có thể nuốt đại lộ. **Không vẽ đầu rắn**, chỉ vòng nước.
- **Spire bóng tối**: gai đá đen `#10131F`, đỉnh nhọn viền xanh, mọc từ cát/nước, cao từ 1× đến 3× Anubis, nghiêng ngẫu nhiên.
- **Asphodel phủ cát**: hoa trắng xám `#9AA6A8` nở thành thảm lên cát đại lộ, rễ quấn đá cổ (hai thế giới chồng nhau).
- Cột đá Ai Cập phía **PHẢI** vẫn nguyên (nơi Anubis giữ), phía **TRÁI** bị Styx/asphodel/spire phủ: đường phân chia tạo trục 180°.
- 5 khoảnh khắc "hai thế giới chồng lên nhau" (đề xuất vẽ chi tiết): đầu sphinx nửa đá nửa lửa xanh; tượng Serapis–Hades nứt đôi; vòng Styx phản chiếu đĩa vàng; cán cân treo giữa cát; asphodel qua hàng sphinx.

---

## 7. HIỆU ỨNG (FX)

Quy tắc chung: FX vẽ trên **nền trong suốt (PNG alpha)** khi có thể; không viền; màu theo bên; lõi sáng gần trắng.

| FX | Hades (TRÁI→PHẢI) | Anubis (PHẢI→TRÁI) | Cách vẽ |
|---|---|---|---|
| **beam** | **Đen–xanh Styx**: lõi `#D5FFF6`, quầng `#2FE0C9` → `#0D4F5A`, bìa ngoài đen `#05060B` (như tia "hút sáng"), có xoáy nước/khói bám | **Vàng Ma'at**: lõi `#FFF6C8`, quầng `#FFD95A` → `#3C7DE0`, bìa lam | Dải ngang dày, bờ lượn sóng, tia lửa nhỏ; đầu tia có cầu nạp năng lượng |
| **beam-clash** | Giằng co ở giữa khung: hai tia gặp nhau, **cầu nổ ngà trắng `#F4FFF8`** ở điểm gặp, vòng xung kích, tia xanh đẩy vàng và ngược lại (vẽ 3 trạng thái: hòa, xanh thắng, vàng thắng) | | Điểm gặp luôn nằm đúng giữa khung ngang khi hòa; dịch về phía bên yếu khi có người thắng; thêm sóng xung kích tròn |
| **orbs** | **Linh hồn xanh** `#2FE0C9` (cầu nhỏ có đuôi khói); orbs mắt Cerberus đỏ `#C8202F` | **Orbs vàng** `#FFD95A` xếp thành lối đường | Cầu tròn sáng, quầng mờ, đuôi cong nhẹ |
| **slash** | **Mũi bident**: vệt chéo cong xanh `#2FE0C9`, lõi trắng, rìa đen | **Băng linen**: dải vải trắng `#F1E9D6` xoáy, nếp phẳng, rìa vàng | Vệt cong hình lưỡi liềm; vải: dải ruy băng, tối đa 3 nếp |
| **pillar** | **Bóng tối**: cột đen `#05060B` viền xanh, đỉnh xuyên sương | **Vàng**: cột sáng `#FFD95A`, lõi `#FFF6C8`, vân dọc | Cột dọc xuyên khung từ đáy tới đỉnh; bề rộng 12–18% khung; vẽ **gần nhưng không che mặt nhân vật** |
| **glint** | Hốc mắt Hades: đốm xanh `#2FE0C9` + tia 4 cánh nhỏ mờ | Mắt Anubis: vệt sáng vàng chéo `#FFF6C8` + tia 4 cánh | ECU mắt: hai đốm sáng + vệt lóe ngang |
| **Impact frame (B&W / đảo màu)** | Ảnh **đen–trắng cực tương phản (2 mức)**: nhân vật thành bóng, FX thành trắng nguyên; phiên bản **đảo màu** (nền trắng, hình đen, FX đen) chỉ dùng trắng/đen, không thêm màu | | 2 phiên bản mỗi cảnh: **bw** (đen nền, trắng chi tiết) và **inv** (trắng nền, đen chi tiết); có đường tốc độ hướng tâm |
| **Khác** | Nước Styx, vết nứt đất `#10131F`, khói áo choàng | Rune vàng hình học dưới chân, cát bay vàng | |

Phối hợp: `beam` Hades luôn **từ trái sang phải**, `beam` Anubis **từ phải sang trái**; điểm gặp ở giữa. Không để hai tia có cùng màu.

---

## 8. ĐẠO CỤ (cài sớm, vẽ riêng để cắt ECU)
| Đạo cụ | Mô tả | Hex | Gài ở đâu |
|---|---|---|---|
| **Quả lựu đỏ** | Quả lựu tròn có "vương miện" nhỏ trên đỉnh, một mảng nứt hé lộ hạt đỏ; không vẽ như quả táo | `#C8202F`, sáng `#E8505E`, bóng `#8F1521` | Mở truyện: lăn trong sương dẫn bé vào; lặp ở cảnh Hades trồi lên |
| **Đồng xu bạc** | Đồng xu tròn mỏng, chạm nổi đơn giản (chân dung cách điệu), ánh bạc | `#C9D1DC`, bóng `#7D8795` | Ở cảnh trồi Hades (nằm trên cát, nhắc phí qua sông); ở cảnh bé tỉnh dậy |
| **Lông trắng Ma'at** | Lông đà điểu dài, cong nhẹ, cuống vàng | `#F1E9D6`, `#FFFFFF` highlight, cuống `#E8B923` | Intro Anubis (trên đĩa cân); cú lửng (rơi chậm); bé cầm lúc tỉnh |
| **Cán cân vàng** | Xem 3.6 | vàng `#E8B923` | Intro, cân bé, cú lửng |
| **Đèn pin** | Xem 4.1 | thân `#3C3F4A`, sáng `#FFE08A` | Mở truyện; lăn tắt khi Styx nuốt chỗ nấp (B2) |
| (thêm) **Chìa khóa xương** Hades | đeo hông | `#C9C2AE` | tùy chọn |

---

## 9. DANH MỤC TÊN FILE ĐỀ XUẤT

Thư mục gốc đề xuất: `episodes/hades-vs-anubis/img/`. Quy ước: `ch_` character sheet, `pose_`, `exp_` biểu cảm, `bg_`, `prop_`, `fx_`, `kf_NN` key frame (NN = số cảnh trong SHOT LIST). Tỉ lệ: **sheet 16:9 (1920×1080)**, **key frame 9:16 (1080×1920)**, FX PNG alpha 1:1 hoặc 16:9, đạo cụ 1:1.

### 9.1 Character sheets (16:9)
- `ch_hades_turnaround.png`: trước/bên/sau/3-4 + dải hex
- `ch_hades_expressions.png`: 3 biểu cảm (E1, E2, E3)
- `ch_hades_wounded.png`: biến thể bị thương
- `ch_anubis_turnaround.png`: trước/bên/sau/3-4 + dải hex
- `ch_anubis_expressions.png`: 3 biểu cảm
- `ch_kid_turnaround.png`: trước/bên/sau/3-4 + dải hex
- `ch_cerberus.png`: 3 dạng (bóng 3 đầu / orbs mắt / bóng dưới chân)
- `ch_lineup_scale.png`: Hades – Anubis – bé – Cerberus cạnh nhau để chốt tỉ lệ

### 9.2 Pose (9:16, nền tối phẳng, không phông)
- `pose_hades_helm_vanish.png` (+ `_eyesonly.png`), `pose_hades_cerberus.png`, `pose_hades_styx.png`, `pose_hades_slash.png`
- `pose_anubis_weigh.png`, `pose_anubis_openroad.png`, `pose_anubis_linen.png`, `pose_anubis_block.png`
- `pose_kid_sleep.png`, `pose_kid_follow_pomegranate.png`, `pose_kid_run_back.png`, `pose_kid_hide.png`, `pose_kid_wakeup.png`, `pose_kid_home_bed.png`

### 9.3 Bối cảnh (9:16 trừ khi nêu; mỗi cái thêm bản wide 16:9 `_wide`)
- `bg_domain_hades.png`, `bg_domain_anubis.png`
- `bg_field_avenue.png`: đại lộ sphinx (+ `_wide`)
- `bg_field_well.png`: giếng hầm mộ (nguồn Styx), `bg_field_sphinxfoot.png`: chỗ bé nấp, `bg_field_altar.png`
- `bg_field_styx_risen.png`, `bg_field_spires.png`, `bg_field_asphodel.png`: trạng thái địa hình trồi
- `bg_field_dawn.png`: bình minh sau trận
- `bg_tent_night.png`, `bg_bedroom_dawn.png`, `bg_bedroom_fog.png`, `bg_bedroom_reveal.png`

### 9.4 Đạo cụ (1:1, nền trong suốt)
`prop_pomegranate.png`, `prop_silver_coin.png`, `prop_feather_maat.png`, `prop_scale_gold_small.png`, `prop_scale_gold_great.png`, `prop_flashlight.png`, `prop_bident.png`, `prop_was_staff.png`, `prop_key_bone.png`

### 9.5 FX (PNG alpha)
`fx_beam_hades.png`, `fx_beam_anubis.png`, `fx_beamclash_draw.png`, `fx_beamclash_hades_wins.png`, `fx_beamclash_anubis_wins.png`, `fx_orbs_hades.png`, `fx_orbs_anubis.png`, `fx_orbs_cerberus_eyes.png`, `fx_slash_bident.png`, `fx_slash_linen.png`, `fx_pillar_hades.png`, `fx_pillar_anubis.png`, `fx_glint_hades.png`, `fx_glint_anubis.png`, `fx_impact_bw.png`, `fx_impact_inv.png`, `fx_shockwave.png`, `fx_fog_layers.png` (3 lớp sương)

### 9.6 Key frame (9:16) theo SHOT LIST
`kf_NN_<mô tả ngắn>.png` (NN = số cảnh trong `script-anim.md`, 01–82). Ví dụ: `kf_01_hook_pillar_vs_bident.png`, `kf_27_kid_flee.png`, `kf_81_bedroom_reveal.png`. File `04-codex-image-prompts.md` sẽ liệt kê từng cái. Tùy chọn: `kf_split_roll_lockL.png`, `kf_split_roll_lockR.png`, `kf_title_cards.png`.

---

## 10. NGUỒN TẠO HÌNH

| Hạng mục | Nguồn có trong research | Đề xuất / story |
|---|---|---|
| Hades: mũ vô hình | Iliad 5.844–845 (Gutenberg #2199), Apollodorus 1.2.1 (qua Wikipedia Cap of invisibility) | Hình dạng mũ Corinth giản hóa = **đề xuất** |
| Hades: chìa khóa, scepter, Cerberus, xe ngựa đen | Wikipedia Hades (thuộc tính nghệ thuật) | Chìa khóa xương = **đề xuất** hóa |
| Hades: bident | **Không có nguồn cổ điển**; Wikipedia Bident, Seneca *Hercules Furens* (tam xoa cho Dis) | **Hậu kỳ / đề xuất tạo hình**, ghi rõ |
| Hades: mặt nứt, mắt xanh, tay dài, áo khói, vết nứt vai | Vết thương vai: Iliad 5.395–404 (Gutenberg #2199) | Phần còn lại là **đề xuất kinh dị hóa** (story) |
| Hades: Styx, Cerberus, ghế Quên Lãng, lựu | Hesiod *Theogony* 311–312, 769–804; Virgil *Aeneid* 6; Homeric Hymn to Demeter; Apollodorus *Epitome* 1.24 (chưa xác minh) | Biến thể ngoại hình **story** |
| Anubis: đầu chó rừng đen tai nhọn, thân người, đen = tái sinh | Wikipedia Anubis (https://en.wikipedia.org/wiki/Anubis) | |
| Anubis: cán cân, lông Ma'at | Budge, *Book of the Dead* ch. 125 (Gutenberg #7145); Wikipedia Book of the Dead, Ammit | |
| Anubis: trượng was | Wikipedia Was (sceptre) | Dùng làm vũ khí = **story** |
| Anubis: băng vải/ướp xác | Wikipedia Anubis (imiut) | Vải bắn ra = **story** |
| Anubis: shendyt, usekh | **CHƯA XÁC MINH** trong research (kiến thức tranh tường chung); nên tham khảo ảnh bảo tàng PD | Trang phục là **đề xuất** |
| Anubis: giáp vảy đồng nhẹ | **Không có nguồn** (Hermanubis chỉ có caduceus; áo giáp La Mã ở Kom el-Shoqafa chỉ mô tả qua Wikipedia) | **Đề xuất tạo hình (story)** |
| Bối cảnh: Serapeum Saqqara (dromos sphinx, exedra tượng Hy Lạp, hầm mộ) | Wikipedia Serapeum of Saqqara | Giếng mở + sương dày = **story**; hiện trạng ngoài trời CHƯA XÁC MINH |
| Bối cảnh: Serapis ≈ Hades | Plutarch *Isis and Osiris* §28–29 (Wikisource Loeb); Wikipedia Serapis | Hades ≠ Osiris (không viết như sự thật) |
| Sảnh Ma'at, 42 thẩm phán | Budge ch. 125; Wikipedia Hall of Two Truths; Duat | Ô sáng 42 cột là cách **gợi ý** |
| Asphodel, Erebus, Styx, Lethe, Tartarus | *Odyssey* 11 (Wikisource, chỉ qua tìm kiếm), Hesiod, Wikipedia Hades | |
| Kom el-Shoqafa (biểu tượng trộn Hy–Ai–La: Medusa, Agathodaemon, Anubis quân phục La Mã) | Wikipedia Catacombs of Kom el Shoqafa | **Chỉ ảnh tham khảo**, thời La Mã, không dựng lại |
| Đồng xu bạc (obol) | Wikipedia Charon (Callimachus, Lucian, Virgil) | Xu trên lưỡi bé = **story** |
| Quả lựu | Homeric Hymn to Demeter (qua Wikipedia Hades/Persephone) | Bé theo lựu = **story** |
| Phong cách flat-vector | `assets/reference/contact-sheet.jpg` (tập La Llorona) | |
| Không lấy | Disney Hercules, Hades (Supergiant), God of War, Percy Jackson, Gods of Egypt, Assassin's Creed, phim *The Mummy* | |

---

## 11. CHECKLIST CHO CODEX (mỗi ảnh)
- [ ] Phẳng, không viền, không texture ảnh thật.
- [ ] Hades TRÁI nhìn phải; Anubis PHẢI nhìn trái; không đảo trục trong cùng một cảnh.
- [ ] Màu đúng hex mục 1/2.4/3.4/4.1; không đỏ lạ (đỏ chỉ ở bé, lựu, mắt Cerberus).
- [ ] Rim + aura 2–3 lớp; đủ sáng để nhân vật không chìm nền.
- [ ] Mặt không nằm trong dải 22% dưới; không chữ trong ảnh (chữ do dựng thêm).
- [ ] Không máu, không gore, bé không bị chạm; Anubis không hài, không thua nhục.
- [ ] Hades có **bident hai mũi**, **mũ**, **mặt nứt**; Anubis có **đầu chó rừng đen tai nhọn, usekh, shendyt, was**.
- [ ] Bé: tóc rối sẫm, mắt to, pyjama sọc xanh–trắng, khăn đỏ, giày đỏ, đèn pin to.
- [ ] Chiều cao tương đối: Hades ≈ Anubis ≈ 2,5–3× người; bé ≈ 1/5.
