# art/ cho bản 16:9 (build-16x9.sh)

Tên file = mã ảnh trong `image-set-8min-codex.md`, đuôi jpg/jpeg/png/webp, 16:9 (đã giao 1920x1080; gốc PNG 3840x2160 ở dark-myth, dùng được nếu muốn nét hơn, ảnh được phóng 3200x1800 khi dựng).
Cần để dựng đủ 200 cảnh: D01-D70 (cảnh chính), C01 C03 C04 C05 C06 C07 C08 C10 (phông/insert/cutaway), E01-E06 (chữ nền đen, ghép screen/colorkey). A*/B* là sheet tham chiếu: KHÔNG dùng làm cảnh chính.
Tùy chọn (chưa có, nếu có sẽ tự dùng cho flashback FB-2/FB-1): X01 thuyền Thor trên biển xám, X02 đầu bò trên lưỡi câu, X03 Rắn Thế Giới trồi lên, X04 Set trên mũi thuyền, X05 mèo vàng Mau.
Bỏ qua: F*, *_vertical. Thiếu ảnh -> ảnh gần nghĩa cùng cảnh, rồi thẻ placeholder có mã; `python3 tools/anim/image_long.py missing --ep episodes/apep-vs-thor-long` in danh sách.
