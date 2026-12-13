# Sköll vs Apollo LONG · Đợt 1

Đã làm 10 tấm theo danh sách chi tiết (tiêu đề ghi 9, có thêm B8b). Sửa A1, A3, A4. Giữ nguyên A2 đã duyệt. 7 sheet B5–B8, B8b, C9, C10 cho 42 cel PNG RGBA. Chưa dựng shot. Không thiếu tệp.

Ba bản đầu không dùng được nguyên trạng. A4 sai tỉ lệ nên dàn lại từ các góc đã vẽ, sói cao 2,5 lần Apollo và bé ngang ngực. B6 bị dính tia sáng và B8b dính mặt trời, đã sinh lại mỗi tấm một lần. Không còn tấm phải loại.

Đã kiểm bố cục và alpha trên nền sáng. Cel được phóng từ ô khoảng 500 px lên cạnh dài 2048 px gồm lề trong suốt. B8b-4 đến B8b-6 là minh họa có cảnh theo prompt. B7 có khói và nét chuyển động vẽ sẵn. C10-5 có đầu tên hơi ngả vàng.

## Lưu ý khi dựng

Tên và thứ tự theo IMAGE-PROMPTS-FULL. Ledger chưa đồng bộ, cần đối chiếu hành động trước khi ghép. Ví dụ shot 1 cần B6-6 (há hàm phun tia), B7-5 là quỵ gối. Shot 2–3 cần C10-2 (vừa thả tên), C9-4 là giơ khiên. Giữ nguyên ledger ngoài codex.

## Đợt 2 · 2026-12-13

Đã đối chiếu REVIEW-B và giữ nguyên A1/A2/A3. 9 nhóm, 14 sheet nguồn, 52 cel, 0 shot. Không thiếu mã, không có tấm bị loại sau khi sửa.

| Nhóm | Số cel | Ghi chú |
|---|---:|---|
| C11 | 8 | a–d, mỗi sheet 2 đầu |
| C12 | 4 | a–b, mỗi sheet 2 ô tay |
| C13 | 4 | Ô 1 kèm bóng tối và ô 4 kèm nhật thực theo prompt |
| D14 | 6 | Cột Hy Lạp có rãnh. Để hậu kỳ thêm tia đèn |
| D15 | 5 | Ô cuối là bé gật đầu |
| F27 | 7 | a gồm 1–4, b gồm 5–7 |
| G28–G30 | 18 | Mỗi nhóm 6 cel. Các biến thể trong cùng ô giữ chung một PNG |

C11/C12 sinh ở 1774 × 887 px, 887 px mỗi ô trước cắt. Chi tiết vẽ có cạnh dài 710–839 px trước khi phóng. Đã kiểm 52 PNG RGBA cạnh dài 2048 px, lề alpha ít nhất 16 px và xem trên nền sáng. Màu lục của tên dịch bệnh theo bảng màu tham chiếu, có sắc độ do cel shading.

4 sheet sinh lại một lần mỗi tấm. C12a lấy sát bàn tay hơn, D14 bỏ quầng đèn, F27a chỉnh màu tên và khói, G30 tách đàn khỏi vòng nhạc và đổi hướng tên sang trái. Chưa làm Đợt 3.

## Đợt 3 · 2026-12-13

Đã đọc REVIEW-C. Bàn giao đủ 11 nền riêng E16–E26, 0 ảnh thiếu, 0 shot. Mỗi lượt vẽ một khung 1672 × 941 px (kích thước gốc công cụ trả về), sau đó đưa về 2752 × 1536 px bằng Lanczos. Đã mở kiểm tra cả 11 PNG.

- E16–E19 dùng chung góc nhìn. Dùng E16 làm tham chiếu, đối chiếu biên địa hình ở vùng dưới khung. Căn E18 và E19 sang phải 2 px đầu ra. Không phát hiện dịch chuyển tổng thể ở bước kiểm 3 px. Nét cọ và sắc độ từng sườn núi có thể khác nhẹ khi chuyển pha.
- E20 và E21 tách nền xám thành RGBA, giữ nguyên khung. Đã kiểm alpha và ghép thử theo thứ tự E16 → E20 → E21. Chín ảnh còn lại là RGB.
- E25 dùng biểu tượng hàm răng, dấu vó và bánh xe mặt trời dệt trên thảm để giữ yêu cầu không nhân vật.
- 3 bản đầu bị loại, mỗi nền sinh lại một lần. E23 bỏ cột đền trong Rừng Sắt, E24 bỏ nhật thực trên Olympus, E26 tăng kích thước gai sắt và đá vỡ. Không còn ảnh phải loại.

## Đợt 4 · Bổ sung

Đủ 6 cel RGBA H31-1…4 và H32-1…2, 6 nền RGB E33…E38, 0 shot. Lưu thêm hai sheet gốc trong sheets/. Đã kiểm tra kích thước, kênh alpha và xem cel trên nền sáng. Không thiếu ảnh.

- H31 tham chiếu A1/A2/A3 đã khóa, H32 theo A2. Sheet gốc 1254 × 1254 và 1774 × 887 px. Cel sau tách có cạnh dài 2048 px tính cả lề. H31-2 là insert cận, nên đặt mép hình trên và phải sát biên khung. H32-1 giữ mảng đá tím nhạt để phân biệt với bóng Python.
- Nền vẽ riêng, tham chiếu màu E16/E18/E20. E33 dùng bóng mây theo dáng A1. Ảnh gốc E33 1671 × 941, E34–E38 1672 × 941, xuất Lanczos 2752 × 1536 px.
- Đã tạo lại H31 một lần để sửa hướng Apollo, H32 hai lần để sửa bóng vàng và làm rõ đá Delphi, E33 một lần để đổi đĩa đen thành mặt trời đỏ. Không còn ảnh phải loại.
