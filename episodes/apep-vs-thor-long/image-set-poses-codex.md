# Bộ ảnh TƯ THẾ ĐÁNH NHAU · Apep vs Thor · để ghép chuyển động (bản dài 16:9) · gửi Codex

Mục đích: ảnh hiện tại (D01–D70) là khung tĩnh nên nhân vật không cử động. Bộ này là **nhân vật tách riêng theo từng tư thế** (khung then chốt của mỗi đòn), để engine ghép: đặt nhân vật lên phông sạch, chuyển pose A→B có làm mờ chuyển động, giữ khung kiểu hoạt hình giới hạn 12 fps, thêm FX (beam, sét, orbs) lên trên. Thiếu pose thì nhân vật vẫn đứng yên như bản hiện tại.

Dùng lại nguyên khối **STYLE** và khối **KHÓA NHÂN VẬT** của `image-set-8min-codex.md` (dán đầu mọi prompt). Không đổi thiết kế: Apep luôn nằm TRÁI khung, Thor luôn PHẢI; Thor râu tóc ĐỎ rối, KHÔNG áo choàng đỏ, KHÔNG giáp Marvel; không máu.

## 0. QUY TẮC KỸ THUẬT (bắt buộc, để tách nền được)
1. **Nền phẳng màu xanh lục tinh khiết `#00FF00`**, không bóng đổ trên nền, không gradient, không mưa/sương/ánh sáng lan ra nền. Nhân vật KHÔNG chứa màu xanh lục (nọc độc xanh lá của Apep chỉ cho phép ở pose P08, vẫn phải không trùng đúng `#00FF00`).
2. Mỗi ảnh **một tư thế, một nhân vật, toàn thân (hoặc nguyên đầu và cổ với Apep)**, không bị cắt mép khung (trừ khi ghi "cắt").
3. **Cùng khung 16:9, 3840×2160, cùng tỉ lệ**: Thor cao ≈ 60% chiều cao khung, bàn chân chạm 85% từ trên xuống; Apep (đầu, cổ, phần thân trước) cao ≈ 90%; bé cao ≈ 20% (tỉ lệ 15 : 3 : 1 của A14 giữ nguyên). Cùng tỉ lệ giữa các pose để ghép không nhảy cỡ.
4. Viền nhân vật sắc, không glow lan ra nền (aura, tia sét, rune phát sáng giữ sát người; hiệu ứng lớn engine tự vẽ thêm).
5. **Thor luôn quay sang TRÁI (hướng Apep), Apep luôn quay sang PHẢI (hướng Thor)**, bé theo mô tả. Không lật.
6. Cùng nguồn sáng cho mọi pose: ánh xanh điện từ phía Thor, tím từ phía Apep, mưa tối. Cùng bảng màu: Thor `#4CC9F0` + trắng, râu đỏ `#C1121F`; Apep tím `#7B2CBF`, mắt vàng `#FFC400`.
7. Đặt tên file = mã (T01, P03, K02…). Có thể xuất **tờ 2×2 (4 pose liền cỡ) cho chuỗi động tác** thay vì 4 ảnh riêng: ô bằng nhau, mỗi ô nền xanh, ghi rõ trong tên (vd `T02-T05-sheet.png`). Ưu tiên ảnh riêng cho pose quan trọng (đánh dấu ★).
8. Phủ định chung: `extra fingers, deformed hands, mirrored limbs, text, watermark, outline strokes, realistic gore, photo, 3D, cape, Marvel armor`.

## A. THOR (quay TRÁI · 30 pose)
Chuỗi 4 pose = anticipation → action → impact/follow-through → recovery.

| ID | Tư thế | Dùng ở |
|---|---|---|
| ★T01 | Đứng sẵn sàng, chân rộng, búa Mjölnir cầm tay phải hạ thấp bên hông, găng sắt cả hai tay | #57, #60 |
| ★T02 | **Ném búa 1/4 — gồng**: người nghiêng ra sau, cánh tay phải kéo búa ra sau đầu, râu tóc bay ra sau | #60–61 |
| ★T03 | **Ném búa 2/4 — thả**: cánh tay duỗi thẳng ra trước hết cỡ, tay mở, búa vừa rời tay (không búa trong tay) | #61, #102 |
| T04 | **Ném búa 3/4 — theo đà**: người đổ về trước, chân sau nhấc, tay phải vẫn duỗi | #61 |
| T05 | **Ném búa 4/4 — bắt búa**: tay găng sắt bắt cán búa quay về, thân hơi lùi, tia lóe ở găng | #63, #103 |
| ★T06 | **Nhảy giữa không trung**, hai chân co, tay phải cầm búa kéo sau, mặt nhìn trái | #66, #88, #89 |
| T07 | Chạy trên thân rắn, nghiêng 3/4 quay mặt trái, bước dài | #66, #89 |
| T08 | Tiếp đất ngồi thấp, một tay chống đất, búa giữ sau lưng | #71, #88 |
| ★T09 | **Giơ búa lên cao gọi sét**: tay phải thẳng lên trời, tay trái hạ, miệng gầm, râu tóc bay lên | #72, #108 |
| T10 | **Bắn sét**: tay trái mở lòng bàn tay đẩy ra trước (về TRÁI), búa cầm tay phải hạ, người đứng vững | #73, #97 |
| ★T11 | **Bị đánh bay**: thân nghiêng ngửa ra sau, hai chân rời đất hoặc trượt, tay giơ lên che | #95, #143 |
| T12 | Trượt lùi, hai chân cày đất, người gồng chống, mặt nhăn | #95, #165 |
| T13 | Quỳ một gối, thở dốc, búa chống đất, hơi nước bốc từ búa | #116 |
| ★T14 | **Bị thôi miên**: đứng cứng đờ, hai tay buông, mắt xanh mờ đục nhìn trái, miệng khép | #120–122 |
| T15 | **Bị cuộn nhấc lên**: hai cánh tay bị ép sát người, chân đạp không, mặt nghiến răng | #125–126 |
| ★T16 | **Bị cắn vai**: mặt nhăn đau, tay trái ôm vai phải (không máu, chỉ vệt xanh lá nhạt trên áo) | #129–130 |
| ★T17 | **Giật thoát**: tay phải giật mạnh ra, găng sắt bị tuột bay khỏi tay (tay trần lộ ra), tia sét xanh bung ra | #131–132 |
| T18 | Đứng loạng choạng, tay phải **trần** (không găng) cầm búa bốc khói, bàn tay run | #134–136 |
| T19 | Mặt cận từ cổ lên, mắt mất tập trung, tĩnh mạch tối quanh mắt | #140, #147 |
| ★T20 | **Siết đai Megingjörð**: tay trần nắm khóa đai, các rune sáng dần, người hơi cúi | #149–151 |
| ★T21 | **Bùng sức mạnh**: dang hai tay, ngực ưỡn, aura xanh trắng sát người, râu tóc dựng ngược | #152–154 |
| ★T22 | **Giữ búa hai tay chặn tia**: hai tay nắm cán búa chĩa về TRÁI, thân lao tới, chân chống | #109–111, #164 |
| T23 | **Gồng đẩy trước tia**: người nghiêng về trước rất mạnh, râu bị gió thổi ngược, mắt rực | #110, #175 |
| T24 | **Bị ép lùi**: lưng cong, hai chân trượt, búa giữ trước ngực | #165–166 |
| T25 | **Bị hất vào bàn thờ**: lưng ép vào bệ đá (cắt ngang bệ, vẽ bệ đá bên cạnh), tay trần chạm hình nộm | #167 |
| ★T26 | **Xé dây đỏ**: tay trái giật dây đỏ khỏi hình nộm sáp (hình nộm trong tay), mặt quyết liệt | #168 |
| T27 | **Quấn dây đỏ quanh nắm tay trần**, rồi nắm cán búa, dây phát sáng vàng | #168–169 |
| ★T28 | **Giơ hình nộm**: tay trái giơ cao hình nộm sáp cháy, tay phải cầm búa chĩa trước | #171–173 |
| ★T29 | **Đòn kết**: búa đâm thẳng về trước, dây đỏ quấn quanh nắm tay, tia sét đỏ-xanh quấn sát người | #176 |
| T30 | Đứng một mình, búa hạ thấp, ngực phập phồng, nhìn xuống | #180–182 |
| T31 | Quỳ cạnh vết cát, tay cầm búa đưa lên trên, đầu cúi (hồi sinh) | #184–186 |
| T32 | Lên xe dê, một chân bước lên bậc, tay nắm cương | #190 |

## B. APEP (quay PHẢI · 22 pose · đầu, cổ và phần thân cuộn trước, thân ra sau khung)
| ID | Tư thế | Dùng ở |
|---|---|---|
| ★P01 | Ngẩng cao, mũ trùm khép, nhìn xuống Thor, đồng tử dọc bình thản | #51–55 |
| ★P02 | **Xòe mũ trùm** rộng hết cỡ, miệng khép, mắt vàng tím rực | #90, #118, #138 |
| ★P03 | **Phóng nanh**: đầu lao thẳng về PHẢI, hàm há, nanh dài, thân cong chữ S | #44 |
| ★P04 | **Gầm** (A2): hàm mở cực đại, lưỡi bay, đầu ngửa lên, mũ trùm xòe | #92–96 |
| ★P05 | **Nuốt ánh sáng** (A1): hàm mở, lõi tím phát sáng trong họng, đầu hơi nghiêng | #105–108, #161–162 |
| P06 | **Ánh nhìn thôi miên** (A3): đầu hạ thấp về PHẢI, mắt to có xoáy, mũ trùm rộng | #118–121 |
| ★P07 | **Giật mình khi bị đánh trúng**: đầu hất ra sau, vảy nứt tia sét xanh, mắt nhắm một nửa | #62, #74, #95 |
| P08 | **Cắn** (A6): hàm mở, giọt độc xanh lá nhỏ trên nanh, đầu chúi xuống | #128–129 |
| ★P09 | **Quét thân 1/3**: thân cuộn xoắn lại, chuẩn bị quất (nhìn từ bên) | #100 |
| P10 | **Quét thân 2/3**: thân quất ngang khung như lưỡi hái, mờ chuyển động | #100 |
| P11 | **Quét thân 3/3**: thân vừa quất xong, đá vụn bay (đá vẽ sát thân) | #100 |
| ★P12 | **Cuộn siết** (A4): vòng thân cuộn quanh cột đá, thấy rõ vảy, đầu ở trên | #125, #126 |
| P13 | **Cầu vảy**: vòng thân thành mô đất rộng như đồi cát, thấy rõ dốc vảy | #65–67 |
| ★P14 | **Vết thương cháy xém**: một vòng thân bị bỏng đen, khói bốc (trước khi lành) | #75 |
| ★P15 | **Vết thương lành**: đúng vòng thân đó, vảy liền lại, ánh tím mờ (cùng góc P14) | #76 |
| P16 | Nghiêng đầu tò mò, lưỡi thè, mắt nửa nhắm (cười mỉa) | #64, #142 |
| ★P17 | **Mắt cận (một mắt)**: mắt vàng-tím, đồng tử dọc, vảy quanh mắt, nền xanh | #55, #106, #198 |
| P18 | **Đầu bị trói**: dây đỏ phát sáng quấn quanh vảy cổ, mắt đau đớn | #177–178 |
| P19 | **Co giật**: đầu quằn ngược lên, miệng há không tiếng, vảy tối lại | #178 |
| P20 | **Chìm xuống**: đầu và cổ nửa chìm trong nước đen, còn mắt trên mặt nước | #178–179 |
| ★P21 | **Mắt dưới nước** (cú lửng): mắt tím phát sáng mở ra dưới mặt nước đen, bong bóng nhỏ | #198–200 |
| P22 | **Beam lên gân**: đầu thẳng về PHẢI, hàm mở, cổ phồng lên khi bắn (không vẽ tia) | #109, #164, #175 |

## C. BÉ (3 pose cũ + mở rộng · cao ≈ 20% khung)
| ID | Tư thế |
|---|---|
| K01 | Đứng, đèn pin to quá khổ cầm hai tay, mắt tò mò nhìn trái (bật sáng) |
| ★K02 | **Chạy**: nhìn từ phía sau, hai tay vung, đèn pin lắc, khăn đỏ bay (vẽ 2 khung: bước trái, bước phải) |
| K03 | Nấp sau tượng sphinx đổ, chỉ ló đầu và đèn pin tắt |
| K04 | Giật mình lùi, tay che mặt |
| K05 | Duỗi tay chạm hình nộm sáp, scarab đậu trên vai |
| K06 | Ngồi dậy trên cát, tay cầm đèn pin sáng ấm (sau hồi sinh) |

## D. XE DÊ + VẬT PHỤ (nền xanh)
| ID | Tư thế |
|---|---|
| G01 | Xe dê Thor trong cú bay xuống, hai dê Tanngrisnir và Tanngnjóstr duỗi chân, bánh xe tia lửa (quay PHẢI → TRÁI) |
| G02 | Xe dê giữa không trung nhảy qua khoảng trống giữa hai vòng thân |
| G03 | Xe dê hạ cánh, bánh xe nảy, tia lửa |
| G04 | Xe dê bay vút lên mây (nhìn từ phía sau chếch) |
| H01 | Mjölnir quay giữa không trung, 4 góc quay (ô 2×2) |
| H02 | Hình nộm sáp rắn quấn dây đỏ: 3 trạng thái (nguyên, dây đứt, nứt giữa) |

## E. PHÔNG SẠCH + TIỀN CẢNH TÁCH (để nhân vật đứng lên, có parallax)
| ID | Mô tả |
|---|---|
| BG01 | **Chiến trường Karnak đêm bão, KHÔNG nhân vật**: sông Nile đen TRÁI, bậc đền, cột đổ PHẢI, bàn thờ phía trước phải, sphinx đổ xa bên phải, mưa, mây giông (giống C03 nhưng không bàn thờ có hình nộm; sáng như cũ) |
| BG02 | Cùng bố cục BG01 nhưng **thấp góc** (low-angle), nhìn lên trời bão |
| BG03 | Cùng bố cục, **cận cảnh mặt đất**: đá ướt, mặt nước gợn, đủ chỗ cho chân Thor |
| BG04 | **Bầu trời bão** thuần (không đất), mây dày và quầng sáng tím ở TRÁI, xanh ở PHẢI |
| BG05 | BG01 sau trận: cột vỡ, khói, vết cháy |
| BG06 | BG01 lúc bình minh (cho cú lửng) |
| BG07 | **Cầu vảy**: bờ sông Nile phủ các mô vảy đen-tím (địa hình Apep, không đầu), để Thor chạy trên |
| BG08 | Cận cảnh sảnh ngập nước (C05) không bé, không hình nộm |
| FG01–FG03 | **Tiền cảnh tách (nền xanh `#00FF00`)**: FG01 cột đá đổ + mảnh vỡ ở rìa trái-dưới; FG02 bụi cỏ ướt và đá ở rìa phải-dưới; FG03 bậc đá và bệ bàn thờ (cắt ngang) |

## F. CÁCH GIAO
- Đẩy lên nhánh `assets/apep-vs-thor-long-poses-v1` trong repo `kwuangyong/dark-myth`, thư mục `episodes/apep-vs-thor-long/poses/` (PNG 3840×2160; ★ làm trước; thêm `manifest.csv` mã, nội dung, kích thước). Không đẩy ZIP lớn.
- Thứ tự ưu tiên: **★ trước** (khoảng 25 ảnh), rồi BG01, FG01–03, rồi phần còn lại.
- Kiểm tra trước khi giao: nền đúng `#00FF00` phẳng, không bị cắt mép, đúng cỡ, Thor luôn quay TRÁI / Apep luôn quay PHẢI, râu tóc Thor đỏ, tay có đủ ngón, không máu.
- Ghi vào `QA.md` pose nào bị yếu (tay, mặt) để mình dựng camera/FX bù.

## G. MÌNH SẼ DÙNG THẾ NÀO (để Codex hiểu vì sao cần)
Mỗi đòn là chuỗi pose: gồng → đòn → trúng → hồi. Engine đặt pose lên BG, đổi pose theo nhịp 12 fps (giữ khung kiểu anime), thêm mờ chuyển động và nhấn mạnh bằng camera (push, whip, rung), rồi phủ FX beam/sét/orbs/sóng xung kích và mưa 2 lớp. Parallax: BG xa chậm, nhân vật giữa, FG nhanh hơn. Vì vậy cùng tỉ lệ và cùng ánh sáng giữa các pose là quan trọng nhất.
