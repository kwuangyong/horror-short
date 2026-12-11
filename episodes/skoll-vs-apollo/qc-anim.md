# QC-ANIM · Cổng 3 — Tập #010: Sköll vs Apollo

## 1. Chỉ số kỹ thuật & Kiểm tra tự động
- **Video chính**: `episodes/skoll-vs-apollo/skoll-vs-apollo.mp4` (`1080x1920`, 30 FPS, `142.63 s` = 2m22s, `52 MB`).
- **Web preview (< 15 MB)**: `episodes/skoll-vs-apollo/preview/skoll-vs-apollo.mp4` (`540x960`, `11 MB`).
- **Contact sheet 20 khung (có phụ đề)**: `episodes/skoll-vs-apollo/preview/skoll-vs-apollo-sheet.jpg`.
- **180° Rule (`render.js --check`)**: **`180-RULE OK`** (Sköll luôn TRÁI, Apollo luôn PHẢI).
- **Battle Spin Validator (`validate.js --script`)**: **`0 FAIL · 0 WARN · 28 PASS`**:
  - Không HUD/HP, không ROUND.
  - Thời lượng `142.6 s` (trong 120–150 s), `79` cảnh chính (+1 placeholder split-roll = 80 shots), không cảnh nào > 3.2 s, mọi cảnh đều có `push`/`pan`.
  - Hook `WHO SURVIVES?` + `glitch` tua ngược + 3 Split-Roll instances (`dive L`, `dive R`, `2 emerges`) + `VS` + `WHO WINS? COMMENT`.
  - 2 màn intro ~7 s (`low > cu > ecu > wide`), `pillar` 0.75 s đặt lệch không che mặt.
  - Đủ 5 loại Sakuga FX (`beam`, `beam-clash`, `orbs`, `slash`, `pillar`) + `glint`, `lightning`, `ripple`, `impact`, `sparks`, `dust`; có `cinema` letterbox + `embers` + `whip` pan + Speed Ramp `0.35x` slow-mo + Impact Frame B&W + `crash`-zoom.
  - Bé chạy ra khỏi khung (`kidFlee`), bị ẩn hoàn toàn suốt 1v1 ngoại trừ 1 insert chỗ nấp 2.2 s sau trụ đá đổ (an toàn, không máu).
  - Kịch bản `330` từ (280–360), tối đa 1 `*keyword*`/câu, 3 giọng (`skoll`, `apollo`, `kid`), có cờ `(story)`.
- **Âm thanh**: `mix-test.mp3` (`−15.8 LUFS`, true peak `−0.5 dBTP`; bản pre-limiter `−14.3 LUFS`), trống 125 BPM, hợp âm Đàn Lyre vàng, Bass Drop khớp Impact Frame, tắt phụt hoàn toàn tại `132.01 s` trước đoạn giữ khung kinh dị C8.
- **Kiểm tra không hồi quy `tools/`**: `node tools/anim/demo/sakuga_demo.js && render.js --check` → **`180-RULE OK`**.

## 2. Duyệt trực quan các mốc Cổng 3 (`preview/skoll-vs-apollo-sheet.jpg`)
- [x] Hook `0.8s`: `beam-clash` đỏ-đen vs vàng sáng, letterbox + embers, không lời dẫn.
- [x] Split-Roll (`4.2s`, `13.0s`, `21.0s`): khóa MONSTER / GUARDIAN + VS + `WHO WINS? COMMENT`, không bị phụ đề đè nhờ `--cut 11.97,20.56`.
- [x] Intro Sköll (`5.6s`, `8.9s`) & Apollo (`14.5s`, `17.6s`): mặt rõ nét, `pillar` không che mặt, phụ đề dời xuống dải thấp sạch sẽ.
- [x] Mở truyện & Apollo chắn đòn đầu (`29.5s`, `41.0s`): khoảng cách rõ ràng, cột sáng vàng bảo vệ đứa bé.
- [x] Bé chạy khỏi khung (`46.6s`): `kidFlee` tách riêng rõ ràng, chạy vút ra mép phải.
- [x] Trận 1v1 (`53.5s`, `66.8s`, `73.0s`, `81.0s`, `95.0s`, `105.0s`): bé ẩn hoàn toàn; đủ 5+5 sức mạnh (Cung Bạc, Gai Rừng Sắt Járnviðr, Cầu Nhật Thực, Hàm Nuốt Ánh Sáng + Nhật Thực Toàn Phần, Đàn Lyre Vàng, Mũi Tên Dịch Bệnh *Iliad* 1).
- [x] Chỗ nấp của bé (`89.4s`): bé ló đầu rõ ràng phía trên trụ đá cẩm thạch đổ, không máu.
- [x] Đòn kết (`109.9s`): Impact Frame + cột sáng giải phóng mặt trời.
- [x] Kết lửng C8 kéo dài (`139.0s`): Hàm sói bóng tối & mắt đỏ lặng lẽ khép quanh đĩa mặt trời mọc + CTA `CAN APOLLO STOP RAGNARÖK?` đóng khung sắc nét phía dưới.

## 3. Điểm còn yếu & Tài nguyên ngoài
- **Tài nguyên ngoài**: Không dùng asset ngoài có bản quyền — 100% vector SVG tự vẽ (`rigs.js`, `sakuga.js`), giọng đọc `edge-tts`, nhạc & SFX tổng hợp bằng code Python/NumPy, font `Bebas Neue` (OFL).
- **Điểm nhỏ có thể cải thiện sau**: True peak sau nén MP3 ở mức `-0.5 dBTP` (sát ngưỡng `-1.0 dBTP`) và integrated loudness `-15.8 LUFS` do giới hạn của `alimiter:level=disabled` — có thể tinh chỉnh `volume` +1.2 dB trước limiter nếu cần đúng `-14.0 LUFS` tuyệt đối.

- **Kết quả Cổng 3: ĐẠT.**
