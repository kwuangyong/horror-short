# r1-cast: Cast, nền, đạo cụ và chiến lược tái dùng cel (bản LONG 8–10 phút)

Giả định: 8–10 phút ≈ 110–130 shot (trung bình 4–5 s/shot, chậm hơn Short). B8 vẽ nguyên tư thế nên 1 cel = 1 lần sinh ảnh. Đơn vị "ảnh" dưới đây là cel đã cắt dùng được, không phải số lần gọi API.

## 1. Cast (ước số cel, mức "vừa")

| Nhân vật | Tư thế toàn thân (view) | Cận mặt / biểu cảm / cận tay | Cel |
|---|---|---|---|
| Sköll (sói khổng lồ, 4 chân) | 14: đứng 3/4 gầm, chạy ngang, chạy 3/4 trước, vồ, hú ngửa đầu, há hàm hút sáng, phình to nhật thực, lùi/khựng (Lyre), trúng tên, ngã quỵ, sau lưng, bóng hình trên đỉnh, thân nằm thấp rình, rút lui/biến | 8: mắt đỏ ECU, mắt nheo, hàm đóng, hàm mở nhẹ, hàm mở hết, nanh cận, mắt trúng độc, mắt nhìn mặt trời lúc kết | 22 |
| Apollo | 14: front, 3/4, back, giáng lâm (tay dang), giương cung, bắn xong, đỡ chắn (aegis), gảy lyre, lyre-ngồi, lùi, quỳ một gối, lên tên dịch bệnh, kết liễu, đứng nói với bé | 8 mặt: tự tin, tập trung, giật mình, đau, giận, nhìn xuống bé, mỉm nhẹ, mắt tiên tri; 4 tay (kéo dây, gảy đàn, cầm tên, chỉ) | 26 |
| Đứa bé | 7: đi lạc cầm đèn pin, giật mình đứng im, chạy ngang, chạy 3/4 xa, nấp sau cột (đứng), ngồi ôm gối, bước ra nắng | 4 mặt: tò mò, sợ, nhẹ nhõm, "…Okay" | 11 |
| Dân/hành hương Delphi (tùy chọn) | 3 dáng silhouette bỏ chạy ở xa (dùng chung 1 sheet) | 0 | 3 |
| Sól + cỗ xe (chỉ lore intro) | 2 (silhouette xe mặt trời bị rượt, 1 cận) | 0 | 2 |
| Hati | Chỉ nhắc trong lời dẫn, KHÔNG vẽ (tránh thêm nhân vật) | | 0 |

## 2. Nền, đạo cụ, FX

| Hạng mục | Chi tiết | Cel |
|---|---|---|
| Nền Delphi (chiến trường chính) | 3 lớp: trời (xa), đền + cột (giữa), cột đổ + bậc đá (gần, có khe cho bé nấp). Trời 3 biến thể (hoàng hôn, nhật thực, bình minh) vẽ riêng để khỏi ép bằng bộ lọc | 9 |
| Chỗ nấp của bé | 2 góc (rộng + cận cột đổ) | 2 |
| Járnviðr (intro Sköll) | rừng sắt xa + giữa + gần | 3 |
| Olympus (intro Apollo) | đền vàng xa + giữa + gần | 3 |
| Địa hình monster trồi (spire/monolith) | gai sắt 3 cỡ, vỡ nền | 3 |
| Đạo cụ cel | cung bạc, lyre vàng, mũi tên dịch bệnh (lục-vàng), đèn pin, vòng nguyệt quế, đĩa mặt trời, đĩa nhật thực | 7 |
| FX | Làm bằng code/engine hiện có (beam, orbs, pillar, slash, eclipse, glint); chỉ vẽ 2–3 cel "impact burst" làm sprite | 3 |

## 3. Chiến lược tái dùng (đưa số ảnh xuống)
- **Contact sheet**: mỗi lần gọi sinh 6–9 tư thế của MỘT nhân vật trên một tấm (cùng ngữ cảnh nên đồng nhất hơn gọi lẻ), rồi cắt bằng code. Đây là cách duy nhất để ngân sách credit/API khả thi.
- **Pose library + thay mặt**: thân dùng lại nhiều lần, chỉ thay lớp mặt/hàm/mắt (head-swap layer). Mặt riêng cắt từ sheet biểu cảm. Dự kiến 1 thân dùng 4–6 shot.
- **Cận tay/mắt/hàm thay toàn thân**: các cú "khoe sức mạnh" 2–4 cảnh chỉ cần 1 toàn thân + 2 cận (rẻ hơn 4 toàn thân).
- **Flip có điều kiện**: lật ngang được cho Sköll, mây, cột, gai sắt, bé. KHÔNG lật Apollo khi lộ cung/lyre (đối xứng tay trái/phải sai) và không lật cảnh có chữ. Ghi cờ `flip_ok` trong sổ cel.
- **Nền 3 lớp + parallax code**: một nền dựng được 6–10 shot bằng cắt khung, dolly, đổi lớp. Biến thể thời gian = phủ lớp màu + lớp trời riêng.
- **Silhouette/ngược sáng** cho cảnh nhật thực: nhân vật đen tuyền dùng lại cel gốc, đổi màu bằng code (miễn phí).
- **FX bằng engine** thay cho vẽ.
- Sổ cel (cel ledger): mỗi shot ghi cel id, flip, crop, lần dùng; mục tiêu mỗi cel dùng ≥ 3 lần, không dùng liên tiếp quá 2 shot cùng khung.

## 4. Ba mức

| Mức | Tổng cel | Thành phần | Dùng lại / nhàm | Phù hợp |
|---|---|---|---|---|
| Tối thiểu | ~75 | Sköll 12, Apollo 14, bé 6, đạo cụ 5, nền 14, FX 2, biểu cảm gộp | mỗi cel dùng ~1.7–2 lần cho 120 shot; dễ lặp, phải che bằng cắt cận, FX, zoom chậm | thử nghiệm, bản lai code vẽ |
| Vừa (khuyến nghị) | ~140 | cast ~64 + dân/Sól 5 + nền 20 + đạo cụ/FX 10 + dự phòng sửa lỗi ~15 (≈20% tái sinh) | dùng ~3 lần/cel, đủ nhịp 8–10 phút | bản chính |
| Đầy đủ | ~230 | + mỗi sức mạnh có 3–4 key pose riêng, nhiều biểu cảm chuyển tiếp, nền nhiều góc | ~1.9 lần/cel, rất đa dạng | chất lượng cao, tốn nhất |

Ước chi phí (tham chiếu): 170 credit ≈ 9 ảnh nên không đủ ngay cả mức tối thiểu; mức vừa cần ~25–30 lần gọi nếu dùng contact sheet 6 tư thế/ảnh, và thêm 20–30% tái sinh do lỗi.

## 5. Rủi ro
- **Nhất quán danh tính** giữa các lần sinh: Sköll (kích thước, mắt, sẹo) và Apollo (tóc, áo) dễ trôi. Đối sách: ảnh tham chiếu turnaround đã duyệt đính kèm MỖI lần gọi, khóa palette hex, so cặp với bảng B8 ("cast/style board") trước khi chạy hàng loạt.
- **Quadruped** ít có trong ảnh mẫu B8 (chỉ người); tay/chân sói và hàm cần bản thử riêng trước.
- **Tay Apollo** (lyre, cung) hay lỗi bàn tay/ngón; phải vẽ tay cận riêng (mẫu 05–08 trong bảng B8).
- **Tông sáng của B8 vs kinh dị**: đổi palette/ánh sáng, nhưng dễ lệch giữa sheet sáng và sheet tối. Mỗi biến thể thời gian nên sinh cùng phiên.
- **Cắt từ sheet** làm mép cel rách/không đủ nền trong; yêu cầu nền phẳng đồng màu để cắt sạch.
- **Lật và chuyển lớp** làm lộ lệch ánh sáng (bóng cùng phía); cần cờ flip và kiểm tra sau.
- **Không chắc**: ngân sách API (chủ kênh chưa chốt), chất lượng sói trong style B8, và liệu 120 shot có cần nhiều hơn 140 cel khi người xem quen với nhịp YouTube dài (có thể cần mức "đầy đủ" cho đoạn trận cao trào).
