# r1-art · B8-dark: thích nghi họ nét B8 cho Sköll vs Apollo (bản LONG)

Đã xem 3 bảng. Nhận xét chính: có HAI họ trong B8: (1) Midas, nhân vật tỉ lệ ~6 đầu, mặt/tóc vẽ chi tiết, tay chân que mảnh (character-style-board); (2) Pantheon, mặt nạ trắng, đầu to ~37% chiều cao, tay chân que đen, tay tròn trắng. Chọn **họ Midas cho Apollo/bé/cảnh cận** (biểu cảm tốt, hợp kể chuyện), dùng **họ Pantheon cho cảnh xa/đám đông** nếu cần. Không trộn trong cùng một khung.

## 1. Giữ nguyên
- Viền nâu đậm (#2B1A12), dày đều ~1.0–1.3% chiều cao khung cho nhân vật, mảnh hơn (~0.6%) cho nền.
- Mặt 2D biểu cảm, mắt rõ, 3 mức cảm xúc đọc được từ xa; tay tròn gọn, cổ tay hẹp, cẳng tay mảnh; cel shading theo nhóm (1 mảng sáng, 1 mảng tối, texture sơn nhẹ).
- Nền 3 lớp (tiền/trung/hậu), ánh sáng có hướng, màu theo câu chuyện, không phủ một filter chung.
- Tư thế vẽ nguyên (whole-cel), cắt cảnh theo cú pháp "tiếp cận → chạm → kết quả → phản ứng".

## 2. Đổi (bảng màu hex)
Nguyên tắc: bóng tối B8-dark = **tím chàm/nâu đỏ ấm**, không đen thuần (#000 chỉ dùng cho Impact Frame). Đáy đen tối thiểu #14101A. Giữ độ bão hòa trung bình để vẫn "ấm".
- **Rừng Sắt Járnviðr**: nền xa #2A2433, sương #4A3F52, thân sắt #1C1820 với viền sáng #6B4A44, rim-light đỏ nhật thực #B3362B, điểm nhấn mắt/đá đỏ #E24A33, lá sắt xanh rêu tối #2F3B34.
- **Olympus/Delphi (sáng)**: cẩm thạch #F3E6CC / bóng #D9B98F, vàng kim #E8B84A, trời #F4C58A→#E58F6A, bóng đổ tím ấm #8A5E78, nguyệt quế #6E8F4E. Đây là không gian B8 "gốc", gần như không đổi.
- **Sân đền Delphi hoàng hôn → nhật thực** (3 pha, cùng một nền, đổi lớp ánh sáng + grade):
  - Hoàng hôn: trời #E8825A→#8E4A6E, đá #C9A57E, bóng #5A3A55.
  - Nhật thực ngày càng sâu: trời #5A2E4A→#2B1B3A, đá giảm sáng còn #6D5A68, viền sáng mép đĩa #F2A23A (corona cam, không trắng).
  - Toàn phần: trời #1B1228, đá #3A2F44, corona #FFE2A0 mảnh, rim-light đỏ #B3362B từ phía Sköll. Dùng 3 phiên bản nền vẽ sẵn + cross-dissolve, không chỉ filter.

## 3. Nhân vật
- **Sköll (khổng lồ, kinh dị trong họ B8)**: vẽ cel như nhân vật chính, KHÔNG phong cách tả thực. Hình khối đơn giản hóa: đầu to, hàm dài, răng thành các mảng nhọn tam giác sạch, mắt đỏ #E24A33 có đồng tử rạch dọc; lông thành các "búi" cel 3–4 nhóm, viền nâu đậm hơn Apollo (~1.5×) để thấy khối lượng; tím chàm #2A2433 + viền lông #6B4A44. Đáng sợ nhờ **tỉ lệ + góc máy thấp + bóng che đĩa mặt trời**, không nhờ chi tiết. Cho Apollo cao ~1/2.5 so với chiều cao Sköll để hiểu tỉ lệ. Không máu, không nước dãi đen đặc.
- **Apollo**: họ Midas, tóc vàng-nâu #D9923B, chiton trắng-kem viền vàng, áo choàng đỏ cam #C9583A, vòng nguyệt quế #6E8F4E, cung bạc #C8CCD6, đàn lyre vàng. Mặt thanh, mày dứt khoát.
- **Đứa bé**: họ Midas rút gọn (~4.5 đầu), áo tunic ấm #D98C5F, đèn pin vàng #F2C14E, mặt to biểu cảm; là điểm sáng ấm nhỏ trong cảnh tối giúp người xem lo lắng.

## 4. FX trong họ B8
Vẽ FX như cel có viền, không phát sáng kiểu 3D/blur nặng:
- **Beam**: ống cel 2 lớp (lõi sáng #FFF0C2/#FFB0A0, vỏ màu #E8B84A hoặc #B3362B), viền nâu mảnh, vài mảng "tia" tam giác; va chạm = sao nhiều cánh phẳng.
- **Nhật thực**: đĩa tối #1B1228 + vòng corona cel 2 mảng; không gradient mượt.
- **Mũi tên**: mảnh, viền nâu, lông vũ cel; mũi tên dịch bệnh lục-vàng #9DB04A / #6E8F4E để tách khỏi ánh sáng.
- Lớp FX có thể dựng bằng SVG/engine hiện có (rẻ), chỉ cần stroke nâu cùng độ dày.

## 5. B8-dark style anchor (prompt)
> Expressive 2D cartoon in the approved B8 drawing family: dark-brown contours (#2B1A12), grouped cel shading with painterly texture, thin simplified limbs, compact rounded hands, narrow wrists, readable cartoon faces. Mythic horror variant: warm violet-indigo shadows (never pure black, floor #14101A), blood-red rim light #B3362B, golden corona accents #E8B84A, layered painterly backgrounds with directional light. Monster as bold simplified cel shapes with heavier outlines, no gore, no photoreal detail. Child-friendly, tense, storybook.

## 6. Rủi ro / không chắc
- Nhất quán Sköll giữa các góc (đặc biệt lưng, hàm mở) khi nhiều lần sinh AI; cần turnaround 3 view + ảnh tham chiếu mỗi lần.
- Bóng tối kinh dị có thể "mất" độ ấm B8 nếu quá tối; cần kiểm bằng sheet 3 pha màu.
- Vẽ bằng code chỉ đạt 40–50%: nên AI cho cel nhân vật/Sköll, code cho FX, nền biến thể theo pha.
- Hai họ Midas/Pantheon có tỉ lệ khác; chưa chắc người xem chấp nhận trộn, nên khóa họ Midas trước.
- Ngân sách 170 cr chỉ đủ ~9 ảnh: bảng cast/style (Sköll, Apollo, bé) đã gần hết; cần API key hoặc nạp thêm.
