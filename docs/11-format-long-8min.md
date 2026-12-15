# 11 · Format dài ~8 phút (6–10 phút): bổ sung cho docs/07

Chỉ áp dụng cho bản **"long 8 phút"** của một tập (hiện: `episodes/apep-vs-thor-long/script-8min.md`). Bản chuẩn 120–150 s vẫn theo docs/07. Mọi luật docs/07, 08, 09, 10 giữ nguyên (180°, bé chạy đi nấp, không máu, sức mạnh có nguồn, "(story)", cú lửng...), trừ các số liệu dưới đây.

| Mục | Bản 120–150 s | Bản 8 phút |
|---|---|---|
| Thời lượng | 120–150 s | **450–510 s** (chấp nhận 360–600 s) |
| Số cảnh | 70–85 | **170–210** (~2.3–2.8 s/cảnh, có nhịp thở) |
| Lời dẫn + thoại | ~290–360 từ | **~1000–1200 từ** (~2.4 từ/s), mỗi câu ≤ 1 từ khóa `*...*` |
| Cấu trúc | 1 mạch | **8 chương**, mỗi chương có 1 cú đảo; re-hook mỗi 15–20 s (docs/10 B.5) |
| Sức mạnh | ≥ 4–5/bên | **≥ 6/bên**, mỗi sức mạnh có chuỗi 2–4 cảnh; **mọi sức mạnh trong bảng nguồn đều có cảnh** (không chỉ nhắc trong thoại) |
| Beam-clash | 1–2 | **3** (hòa, đẩy lùi, đảo chiều) |
| Flashback | không | **được phép 2–3 đoạn ngắn (8–15 s)** dựng bằng tông màu khác, dùng để thể hiện lore (vd. thuyền Ra bị tập kích, câu rắn Jörmungandr); không tính vào số lần "chạy ra khỏi khung" của bé |
| Bé | chạy ra, ẩn suốt 1v1 | Như cũ; được cắt về chỗ nấp **tối đa 4 lần** (mỗi lần ≤ 3 s) |
| Kết lửng | ~10–15 s | ~15–20 s, vẫn 3 nhịp |
| Nhạc | 125 BPM một mạch | 125 BPM, chia theo chương; **mỗi chương đổi tầng nhạc** (drone → trống → dồn dập → tắt); bass drop mỗi beam-clash |
| Validator | `validate.js` | Cần nới ngưỡng thời lượng/số cảnh (`--long`) trước khi dựng; chưa có thì producer thêm cờ rồi báo Boss |

## Gợi ý 8 chương (khớp `image-set-8min-codex.md`)
1. Hook + 2 intro + VS (0–40 s) · 2. Mở truyện và bối cảnh, có flashback thuyền Ra bị Apep tập kích (40–90 s) · 3. Thor chắn đòn, bé chạy đi nấp (90–130 s) · 4. Nhịp 1 thăm dò, có flashback Thor câu Jörmungandr (130–210 s) · 5. Nhịp 2 leo thang, beam-clash 1 (210–290 s) · 6. Nhịp 3 lật kèo, nọc, biến cố B2 (290–370 s) · 7. Nhịp 4 đòn quyết định, beam-clash 2 và 3 (370–430 s) · 8. Hậu trận + cú lửng (430–480 s).

## Chế độ YouTube 16:9 dùng ảnh Codex (ngoại lệ có người dùng duyệt)
- Người dùng đã duyệt: tập dài 16:9 (1920×1080) dùng **ảnh Codex làm cảnh chính**, chuyển động bằng camera (pan/zoom/parallax, whip-pan, flash trắng, đảo màu), thay cho rig SVG. Ngoại lệ này chỉ áp cho định dạng long 16:9, không áp cho Shorts 9:16.
- Ảnh đặt ở `episodes/<slug>/art/` (JPG/PNG ≤ 1920×1080), tên theo mã trong `image-set-8min-codex.md` (A01, B01, C01, D01…). Âm thanh và kịch bản dùng lại bản 8 phút.
- Lưu ý repo: không commit file > 90 MB (GitHub từ chối > 100 MB). mp4 đầy đủ đưa ra ngoài git.
