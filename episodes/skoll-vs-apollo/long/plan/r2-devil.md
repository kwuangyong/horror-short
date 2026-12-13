# r2-devil: phản biện đối lập — có nên làm long 8–10 phút bằng B8?

## Kết luận ngắn
Không nên cam kết "9 phút toàn B8". Mọi r1 đều viết "nếu có key thì…", nhưng không file nào hỏi ngược: **nếu vertical slice thất bại thì cả kế hoạch rỗng**. Đề xuất: slice trước, quyết sau, mục tiêu mặc định 5–6 phút, B8 chỉ cho lore/kể chuyện, SVG engine giữ cho trận.

## 5 giả định yếu nhất

1. **"Có key Gemini là giải được" (r1-budget, r1-pm G0).** Cả kế hoạch treo vào một quyết định chủ kênh chưa đưa ra, giá "?" và tỉ lệ hỏng 40% là bịa chưa đo. Cái giá nếu sai: dừng ở G4, đã tốn writer + audio + board mà không có hình. Sửa: G0 phải xong TRƯỚC khi writer viết bản 9 phút.

2. **Whole-cel làm được cảnh đánh nhau (r1-camera, r1-cast).** r1-camera tự thừa nhận: đòn = đổi pose, ~100 shot trận 1.2–1.8 s, và "không chắc đủ cel". r1-cast tính 140 cel nhưng chỉ ~64 là nhân vật; 100 shot trận mà 3 lần tái dùng/cel nghĩa là người xem thấy cùng một tư thế Sköll 3 lần trong 1 phút, đúng nhược điểm "slideshow". Cái giá: trận (50% phim, theo r1-youtube) trông rẻ hơn cả Short SVG hiện có. Sửa: **trận giữ rig SVG** (đã chạy, nhất quán tuyệt đối, beam/orbs/eclipse có sẵn), tô lại màu/viền B8 bằng filter + nền B8; B8-cel chỉ cho lore-pause, hook, kết lửng.

3. **Ba con số shot mâu thuẫn, chưa ai hòa giải.** r1-story 105–125 shot, r1-cast 110–130, r1-camera ~158, r1-pm 110–140. Chênh 40% = chênh 50+ cel và nhiều tiền, lịch. Cái giá: ngân sách và lịch của r1-budget/r1-pm tính trên số sai. Sửa: chốt một số từ shot ledger của slice, không phải từ ước lượng.

4. **Nhất quán Sköll/Apollo qua >100 ảnh (r1-art, r1-cast, r1-tech).** Ai cũng đánh dấu "rủi ro số 1" nhưng không ai đặt ngưỡng dừng. Sói 4 chân gần như chưa có trong bảng B8; tay Apollo (lyre, cung) hay lỗi. Cái giá: phát hiện ở cel thứ 60 thì 60 cel đã vứt. Sửa: ngưỡng dừng cụ thể ở slice (xem dưới).

5. **Retention 9 phút và tiền đề "B8 + cứ dài" (r1-youtube, r1-story).** r1-youtube tự dẫn Tubefilter 08/2026: thời lượng xem long giảm; không có số kênh nào. r1-story thừa nhận lore-pause C2 55 s là điểm rớt. Cái giá: đổ 200 cel vào 9 phút mà APV 25% thì 5 phút đầu đã đủ để rớt. Ngoài ra r1-tech cần B8 nhận alpha FX, rung, whip, speed-ramp: **cả bốn đều "chưa xác minh"**, mà Sakuga là DNA kênh.

## Ba phương án thay thế
- **A. Slice trước (khuyến nghị).** 20–30 s: nuốt mặt trời + Apollo bắn + bé nấp, ~9 ảnh. Đo trước khi viết 9 phút.
- **B. B8-lite 5–6 phút:** hook + 2 lore-pause B8 (~60 s mỗi bên) + trận SVG ~2.5 phút + kết lửng B8. ~50–70 cel. Không đủ 8 phút mid-roll, nhưng r1-youtube vốn đã chừa "bản 6–7 phút" làm dự phòng, và mid-roll tay ở 8 phút chỉ là phần thưởng, không phải mục tiêu.
- **C. Full 9 phút** chỉ nếu slice vượt ngưỡng + chủ kênh cấp key.

## Ngưỡng dừng cụ thể cho slice
- Dùng được ≥ 55% ảnh (r1-budget đã đề), **và** 3 góc khác nhau của Sköll nhận ra là cùng một con, **và** FX SVG đặt lên cel không lộ "dán". Dưới 30% hoặc lệch danh tính: chuyển B hoặc (b) thuần code.
- Đo benchmark render Pillow 1080p thật (r1-tech) và thử alpha overlay, trước khi hứa lịch.

## Điều chỉnh khác
- Hoãn viết kịch bản 1.050 từ (r1-story) đến sau slice; chỉ viết dàn ý chương.
- Giữ 1 illustrator, nhưng khóa ngân sách 170 cr cho slice, cấm sinh hàng loạt đến khi G0 chốt.
