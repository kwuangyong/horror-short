# r2-cfo: Đối chiếu chi phí, bản LONG Sköll vs Apollo

## 1. Số liệu mâu thuẫn giữa các r1
- **Số shot**: r1-camera 158, r1-story 105–125, r1-cast 110–130, r1-pm 110–140. Chưa ai chốt. Dùng 120 làm gốc.
- **Số "ảnh"**: r1-budget tính 300 ảnh và coi 1 ảnh = 1 lần gọi API. r1-cast tính 75/140/230 cel và 6–9 tư thế/lần gọi. r1-pm tính 60–100 ảnh mới. Chênh nhau 5–10 lần vì định nghĩa khác nhau.
- **Contact sheet và độ phân giải**: r1-cast cắt 6 tư thế từ 1 ảnh. r1-tech đòi cel cạnh dài 2048 px, r1-camera đòi ≥ 3840 px nếu push. Cắt 1/6 tấm sẽ chỉ còn khoảng 700–1000 px (giả định). Hai yêu cầu này loại trừ nhau, nên giả định "6 tư thế/lần" là lạc quan. Tôi dùng 4 cel dùng được/lần gọi.
- **Style test và lát cắt dọc**: r1-budget (5+4 ảnh), r1-pm (≤ 6 ảnh) và lát cắt 6–9 cel + 2 nền đều đòi cùng 9 ảnh vidIQ. Đây là một khoản bị tính hai lần, chỉ được chi một lần.
- **Giá**: Gemini 0,04/0,13 USD/ảnh đều là dấu (?). Giá USD/credit của vidIQ chưa biết.

## 2. Bảng thống nhất (nền chiếm ~15–20% cel; hỏng 40%; 4 cel/lần gọi cho cel nhân vật, nền gọi lẻ)

| | Tối thiểu (75 cel; rig SVG giữ phần trận) | Vừa (140 cel) | Đầy đủ (230 cel) |
|---|---|---|---|
| Lần gọi API (đã tính hỏng) | ~45 | ~85 | ~140 |
| Nếu 1 ảnh = 1 lần (cách r1-budget) | 125 | 233 | 383 |
| USD, Gemini Flash / Pro (?) | 2–5 / 6–15 | 3–10 / 11–30 | 6–15 / 18–50 |
| Credit vidIQ (18 cr/lần) | ~810 | ~1.530 | ~2.520 |
| Giờ agent (phiên × giờ) | ~22 phiên, ~15 giờ | ~28 phiên, ~25 giờ | ~38 phiên, ~40 giờ |
| Render + QC (máy) | ~1–2 giờ | 2–3 giờ | 3–5 giờ (1440p ×1,8) |
| Chủ kênh duyệt | 4 điểm | 4 điểm | 4 điểm + sửa nhiều |

- Mọi kịch bản đều vượt xa 170 cr. 170 cr chỉ đủ lát cắt dọc, nên G0 chốt API key phải làm trước.
- Con số 300 ảnh của r1-budget (20–67 USD) là trần an toàn, không phải kịch bản. Mức này gần "Đầy đủ" nếu không dùng contact sheet.
- Phần USD thấp, chi phí thật nằm ở giờ agent và vòng sửa.

## 3. Khoản bị bỏ sót
1. **Token agent**: không phòng nào ước. Giả định 150–400 nghìn token/phiên, Opus cho Boss. Bản Vừa khoảng 5–10 triệu token (?). Có thể lớn hơn tiền ảnh.
2. **Sinh lại ngoài tỉ lệ hỏng**: nền biến thể (hoàng hôn, nhật thực, bình minh), cel đã lật lệch sáng, sheet cắt rách mép. r1-pm giới hạn 2 lần sinh lại/ảnh, trong khi r1-budget giả định 1,7 lần.
3. **Thumbnail**: r1-youtube đòi 3 bản A/B. Mỗi bản 1–2 lần gọi, tức 54–108 cr hoặc khoảng 0,5 USD. Chưa nằm trong ngân sách nào.
4. **Nhạc, giọng**: nhạc procedural và edge-tts miễn phí. Nhưng giờ producer cho 9 phút nhạc (cue 2 và 5 phải nghe thử) và ≥ 3 giọng chưa được tính. vidIQ `generate_music` bị cấm dùng, đúng.
5. **Rig SVG song song**: r1-tech bỏ rig, còn r1-camera nghi ngờ cel đủ cho trận. Nếu giữ rig cho trận thì phải cộng giờ cầu nối FX (alpha WebM, chưa xác minh).
6. **Lưu trữ 3–5 GB, render lại chương, giới hạn tốc độ/lọc nội dung API**: chưa có giá.

## 4. Ngưỡng dừng lỗ theo cổng
Trần cứng: tổng chi ≤ 70 USD (hoặc ≤ 2× ước), ≤ 40 phiên agent.

| Cổng | Dừng hoặc hạ bậc khi |
|---|---|
| G0 | Chưa có key/credit mới: không vào G4, chỉ làm Short hoặc rig. Không tự mua credit. |
| Style test (≤ 6 ảnh, ≤ 15%) | Dùng được < 30% hoặc nhất quán < 2/3 góc: dừng hướng cel, quay về rig. 30–55%: hạ xuống Tối thiểu. ≥ 55%: đi tiếp. |
| G2 | Shot ledger > 140 shot, hoặc cel/shot > 0,7: cắt cảnh trước khi sinh ảnh. |
| G4 (≤ 35%) | Số lần gọi/cel > 2,0 (hỏng > 50%) hoặc turnaround Sköll trượt 2 vòng: hạ một bậc. |
| G5 (≤ 45%) | Chi phí/giây preview × 540 > ngân sách còn lại, hoặc chủ kênh chấm < 7/10: dừng, rút còn 6–7 phút. |
| G6 | Một chương render lại > 2 lần, hoặc token thực > 150% ước: Boss đóng băng và báo chủ kênh. |
| G7 | Sau 7–14 ngày, APV < 30%: không làm series long. |

## 5. Đề xuất sửa
- Boss chốt một đơn vị đo duy nhất (cel dùng được và số lần gọi) và một số shot gốc là 120.
- Chọn "Vừa" làm đường mốc, có "Tối thiểu" làm phương án dự phòng sẵn.
- Style test và lát cắt dọc gộp thành một đợt 9 ảnh.
- Thêm vào ngân sách: thumbnail 3 bản, nền biến thể, và một dòng token agent.
