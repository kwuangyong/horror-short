# QC-ANIM · Tập #009 v2: Dullahan vs Church Grim (Christmas Midnight Mass)

## Thông số kỹ thuật
- **Video chính**: `episodes/dullahan-vs-church-grim/dullahan-vs-church-grim.mp4` (1080×1920, 30 FPS, 48 MB, **134.69 s**)
- **Web preview**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim.mp4` (540×960, 11 MB < 15 MB)
- **Contact sheet**: `episodes/dullahan-vs-church-grim/preview/dullahan-vs-church-grim-sheet.jpg`
- **Thumbnail**: `episodes/dullahan-vs-church-grim/thumbnail.jpg` (1011 KB, dọc 9:16)
- **Âm thanh**: `audio-anim/mix-test.mp3` (**−14 LUFS**, 134.69 s, 332 từ, hard-cut nhạc ở 123.62 s, bass drop ở 99.55 s)

## Kiểm tra tự động
- `node tools/anim/render.js --timeline episodes/dullahan-vs-church-grim/anim/timeline.json --check` → **`180-RULE OK`**
- `node tools/anim/validate.js episodes/dullahan-vs-church-grim/anim/timeline.json --script episodes/dullahan-vs-church-grim/script-anim.md` → **`0 FAIL · 0 WARN · 28 PASS`**

## Kiểm tra Cổng 3 (trên contact sheet 20 khung v2)
- **Rig Dullahan thiết kế lại hoàn toàn** (`buildDullahan` trong `tools/anim/rigs.js`): cưỡi ngựa chiến đen phi nước đại (`mkHorseLeg` + `legPh`), áo choàng rách tung bay, mũ trùm đầu rỗng đen kịt không đầu, tay giơ cao đầu lìa cổ xanh xám mắt vàng sáng, tay còn lại vung roi xương sống người có răng cưa.
- **Bối cảnh Nhà thờ đá cổ phủ tuyết đêm Midnight Mass** (`domain-christmas-church` trong `tools/anim/stage.js`): kính màu vàng ấm, nến vàng lập lòe, vòng nguyệt quế khắp cổng sắt, cây thông Noel phát sáng, bia mộ nghĩa địa tuyết bên phải và 42 bông tuyết rơi.
- **Triple Hook (0–3 s)** & Camera động: Context (`CHRISTMAS MIDNIGHT MASS`) → Lean (Dullahan phi ngựa) → Snapback (`WHO OWNS THE THRESHOLD?` + flash); tích hợp `pushEase`, `anchor`, `crash`, `whip`, `TL.freeze`, `TL.slow`.
- Trục 180° giữ vững (Dullahan TRÁI, Church Grim PHẢI), không HP/ROUND, phụ đề động không đè mặt, CTA cuối `CAN ONE GRIM STOP THE DEATH COACH?` (size 48) gọn trong khung 1080px.
