# r2-b8purist: giữ chuẩn B8-dark

## A. Chỗ r1 phản bội B8
1. **r1-camera §6 ("giữ rig SVG cho trận, B8 cho lore")**: trộn hai họ nét (viền vector đều, tô phẳng vs viền nâu + texture sơn). Cùng một cuộc đấu mà đổi họ giữa chừng là lỗi nặng nhất. Phản đối. B8 cấm "ghép cứng bằng code" và nhân vật khớp xương thay cho tư thế vẽ nguyên.
2. **r1-tech §1 (FX render từ `tools/anim` rồi overlay)**: beam/orbs SVG sạch, gradient mượt sẽ "nổi" trên cel sơn. Chỉ nhận nếu SVG chỉ là *khung vị trí/mask*, còn thân FX là sprite cel vẽ (r1-art §4 đúng, r1-cast §2 "2–3 sprite" quá ít). Cấm glow/blur nặng.
3. **r1-camera §2: ~100 shot trận, cụm 1.2–1.8 s**: trái "tiếp cận → chạm → kết quả → phản ứng, máy có đích và dừng". Mỗi đòn cần 3–4 pose; 1.2 s không đủ đọc. Đồng thời lệch r1-story (105–125 shot), r1-cast/pm (110–130), r1-camera (158). Đề xuất khóa **~115 shot**, trận 2.5–4 s/shot, cụm nhanh ≤ 4 shot liên tiếp.
4. **r1-cast §3 (head-swap, cắt một cel thành nhiều khung, mỗi cel dùng ≥3 lần, silhouette tô lại)**: B8 nói rõ "không lấy một ảnh cắt thành nhiều shot", cảnh báo thân đầu chắp ghép. Chỉ chấp nhận: cùng cel ở khung *khác nghĩa* (tín hiệu, góc, thông tin mới), không liền nhau; swap mặt phải kiểm tỉ lệ đầu–thân.
5. **r1-art §1 ("Pantheon cho cảnh xa/đám đông")**: B8 yêu cầu cả cast cùng một họ nét. Mặt nạ trắng + tay que đen là gói riêng. Bỏ; đám đông dùng họ Midas thu nhỏ.
6. **r1-art §2 (đáy #14101A, nhật thực toàn phần #1B1228, đá #3A2F44)** và r1-story C4–C6 gần như toàn tối: B8 yêu cầu ánh sáng có hướng, vật liệu/texture đọc được, không dựa grade một màu. Rủi ro mất "cel ấm". Cần luật độ sáng, xem mục B.
7. **r1-camera impact B&W, whip, speed ramp, r1-tech "rung/dutch bằng ffmpeg"**: B8 chỉ có zoom/pan có đích. Chấp nhận như *dấu câu dựng* (≤ 8 impact, ≤ 12 whip), không đè cả cel; dutch bỏ (chưa có, dễ vỡ mép cel).
8. **r1-cast: quadruped Sköll** không có trong gói tham chiếu; bắt buộc thêm bảng "hàm/mắt/chân trước" thay cho bảng tay-cổ tay (tay chỉ Apollo, bé).

## B. B8 quá cứng với kênh này, nên nới
- Bảng màu ấm/sáng: cho phép tối, miễn có hướng sáng và mảng giữa.
- 20 s thử nghiệm mỗi đoạn: gộp thành 1 preview 20 s cho cả phim (r1-pm đúng).
- "Mỗi cắt = thông tin mới": hook 0–4 s và đòn kết liễu được cắt theo nhịp.
- "Không code kéo tay": cho phép code *chuyển động nhỏ* trên cel (thở, rung 2–4 px, flicker đèn pin).

## C. Danh sách đề xuất cho B8-dark

**GIỮ BẮT BUỘC**
- Viền nâu đậm cho mọi thứ (Sköll dày ~1.5x), cel theo nhóm + texture sơn, mặt biểu cảm, tay gọn cổ tay hẹp, một họ nét cho cả cast.
- Tư thế vẽ nguyên; mỗi đòn có tư thế riêng, không lấy cùng cel làm mọi shot.
- Nền 3 lớp, ánh sáng có hướng, FX là cel có viền nâu.
- Camera có đích, dừng ≥ 0.4 s, chỉ push ≤ ~1.15x trên cel tĩnh.
- Cast/style board có Sköll + Apollo + bé đứng cạnh nhau, duyệt trước khi sinh hàng loạt; mỗi lần sinh kèm ảnh tham chiếu.
- Đo thị giác thật bằng contact sheet, không tin hash.

**ĐƯỢC NỚI**
- Bóng tím chàm/đỏ nhật thực; nền xa tối, nhưng **gương mặt + silhouette nhân vật luôn có mảng sáng ≥ ~40% độ sáng**, 3 pha nền vẽ riêng.
- Impact frame, whip, speed ramp, rung ngắn (dấu câu dựng).
- Hạt/sương/lửa bằng code nhỏ, viền nâu, độ mờ thấp; đổi vai cel (flip Sköll/bé/cột).
- Cụm 3–4 shot 1.5–2 s ở đòn quyết định.

**CẤM**
- Rig SVG khớp xương làm nhân vật; đổi họ nét giữa lore và trận.
- Glow/blur bloom; gradient FX không viền; filter tối phủ toàn cảnh thay vì nền vẽ.
- Pantheon mặt nạ trắng; đen thuần ngoài Impact Frame.
- Zoom > ~1.2x trên cel tĩnh; cắt một cel thành nhiều shot liền nhau.
- Che lỗi pose/tay bằng FX, tối hoặc rung.
