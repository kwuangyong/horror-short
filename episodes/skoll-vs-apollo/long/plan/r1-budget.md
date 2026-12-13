# r1-budget: Tài chính tài sản (sinh ảnh), bản LONG Sköll vs Apollo

## Giả định giá (đánh dấu ? = không chắc, có thể đã đổi)
- Gemini API ảnh Flash (nano-banana gốc): ~0,04 USD/ảnh (?). Bản Pro/cao cấp: ~0,13 USD/ảnh (?). Cần chủ kênh xác nhận bảng giá hiện hành và hạn mức free tier (?).
- vidIQ: 18 cr/ảnh Nano Banana, 12 cr/ảnh GPT Image. **Giá USD/credit không biết (?)**, nên chỉ tính ra credit.
- "Ảnh" = cel cuối cùng được duyệt (cel nhân vật + nền). Số lần sinh = số ảnh cần ÷ (1 − tỉ lệ hỏng). Giả định hỏng 40% (tức ~1,7 lần sinh/ảnh; khoảng 30–50% => 1,4–2 lần). Hỏng gồm: tay/cổ tay sai, lệch nhân vật, lệch nét B8, mặt không nhất quán.

## So sánh 4 phương án

| | (a) Gemini key | (b) Vẽ thuần code | (c) Lai | (d) Nạp vidIQ |
|---|---|---|---|---|
| 120 ảnh | ~200 lần sinh: 8 USD (Flash) / 27 USD (Pro) | 0 USD | ~60 AI (100 lần sinh): 4–13 USD | Nano 3.670 cr; GPT 2.450 cr |
| 200 ảnh | ~335 lần: 13 / 45 USD | 0 | ~100 AI (170 lần): 7–23 USD | Nano 6.030 cr; GPT 4.020 cr |
| 300 ảnh | ~500 lần: 20 / 67 USD | 0 | ~150 AI (255 lần): 10–34 USD | Nano 9.180 cr; GPT 6.120 cr |
| Hỏng cần sinh lại | 30–50% (có thể tự động lặp, rẻ) | Không "hỏng ngẫu nhiên"; lỗi là cố định theo thiết kế, sửa bằng code | 30–50% cho phần AI | 30–50%, mỗi lần hỏng mất 12–18 cr |
| Thời gian | Nhanh: script gọi hàng loạt, song song; 1–2 ngày gồm duyệt tay | Chậm nhất: dựng rig/nét B8 từ đầu, ước vài ngày tới 1–2 tuần cho đủ cảnh | Trung bình: 2–4 ngày | Chậm vì gọi tay qua MCP, từng ảnh một |
| Chất lượng so với mẫu B8 | 80–90% (B8 gốc cũng vẽ bằng nano-banana) | 40–50% (ước từ docs/11) | 65–75% (nhân vật/khoảnh khắc chính đẹp, phụ trợ phẳng) | ~80–90% nếu cùng model, nhưng khó cấp ảnh tham chiếu hàng loạt (?) |
| Nhất quán nhân vật | Rủi ro trung bình: phải đưa ảnh tham chiếu (Front/3-4/Back) mỗi lần gọi; mặt vẫn lệch | Tuyệt đối nhất quán (cùng rig) | Tốt: nhân vật chính chốt bằng sheet đã duyệt, FX/lớp phụ bằng code | Như (a), nhưng gọi qua vidIQ chưa biết có nhận nhiều ảnh tham chiếu không (?) |
| Bản quyền / điều khoản | Sản phẩm AI, cần kiểm tra điều khoản Gemini (thương mại hóa, gắn SynthID); chủ kênh chịu trách nhiệm; không nhân vật có bản quyền | Sạch nhất | Như (a) cho phần AI | Điều khoản vidIQ (?) và model bên dưới; nên kiểm tra quyền thương mại |

## Nhận xét
- (b) rẻ nhất về tiền nhưng đắt nhất về thời gian đội và chất lượng thấp nhất; không đạt "style B8" mà chủ kênh yêu cầu.
- (d) đắt nhất theo đơn vị: 200 ảnh ≈ 6.000 cr trong khi chỉ có 170 cr. Không biết giá mua credit nên không thể kết luận rẻ hơn (a); gần như chắc chắn kém (a) vì không script hóa và ép trả theo credit.
- (a) có chi phí tuyệt đối thấp (20–70 USD cho 300 ảnh), đây là hạng mục nhỏ so với công sức đội. Rủi ro chính là chủ kênh phải cấp key và hạn mức tốc độ (?).
- Mẹo giảm số ảnh: một nền dùng lại cho nhiều cảnh (camera pan/zoom, nhiều lớp), nhân vật tái sử dụng cel theo pose; 8–10 phút với 120–200 ảnh duy nhất khả thi nếu giữ tempo của B8 (~3–4 s/cảnh).

## Đề xuất: (c) Lai, nền tảng là (a)
1. **Chủ lực (a)**: Gemini key cho cel nhân vật (Sköll, Apollo, đứa bé, thuật sĩ/thần phụ) và nền chính (~15–25 nền Delphi/đồi/bầu trời tối).
2. **Code (b)** cho: FX (beam, orbs, eclipse, pillar, slash), chuyển cảnh, parallax, phụ đề, cắt/lật/đổi màu cel, lớp phụ như sao, khói, lửa. Không cố vẽ nhân vật bằng code.
3. Ngân sách đề xuất: ~150 cel/nền duyệt cuối, ~255 lần sinh, **~12–35 USD (?)**; chừa dự phòng gấp đôi (≤ 70 USD) để lặp lại.
4. Nếu chủ kênh không cấp key: dùng (b)+(d) hạn chế: chỉ cho bìa/hook/nhân vật chính và hạ kỳ vọng xuống 50–60% B8; cần chủ kênh chốt, không tự mua credit.

## Thử rẻ trước (170 cr, không nạp thêm)
- Dùng 9 ảnh Nano Banana (162 cr) hoặc 14 ảnh GPT Image (168 cr), ưu tiên **Nano Banana vì sát B8 gốc**; không dùng hết cùng lúc, tách 2 đợt.
- Đợt 1 (5 ảnh, 90 cr): (1) sheet Sköll 3/4, (2) sheet Apollo 3/4, (3) một nền Delphi ánh hoàng hôn kinh dị, (4) một cel hành động Sköll nuốt/ngoạm mặt trời (không máu), (5) ghép cảnh có cả hai nhân vật trên nền. Gắn ảnh tham chiếu B8 (character-style-board, olympian-pantheon-board).
- Đợt 2 (4 ảnh, 72 cr) chỉ sau khi chủ kênh duyệt: sửa phần hỏng, thử cùng nhân vật ở một góc khác để đo **độ nhất quán** (tiêu chí quyết định).
- Chấm điểm: tỉ lệ ảnh dùng được (đo "tỉ lệ hỏng" thật), nhất quán mặt/tay, độ gần B8. Nếu ≥ 55% dùng được và nhất quán đạt => xin key Gemini để chạy hàng loạt; nếu < 30% => xem lại hướng (b) và rút gọn số cảnh.
- Còn 8 cr dư; không đủ cho thêm ảnh.

## Rủi ro chưa chắc
- Giá Gemini và hạn mức đổi thường xuyên; cần chủ kênh xác nhận trước khi cam kết ngân sách.
- Tỉ lệ hỏng 30–50% chưa được đo; mẫu 5–9 ảnh quá nhỏ về thống kê, chỉ cho hướng.
- vidIQ có thể không nhận ảnh tham chiếu, khiến test không đại diện cho (a).
