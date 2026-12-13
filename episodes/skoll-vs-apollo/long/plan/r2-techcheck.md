# r2-techcheck: kiểm khả thi kỹ thuật (phản biện r1-tech, r1-camera, r1-audio)

Đã đọc mã thật: `skills/directing-stickman-videos/scripts/b8_scene.py` (513 dòng; thư mục `scripts/` nằm dưới `skills/directing-stickman-videos/`, không ở gốc repo như r1-tech ghi). Chưa chạy gì; mọi số thời gian là suy luận từ mã.

## 1. Những điều r1-tech "chưa xác minh" nay đã rõ
- **Rung camera, whip, speed-ramp, dutch: KHÔNG có.** Camera chỉ là nội suy smoothstep tuyến tính `[tx,ty,zoom]` từ start đến end (có `stop_at`), không xoay, không blur. Whip = camera 0.2 s + blur phải thêm ở ffmpeg. Rung có thể giả bằng keyframe x/y từng layer (khoá tăng nghiêm ngặt, nội suy smoothstep) nhưng rất cồng kềnh; nên rung/dutch/whip-blur/ramp làm bằng ffmpeg trên video chương. `b6_b8_youtube_stage_engine.py` có nhắc "whip-pan 180° shutter blend" nhưng đó là thư viện hàm tự dựng cho mẫu YouTube, không nằm trong `render()`.
- **Không nhận chuỗi alpha/WebM làm layer.** `kind` chỉ gồm background/cel/prop/mask; mỗi asset là MỘT ảnh qua `Image.open`. FX phải ghép bằng ffmpeg overlay (r1-tech đúng hướng, nay là bắt buộc, không phải "an toàn nhất").
- **Chỉ cắt cứng.** Shot phải liền kề không hở/chồng; không có crossfade/match-cut trong runtime (chỉ opacity keyframe trong shot). Match cut/dissolve = ffmpeg `xfade` giữa chương hoặc dựng thêm layer.
- **Ràng buộc validator mà r1-camera chưa tính:** mỗi shot cần >= 2 layer VÀ >= 2 picture asset độc lập, trường `scene/framing/information_change`, và hoặc có thay đổi cục bộ (state/keyframe) hoặc phải ghi `hold_reason`. ECU mắt một ảnh duy nhất sẽ bị từ chối -> luôn cần thêm layer (hạt, sương, viền).
- **Độ phân giải:** plan bất kỳ 16..8192; `render` ép 8-bit rgb24 -> libx264 crf18 yuv420p, không có tuỳ chọn màu/10-bit/alpha. 1080p30 dễ; 1440p chỉ qua `width/height` đúng tỉ lệ (LANCZOS resize ở cuối nếu khác plan).
- **Phụ đề burn-in của B8 là một dòng, font phải kèm sha256**; r1-audio muốn hai dòng -> dùng ass của ffmpeg, bỏ `captions` của plan.

## 2. Ước tính render/đĩa: r1-tech đánh giá thấp
- Mỗi frame, mỗi layer: `image.transform(canvas.size, AFFINE, BICUBIC)` toàn khung RGBA rồi `alpha_composite`, cả layer chỉ chiếm góc nhỏ. 1080p RGBA ~ 40–80 ms/layer; shot 5–6 layer -> **0.3–0.6 s/frame** (khoảng r1 giả định), nhưng:
- **Bộ đệm ảnh chỉ 64 MB** (`_asset_loader`). Nền 2752x1536 RGBA = 17 MB, cel 2048² RGBA = 17 MB, nên chứa tối đa ~3 ảnh; shot 6 layer = **giải mã lại PNG 2K mỗi frame** (~60–150 ms/ảnh). Thực tế **~0.8–1.5 s/frame** cho shot nặng. 18.000 frame / 4 tiến trình ~ **1.5–2 giờ** (kịch bản xấu 4 giờ), gấp 2–3 lần r1. Dùng cel crop sát nội dung + hạ cel xuống ~1400 px, hoặc sửa `budget` lên 512 MB (sửa 1 dòng; máy 15 GB RAM, nhưng 4 tiến trình x 512 MB OK).
- `render()` đơn tiến trình, không song song nội bộ; song song = nhiều lệnh `--start/--end` (có sẵn) và validate lại (băm sha256 + `Image.load` toàn bộ asset) ở MỖI lệnh: 200 asset x 5 MB ~ 10–20 s/lần, chấp nhận được.
- Đĩa: r1 ước 3–5 GB hợp lý; riêng frame FX alpha PNG 1 MB/frame là thừa -> render FX thẳng sang ProRes 4444/VP9 alpha (VP9 alpha ffmpeg 6.1 dùng libvpx, cần kiểm có sẵn).

## 3. Ghép FX tools/anim lên cel B8: lệch có thật
- Họ nét khác hẳn: SVG khớp xương = vector, viền đều, màu phẳng; B8 = viền nâu đậm + bóng cel + texture sơn. Beam/orb phát sáng vector đặt lên cel sẽ trông "sticker". Giải pháp: FX render ở 2x rồi hạ xuống, thêm viền nâu, grain/paper-texture chung, `blend=screen`/`addition` cho phần sáng, và **grade chung** (LUT hoặc `eq/curves`) áp lên tổng sau khi ghép, không áp riêng.
- Ánh sáng: cel đã nướng bóng theo hướng sáng ngầm; beam Apollo không chiếu lên cel. Cần rim-light bằng layer cel "glow mask" (kind mask có sẵn cho material) hoặc ít nhất flash toàn khung 2–3 frame.
- Điểm neo FX phải khớp toạ độ cel đã qua camera: B8 không xuất toạ độ chiếu -> cần hàm tự tính `x'=W/2+(x-W/2)*z+tx*depth` (công thức đã có trong mã) cho mỗi frame của FX; nếu không FX sẽ trượt khi camera đẩy. Việc này r1-tech không nhắc.
- Bản FX render cũng phải dùng tool "restart" không cần ảnh tĩnh; luật Short cấm ảnh tĩnh nhưng cel B8 là ảnh tĩnh: xung đột luật kênh cần Boss phân xử rõ cho long.

## 4. r1-audio / r1-camera
- r1-camera: 158 shot với 1.2–1.8 s ở trận = ~100 shot, mỗi shot >= 2 asset độc lập. Nền tái dùng được nhưng cel mới/đòn là nút thắt (đã nêu). Impact frame đảo màu, whip blur, speed ramp: tất cả ffmpeg, cần danh sách cửa sổ thời gian (`enable='between(t,..)'`, `negate`, `setpts`) xuất từ ledger.
- r1-audio: `sidechaincompress` + 2-pass loudnorm ổn; nhưng edge-tts 150 đơn vị qua `speech.platform.bing.com` phải thử host thật qua proxy; Kokoro tải model chưa kiểm host.

## 5. Spike 1 ngày (tối đa 8 giờ, không tốn credit)
1. (30') Môi trường: `python3 -m venv /tmp/b8env && pip install -r requirements-b8.txt`; `python3 scripts/b8_portable.py`/`autopilot.mjs doctor --style B8`.
2. (1h) Tạo plan tay 3 shot 1920x1080 30 fps, tài sản tổng hợp cùng kích thước thật (nền 2752x1536 PNG, cel 2048² RGBA, 6 layer). Chạy `render(... --start 0 --end 10)` bấm giờ; lặp với `budget` 64 MB và 512 MB. Đầu ra: `bench.csv` (s/frame, RSS, kích thước mp4).
3. (1.5h) Whip/rung/ramp/xfade bằng ffmpeg trên mp4 vừa render: một lệnh `filter_complex` mẫu, đo thời gian.
4. (2h) FX: render đoạn beam 3 s từ tools/anim (`render.js --keep-frames`, nền trong suốt) -> VP9/ProRes alpha -> overlay lên mp4 B8 + công thức chiếu camera; đánh giá bằng mắt sheet 6 khung "beam/guardian".
5. (1h) Grade chung (`curves` + grain) trước/sau ghép; chụp so sánh.
6. (1h) Chạy 4 tiến trình song song cho 4 chương 60 s -> tổng thời gian thực.
Đầu ra: `spike/bench.csv`, `spike/fx-overlay-test.mp4`, `spike/sheet.jpg`, 10 dòng kết luận đưa vào PLAN.md.

## 6. Việc cần Boss chốt
Có sửa `b8_scene.py` (cache budget, đa tiến trình) hay giữ nguyên MIT bản gốc; luật "cấm ảnh tĩnh" áp cho long ra sao; gate đo trước khi cam kết lịch.
