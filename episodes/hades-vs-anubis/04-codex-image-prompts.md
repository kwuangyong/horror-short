# 04 · Chỉ mục prompt vẽ ảnh cho Codex · tập #011 HADES vs ANUBIS

Toàn bộ prompt viết bằng tiếng Anh, tự đủ, dán thẳng vào Codex. Thư mục lưu ảnh đề xuất: `episodes/hades-vs-anubis/img/`.

## Thứ tự làm
1. **P0 (làm trước, chốt rồi mới vẽ tiếp):** 8 character sheet trong `04a-codex-assets-expanded.md` (Hades, Anubis, bé, Cerberus, lineup tỉ lệ). Dùng ảnh turnaround đã chốt làm reference cho mọi ảnh sau.
2. **P1:** 14 bối cảnh (9:16) + 9 đạo cụ trong `04a-codex-assets-expanded.md`.
3. **P2:** 15 pose + 18 FX trong `04a-codex-assets-expanded.md`.
4. **Key frame (82 ảnh, 9:16, 1080×1920):** `04b-codex-keyframes-01-41.md` (#1–#41) và `04c-codex-keyframes-42-82.md` (#42–#82). Tên file `kf_NN_*.png` khớp SHOT ID trong `script-anim.md`.

| File | Nội dung | Ghi chú |
|---|---|---|
| `03-design-bible.md` | Sách tạo hình (nguồn sự thật cho màu, dáng, quy tắc) | đọc trước |
| `04a-codex-assets-expanded.md` | 64 prompt tài sản, thẻ đã bung | dán thẳng |
| `04a-codex-assets.md` | Bản gốc có thẻ `{STYLE}` v.v. | để chỉnh sửa |
| `04b-…01-41.md` / `04c-…42-82.md` | 82 prompt key frame | dán thẳng |

## Lưu ý quan trọng
- **Chữ trên màn không vẽ trong ảnh** (WHO SURVIVES?, bảng danh hiệu, VS, WHO WINS? COMMENT, CTA "How heavy is your heart?"): bạn đặt sau khi dựng. Prompt đã chừa khoảng trống.
- **Trục 180°:** Hades luôn TRÁI nhìn sang PHẢI, Anubis luôn PHẢI nhìn sang TRÁI. Sẹo mũi tên của Hades ở **vai phải** (vai hướng về Anubis).
- **Màu đỏ `#C8202F`** chỉ dành cho bé, quả lựu, mắt Cerberus.
- **An toàn bé:** không máu; cảnh đèn pin tắt (#56–#57) chỉ ẩn ý, không vẽ bé chìm hay bị thương. #57 tách `kf_57a` (đèn pin lăn) và `kf_57b` (khung đen).
- **Biến thể thêm:** `kf_46` có bản `_inv`; `kf_66` có hai file `inv` (chính, nền trắng) và `bw`. Impact Frame: black-and-white inverted.
- **Anubis luôn trang nghiêm:** không hài, không thua nhục, không chế thành quái vật ở cú lửng #80–82 (chỉ bóng tai, cán cân mờ, đôi mắt vàng).
- **Cerberus vẽ 3 đầu** (Hesiod ghi 50; 3 đầu là hình ảnh phổ biến, ghi story). **Bident** là vũ khí hậu kỳ, luôn hai mũi.
- **Chưa kiểm chứng:** Codex có xuất PNG alpha hay không. Mỗi mục FX/đạo cụ có phương án dự phòng nền đen/magenta/xanh lục để tách nền.
- **Còn lệch nhỏ cần bạn để ý khi vẽ:** (a) khối nhân vật ở `04c` nén ngắn hơn (~50–60 từ) so với `04b`/`04a`: nếu nhân vật lệch giữa hai nửa, dán khối dài ở `04a` vào prompt; (b) `kf_58` đã dời ánh vàng sang chân trời phải để giữ trục 180°.
