# QC-ANIM · Tập #009: Dullahan vs Church Grim (Christmas Midnight Mass)

## Thông số kỹ thuật
- **Video chính**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim.mp4` (1080×1920, 30 FPS, 36 MB, **130.13 s**)
- **Web preview**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim.mp4` (540×960, 8.0 MB < 15 MB)
- **Contact sheet**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim-sheet.jpg`
- **Thumbnail**: `episodes/dullahan-vs-church-grim/thumbnail.jpg` (1011 KB, dọc 9:16)
- **Âm thanh**: `audio-anim/mix-test.mp3` (**−14 LUFS**, 130.13 s, 320 từ, hard-cut nhạc ở 119.05 s, bass drop ở 96.13 s)

## Kiểm tra tự động
- `node tools/anim/render.js --timeline episodes/dullahan-vs-church-grim/anim/timeline.json --check` → **`180-RULE OK`**
- `node tools/anim/validate.js episodes/dullahan-vs-church-grim/anim/timeline.json --script episodes/dullahan-vs-church-grim/script-anim.md` → **`0 FAIL · 2 WARN · 26 PASS`**
  - `WARN shots longer than 3.2 s at 9.5, 18.8` (giới hạn intro 2 nhân vật, chấp nhận được)
  - `WARN story fx missing: beam` (đã dùng `beam-clash` ở cao trào 92–101 s)

## Kiểm tra Cổng 3 (trên contact sheet 20 khung)
- Không ảnh tĩnh, không thanh HP, không ROUND, phụ đề động không che mặt.
- Trục 180° giữ vững: Dullahan TRÁI, Church Grim PHẢI.
- Split-Roll 3 nhịp (`lock L`, `lock R`, `VS` + `WHO WINS? COMMENT`) rõ nét; `pillar` intro không che mặt.
- Bé chạy ra khỏi khung ở `kidFlee`, ẩn suốt 1v1, chỉ xuất hiện ở insert ném đồng xu vàng (B6) và hậu trận.
- CTA kết `CAN ONE GRIM STOP THE DEATH COACH?` (size 48) nằm gọn trong khung 1080px, không tràn mép.

## Tài nguyên ngoài
- Không dùng ảnh/nhạc ngoài có bản quyền; toàn bộ nhân vật & background dựng bằng vector engine (`rigs.js`, `stage.js`), âm thanh tổng hợp bằng `edge-tts` + `numpy`/`ffmpeg`.
