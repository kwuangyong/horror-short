# QC-ANIM · Tập #009 v5 (2D Skeletal Cartoon + Dynamic Motion + Cosmic Skills): Dullahan vs Church Grim

## Thông số kỹ thuật
- **Video chính**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim.mp4` (1080×1920, 30 FPS, 37 MB, **114.97 s**)
- **Web preview**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim.mp4` (540×960, 8.0 MB < 15 MB)
- **Contact sheet**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim-sheet.jpg`
- **Thumbnail**: `episodes/dullahan-vs-church-grim/thumbnail.jpg` (hoạt hình 2D flat-vector đồng bộ video)
- **Âm thanh**: `audio-anim/mix-test.mp3` (**−14 LUFS**, 115.00 s, 247 từ — nâng cấp giọng **Church Grim** gầm siêu trầm `-22Hz` + sub-octave `0.66x` và giọng **Dullahan** ma mị rỗng vang)

## Kiểm tra Cổng 3 (bản v5)
- **Chuyển động thật (`x/y/arc`)**: Dullahan phi ngựa từ ngoài trái vào sân (`-420 → 270`), lao tới chém roi, giật lùi khi trúng sóng chuông và bị thổi bay khỏi khung khi thua. **Church Grim đứng trên đỉnh mái nhà thờ đá (`y=590`) rồi nhảy phóng đường cong parabol (`arc=220`) đáp xuống sân tuyết** kèm sét & cột sáng!
- **Em bé không còn đứng giữa 1v1**: Ngay khi Church Grim đáp xuống từ mái nhà thờ, em bé quay lưng chạy vút ra ngoài khung phải (`620 → 1420`) và bị ẩn hoàn toàn suốt trận đấu.
- **Tạo hình nâng cấp**: Church Grim v2 (`buildGrim('v2')`) sói đen huyền thoại viền trăng + bờm lửa linh hồn xanh bạc + mắt xanh băng; em bé Giáng Sinh mới (`buildXmasKid`) áo choàng đỏ cầm đèn lồng đồng; Dullahan cưỡi ngựa đen (`buildDullahan`).
- **Full Skill Anime / Cosmic (`sakuga.js`)**: Đầy đủ tọa độ `x, y, x2, y2` cho `slash` (roi xương sống & vuốt bạc), `spikes` (mưa giáo xương), `orbs` (lửa ma trơi & sóng chuông), `lightning` (sét tháp chuông nửa đêm), `pillar`, và `beam-clash` kết liễu kèm prop **Đồng xu Vàng** phát sáng. `180-RULE OK`.
