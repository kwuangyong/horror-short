# QC-ANIM · Tập #009 v4 (2D Skeletal Cartoon): Dullahan vs Church Grim

## Thông số kỹ thuật
- **Video chính**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim.mp4` (1080×1920, 30 FPS, 32 MB, **115.00 s**)
- **Web preview**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim.mp4` (540×960, 7.1 MB < 15 MB)
- **Contact sheet**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim-sheet.jpg`
- **Thumbnail**: `episodes/dullahan-vs-church-grim/thumbnail.jpg` (hoạt hình 2D flat-vector đồng bộ video)
- **Âm thanh**: `audio-anim/mix-test.mp3` (**−14 LUFS**, 115.00 s, 247 từ)

## Kiểm tra Cổng 3 (2D Skeletal Cartoon Engine — `rigs.js` + `stage.js`)
- **Rig em bé mới (`buildXmasKid` trong `tools/anim/rigs.js`)**: Tỷ lệ cân đối tự nhiên, áo choàng đỏ viền lông kem, mũ beret đỏ có quả bông, khăn vàng, cầm đèn lồng đồng Giáng Sinh.
- **Rig Dullahan mới (`buildDullahan` trong `tools/anim/rigs.js`)**: Cưỡi ngựa chiến đen phi nước đại 4 nhịp, mũ trùm rỗng đen kịt, tay giơ đầu lìa cổ mắt vàng sáng, roi xương sống răng cưa.
- **Bối cảnh Nhà thờ Giáng Sinh (`domain-christmas-church` trong `tools/anim/stage.js`)**: Nhà thờ đá cổ phủ tuyết, kính màu vàng, nến vàng, vòng nguyệt quế trên cổng sắt, cây thông Noel, bia mộ nghĩa địa tuyết, tuyết rơi.
- **Nhịp & Góc quay đầm**: 32 cảnh mượt (2.2–4.0 s/cảnh), pan/zoom nhẹ `1.0 → 1.05`, bỏ hoàn toàn zoom giật `crash` / `ecu` loạn, `180-RULE OK`.
