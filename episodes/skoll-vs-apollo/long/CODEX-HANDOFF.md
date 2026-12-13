# Giao việc cho Codex: phần HÌNH bản LONG Sköll vs Apollo (B8-dark, 16:9)

Phân công:
- **Codex làm phần hình**: vẽ cel, vẽ nền và dựng chuyển động cơ bản theo style B8.
- **Claude làm hậu kỳ**: hiệu ứng (beam, nhật thực, impact frame, rung, whip, speed ramp), dựng/cắt ghép, SFX, nhạc nền, lời dẫn/giọng, phụ đề, nội dung (tiêu đề, mô tả, chương, thumbnail text).

Kế hoạch tổng: `long/plan/PLAN.md` (đọc mục 1–3). Style: repo MIT `kaomei/stickman-video-director`, route B8, chuyển sang bảng màu tối: `long/plan/r1-art.md` §2 (bảng hex) và §5 (style anchor). Luật giữ/nới/cấm: `long/plan/r2-b8purist.md`.

## Codex cần giao lại (ghi vào `episodes/skoll-vs-apollo/long/codex/`)
1. **`cast/`**: cast board gồm Sköll, Apollo và bé, mỗi nhân vật có turnaround 3 góc. Họ nét Midas cho cả phim.
2. **`cels/`**: PNG RGBA, cạnh dài khoảng 2048 px, tên `<nhanvat>_<tuthe>_<bieucam>_v<n>.png`. Danh sách tư thế lấy theo `long/plan/r1-cast.md`, ở mức "vừa" (~140 cel).
3. **`bg/`**: nền 2752×1536, tách 3 lớp (far/mid/near) thành PNG riêng. Sân đền Delphi cần 3 pha: hoàng hôn, nhật thực sâu, nhật thực toàn phần. Thêm Rừng Sắt Járnviðr và Olympus.
4. **`shots/`**: mỗi shot một file MP4 1920×1080 30 fps, **KHÔNG có chữ, nhạc, phụ đề hay FX ánh sáng**, chỉ gồm nhân vật, nền và camera cơ bản. Tên `S001.mp4`… theo shot ledger. Nếu tiện, kèm luôn từng lớp đã render ra PNG sequence có alpha.
5. **`shot-ledger.csv`** gồm các cột: `shot, chuong, giay_bat_dau, do_dai_s, khung (wide/ots/low/ecu), mo_ta, nhan_vat, cel_dung, ghi_chu_fx_can_them`. Mục tiêu ~120 shot, tổng ~8:30, xếp chương theo PLAN.md §2.

## Luật bắt buộc
- Không máu, không gore. Đứa bé luôn ở xa con sói và chạy đi nấp khi trận bắt đầu.
- Sköll luôn đứng TRÁI, Apollo PHẢI (giữ luật 180°).
- Mỗi shot có ít nhất 2 lớp chuyển động có lý do. Không chỉ phóng to một ảnh, push tối đa 1.15x.
- Không glow/bloom, không phủ filter tối lên cả cảnh: hiệu ứng để Claude làm.
- Chưa rõ giấy phép ảnh trong `assets/b8` của repo nguồn, nên không dùng chúng làm ảnh tham chiếu khi sinh ảnh. Mô tả style bằng chữ và dùng sheet tự vẽ.
- Giữ LICENSE MIT và ghi công cho repo nguồn nếu chép mã của họ.

## Nhận bàn giao
Push lên nhánh, rồi báo Claude đường dẫn `long/codex/`. Claude sẽ ghép shots theo ledger, thêm FX, SFX, nhạc, giọng, phụ đề, mix −14 LUFS và xuất bản cuối.
