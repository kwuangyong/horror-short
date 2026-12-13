# r1-tech: Kiến trúc kỹ thuật bản LONG (CTO)

## 1. Quyết định: LAI, B8 làm xương sống, tools/anim chỉ làm lớp FX
- **Không mở rộng tools/anim để nhận cel** (nó là engine SVG khớp xương, `renderFrame(t)` qua Playwright, ~90 ms/frame ở 1080x1920; thêm cel raster = viết lại stage/shot system, tốn công và trái triết lý "khớp xương" so với "whole-cel").
- **Dùng runtime B8 gốc** (`scripts/b8_scene.py`, Python + Pillow/NumPy/SciPy + ffmpeg): đã có plan JSON (shots, layers, depth-parallax camera `[tx,ty,zoom]`, states, material overlay), render deterministic theo `render(plan, output, start, end, width, height, fps)`, hỗ trợ **render theo khoảng thời gian** (nền cho sửa cục bộ). MIT, không cần API key để chạy.
- **Cầu nối FX**: các đòn beam, nhật thực, pillar, orbs dựng bằng `tools/anim/sakuga.js`, render ra **PNG-sequence/WebM alpha** (Playwright `omitBackground`, nền trong suốt, 1920x1080) rồi đưa vào B8 như một layer `kind: prop` hoặc ghép ở bước ffmpeg `overlay`. Cách an toàn nhất: B8 render chương (nền+cel), FX render riêng, ghép bằng ffmpeg ở bước cuối. Tránh nhúng FX vào plan B8 (phải kiểm xem B8 có nhận chuỗi frame làm layer không: **chưa xác minh**).
- Cảnh kể chuyện = B8 thuần. Cảnh đánh nhau cao trào = B8 cel + lớp FX overlay.

## 2. Định dạng
- **Cel nhân vật**: PNG RGBA, nền trong suốt (hoặc nền chroma trắng/xanh rồi tách bằng script `b6_asset_roles`), **toàn thân một tư thế**, cạnh dài 2048 px, nội dung chiếm >= 80% khung để tiết kiệm; mỗi tư thế đặt tên `char_pose_view_vN.png`, kèm sha256 trong project.json.
- **Nền**: 2752x1536 (chuẩn B8/Nano Banana 2K) JPEG q95 hoặc PNG, để dư biên cho pan/zoom 1.3x.
- **Lớp mỗi cảnh**: nền xa / nền giữa / nền gần-tiền cảnh (mask) / nhân vật / prop / FX overlay / sương-hạt (code) / phụ đề (ffmpeg ass, không nướng vào cel). depth theo B8.
- **Camera**: do B8 (đích + điểm dừng, zoom đều, không biến dạng không đồng đều). Rung, dutch, whip do ffmpeg/bước hậu kỳ nếu B8 không có (chưa chắc).
- **Output**: 1920x1080 30 fps làm chuẩn. 1440p (2560x1440) cho bản cuối nếu cel 2K; 60 fps **không khuyến nghị**: cel là thế vẽ tĩnh, 30 fps đủ mượt, 60 fps gấp đôi thời gian render và dung lượng mà gần như không thêm chất lượng.

## 3. Ước tính (cần đo thật; đây là suy luận, chưa chạy)
- Máy hiện tại: 4 core, 15 GB RAM, đĩa trống ~56 GB.
- Compositing Pillow 1080p nhiều lớp + blur: giả định **0.2–0.6 s/frame/core**. 10 phút x 30 fps = 18.000 frame -> 1–3 giờ trên 1 core; chia 4 tiến trình theo chương ~ **0.5–1 giờ**. 1440p: x1.8. Dự phòng gấp đôi: 2–3 giờ cả phim, cộng FX (tools/anim ~ 70–90 ms/frame x ~3000 frame cảnh đánh = ~5 phút) và encode.
- **Phải đo trước**: chạy `b8 demo` + 1 plan thử 10 giây để lấy số thật trước khi chốt lịch.
- **Dung lượng**: 150–200 cel x 3–6 MB ~ 0.6–1.2 GB; 40–60 nền x 3–8 MB ~ 0.3–0.5 GB; không giữ frame rời (B8 pipe thẳng vào ffmpeg); mỗi chương mp4 crf18 ~ 50–80 MB, bản đủ ~ 0.6 GB; tổng dự án ~ 3–5 GB kể cả bản nháp. Nếu giữ PNG frame FX: 1080p alpha ~ 1 MB/frame, 3000 frame = 3 GB, nên dùng WebM VP9 alpha hoặc ProRes 4444 chương nhỏ.

## 4. Chia chương để sửa cục bộ
- 8–10 chương (~60–75 s mỗi chương), mỗi chương: `plan-chNN.json`, `render --start/--end`, `chNN.mp4` (video câm, không phụ đề), `chNN-fx.webm`.
- Ghép cuối: ffmpeg concat (`-c copy` khi cùng thông số) + overlay FX + mix audio + ass phụ đề. Sửa 1 cảnh = render lại 1 chương (vài phút), không đụng các chương khác.
- Khóa bằng sha256 (cel, plan chương, audio); chỉ render lại chương có hash đổi (Makefile hoặc script `build-long.sh` kiểu `build-anim.sh`, có `--resume`).
- Cắt chương ở điểm cắt cứng (hard cut/fade), không cắt giữa đoạn camera di chuyển.

## 5. QC tự động
- `b8 doctor/validate` (tồn tại sẵn), `check-b8-reference-pack.mjs`, `check-b8-character-contract.mjs`.
- Tự viết (rẻ): ffprobe độ dài == audio, fps/độ phân giải đúng; tổng thời lượng cảnh == plan; phát hiện frame đen/đứng hình (ffmpeg `blackdetect`, `freezedetect`); LUFS (`loudnorm`) mục tiêu -14; phụ đề không đè vùng mặt (so bbox mặt trong plan với ass); contact sheet mỗi chương (`sheet.py`) + frame ở mốc bắt buộc; cel chưa qua `review: accepted` thì chặn render.
- QC thị giác (nhất quán nhân vật qua cảnh) vẫn cần người/Boss, không tự động hóa được.

## 6. Rủi ro và điều không chắc
- **Nguồn cel là nút thắt thật** (170 credit ~ 9 ảnh). Runtime B8 không vẽ; cần API Gemini/nano-banana hoặc cách vẽ khác. Chưa có đường vẽ thay thế đủ chất lượng; code-vẽ chỉ ~40–50%.
- Ngôn ngữ bảng màu B8 sáng/ấm vs kinh dị: cần chuyển bằng prompt và grade, chưa kiểm chứng.
- Chưa xác minh B8 có sẵn: rung camera, whip pan, speed-ramp, nhận chuỗi frame alpha.
- Tốc độ Pillow thật có thể chậm hơn dự kiến (blur/sương nhiều lớp 2K); cần benchmark.
- Nhất quán danh tính nhân vật Sköll/Apollo giữa >100 tư thế phụ thuộc công cụ vẽ nhận ảnh tham chiếu.
- **Giấy phép MIT**: giữ nguyên LICENSE, ghi công "stickman-video-director contributors" trong repo (thư mục `third_party/` + NOTICE) và nên nêu trong mô tả video; tác phẩm tham chiếu @HeyHistorically là phong cách, không sao chép tài sản.
- Bản dọc Short và bản ngang LONG dùng chung kịch bản nhưng KHÔNG dùng chung cel (dựng lại bố cục 16:9).
