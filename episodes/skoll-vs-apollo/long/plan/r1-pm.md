# r1-pm: Quy trình sản xuất bản LONG Sköll vs Apollo

## 1. Nguyên tắc
- Tiền sinh ảnh là nút cổ chai (170 cr ≈ 9 ảnh). Mọi việc đẩy sang "chắc chắn trước, đắt sau": viết/ghi sổ cảnh/code rẻ làm trước, sinh ảnh chỉ sau khi chủ kênh duyệt.
- Chủ kênh chỉ duyệt 4 điểm, còn lại Boss tự duyệt.

## 2. Các cổng (G0–G7)
- **G0 Quyết định nguồn vẽ** (chủ kênh): chọn (a) API key Gemini / (c) lai / (d) nạp credit. Chưa chốt thì chưa vào G4. Khuyến nghị (c) lai.
- **G1 Research** (Boss): tái dùng `01-research*.md` của Short; chỉ bổ sung nguồn cho các đoạn mở rộng. Rẻ, gần như miễn phí.
- **G2 Kịch bản + shot ledger** (Boss, chấm thang 10 điểm riêng cho long): 8–10 phút, ~110–140 cảnh dài hơn (~4–5 s/cảnh), 3–4 hồi, luật long riêng (không áp 70–85 cảnh/Short, vẫn cấm HP/ROUND, không máu, bé an toàn).
- **G3 Proposal board + cast/style board** (**chủ kênh duyệt #1**): kèm style test (xem mục 4).
- **G4 Keyposes** (Boss duyệt từng lô; **chủ kênh duyệt #2** ở bộ nhân vật chủ chốt: Sköll, Apollo, bé): turnaround Front/3-4/Back + biểu cảm.
- **G5 Preview 20 s** (**chủ kênh duyệt #3**): đây chính là lát cắt dọc đã mở rộng.
- **G6 Render hàng loạt**: Boss duyệt contact sheet theo từng hồi; check 180-RULE, validate, LUFS −14, phụ đề không đè mặt (3 cổng cũ gộp vào đây).
- **G7 Chốt**: thumbnail/tiêu đề, commit; **chủ kênh xem bản cuối #4**.

## 3. Ai làm gì
- **Boss (Opus)**: brief long, luật long, duyệt G1–G7, quản chi phí, chuyển cổng.
- **scout (Haiku)**: ghi chú tái dùng, gom ảnh tham chiếu B8, kiểm giấy phép nhạc/SFX; kiểm tra cảnh tả nền Delphi/Fenrir.
- **writer (Sonnet)**: kịch bản dài tiếng Anh + shot ledger (khung cảnh, camera có đích/điểm dừng, danh sách cel cần vẽ, ghi chú tái dùng cel).
- **producer (Sonnet)**: âm thanh (edge-tts), timeline, camera, ghép, QC, render FFmpeg.
- **Vai mới đề xuất: `illustrator` (Sonnet)** — có, nên tạo. Lý do: viết prompt cel (anchor phong cách + anchor danh tính + tư thế), gọi API, quản lý `b8_style_lock`, đặt tên/phiên bản/ngân sách từng ảnh, loại ảnh lỗi trước khi Boss xem. Producer đã quá tải nếu kiêm. Illustrator KHÔNG tự duyệt.

## 4. Lát cắt dọc (vertical slice) 20–30 s
Chọn đoạn khó nhất và đại diện nhất: Sköll nuốt mặt trời + Apollo bắn cung + bé nấp (≈ 8–10 cảnh). Kiểm chứng đủ cả chuỗi: nhân vật nhất quán, nền nhiều lớp, camera có đích, FX (beam, eclipse) đặt lên cel, lồng tiếng, nhịp. Cho phép lỗi → ra quyết định (a/b/c) dựa trên chất lượng thật, không đoán.
Chi phí: ≈ 6–9 cel + 2 nền ≈ trong 170 cr nếu dùng Nano Banana (chỉ đủ ~9 ảnh) — nên ưu tiên G0 chốt API key trước.

## 5. Thứ tự và song song
1. Brief + luật long + G0 (Boss, ½ ngày).
2. Song song: writer (kịch bản) ‖ scout (tham chiếu/nhạc) ‖ illustrator (cast/style board, chưa tốn phí: chỉ nháp prompt).
3. G2 → G3 → style test (≤ 6 ảnh).
4. G4 keyposes toàn bộ; song song producer làm âm thanh + camera timeline bằng placeholder xám.
5. G5 preview 20 s (lát cắt dọc).
6. Render hàng loạt theo hồi (3–4 hồi chạy song song được).
7. Ghép, mix, QC, G7.

## 6. Kiểm soát chi phí
- Ngân sách cel: ước 100–200 cel + 30–60 nền; tái dùng cel (cùng tư thế khác góc cắt, parallax, flip, crop) giảm còn ~60–100 ảnh mới.
- Mốc: (M1) sau style test: chi ≤ 15% ngân sách; (M2) sau keyposes: ≤ 35%; (M3) sau preview: ≤ 45%; còn lại cho render + sửa. Vượt mốc → dừng, Boss báo chủ kênh.
- Mỗi ảnh có sổ ghi (prompt, model, cr, kết quả); tối đa 2 lần sinh lại/ảnh.
- Boss không tự gọi API; chỉ illustrator, và chỉ ngay sau lệnh Boss.

## 7. Ước tổng số phiên/việc
- Boss: ~8 phiên duyệt (G1–G7 + thay đổi). writer: 3–4 (kịch bản + 2 vòng sửa). scout: 2. illustrator: 6–8 (board, keyposes, nền, bổ sung). producer: 6–8 (âm thanh, timeline, preview, 3–4 hồi, QC). Tổng ≈ 25–30 phiên agent, ~15–20 lệnh Boss ra.

## 8. Rủi ro / điều không chắc
- Chất lượng thuần code chỉ 40–50% B8: nếu G0 chọn (b) thì đừng hứa style B8 thật.
- Nhất quán nhân vật qua 100+ ảnh (Sköll chó sói khổng lồ khó giữ đồng nhất) là rủi ro số 1; chưa chắc API nhận ảnh tham chiếu ổn định.
- Gemini key có thể bị giới hạn tốc độ/lọc nội dung (hình quái vật + bé).
- Nhịp 8–10 phút: giữ chân cần hồi kịch tính; chưa có dữ liệu playbook cho long — writer cần luật riêng.
- Style B8 sáng ấm vs kinh dị: cần chủ kênh chốt mức tối ở G3.
- Chưa rõ tỷ giá cr thật và thời gian chờ nạp thêm.
