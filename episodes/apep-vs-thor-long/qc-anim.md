# QC anim · #011 apep-vs-thor-long
- Video: episodes/apep-vs-thor-long/apep-vs-thor-long.mp4 (1080x1920, 30 fps), preview/apep-vs-thor-long.mp4 (12 MB), preview/apep-vs-thor-long-sheet.jpg (20 khung).
- Thời lượng 144.25 s (120-150). Cảnh: 78 shot (75 thật + 3 placeholder split-roll). LUFS -14.3 (mix-test.mp3), TP -1.4 dBTP.
- `--check`: 180-RULE OK. `validate.js --script`: 0 FAIL, 1 WARN (shot dài > 3.2 s: các cảnh insert/establishing, vì lời dẫn thật dài hơn lưới 1.8 s/cảnh của script; đều có push+pan).
- Impact Frame (đảo màu B&W 2 khung + flash + Bass drop) tại #43 (71.36 s) và #64 (112.13 s); #64 có slow-mo 0.35 + crash-zoom. Nhạc tắt phụt 132.23 s, giữ im lặng #77, thì thầm 139.58 s, CTA "IS IT REALLY SEALED?", fade đen cuối.
- Khung đã xem (sheet + dump từng cảnh): hook (pillar Thor, mắt Apep, beam-clash, WHO SURVIVES), split-roll/VS, intro Apep + Thor (pillar 0.75 s lệch tâm, mặt không bị che), bé + altar, Apep trồi, Thor chắn đòn, bé chạy ra khung (kidFlee), địa hình coil trồi, slash/beam/orbs/beam-clash x2/pillar, đòn kết, chỗ nấp (đèn pin, không thấy bé), hồi sinh, bình minh, cú lửng (mắt dưới nước).
- Engine thêm: motif `karnak` (sakuga.js: mưa, chớp, cột, tháp) + scene `domain-karnak-nile` / `domain-karnak-dawn`; `invert:[[t0,t1]]` (stage.js) cho Impact Frame. Sông/bậc đền/bàn thờ/sphinx là prop shape trong make_timeline.js.
## Vòng sửa Cổng 3 (đã làm)
1. Cú lửng: bàn thờ dawn có hình nộm sáp nửa cháy đen + 3 sợi dây đỏ sáng giật rồi đứt từng sợi (129-132 s), vết nứt phát sáng, gợn sóng sông nở + vệt sáng trôi ngược; mắt Apep vàng-tím (mí vảy tím, tròng vàng, đồng tử dọc, highlight, glint) trong nước đen. Tint cú lửng giảm 0.38 -> 0.12 để thấy rõ. #76 lùi camera để thấy cả bàn thờ và sông.
2. Đèn pin bé: chùm hình nón vàng-trắng (beam 1.6), bé đứng xa bàn thờ hơn, cu bé fill 0.5 nên đầu không bị cắt mép.
3. Xe dê: vẽ lại xe gỗ + 2 bánh nan hoa + 2 dê trắng sừng, vệt sét (đọc rõ ở 39-40 s và 55-56 s).
4. Khung ~94 s là nhịp "đèn tắt" chủ ý (#52-#53); đã giảm đen 0.85 -> 0.5, rút ngắn và đổi framing sang chỗ nấp + đèn pin.
5. Hood Apep: rig có `hood`, đã ép hood=1 ở cue intro; đầu vẫn hơi giống mèo/rồng ở góc cu (tai nhọn là mép hood), chưa sửa rig.
6. Phát âm: respell Myol-neer / Meh-ging-yord (phụ đề vẫn hiện Mjolnir/Megingjord); chưa nghe được. Phụ đề cu: khung 125 s chữ nằm trên râu Thor, mắt không bị đè.
7. Tương thích: sakuga_demo.js render --check vẫn 180-RULE OK. Final: 144.25 s, 78 cảnh, -14.3 LUFS, TP -1.4.

## Điểm yếu
- Shot dài (WARN) do nhịp lời dẫn; bình minh/cú lửng khá đơn giản (mắt, gợn sóng ít chi tiết, chưa kiểm khung ripple/ngược dòng kỹ); lấy mốc `T()` nội suy theo câu nên vài cut lệch ~0.3 s so với từ; kid cu ở #73 có thể còn lộ góc nền; găng sắt rơi chỉ là prop, Thor không đổi tay; raise-hammer/wrap-cord là pose override (lightning-call + prop effigy gắn marker hand).
- Phụ đề chưa soi từng khung trên video cuối (captions_dyn đã dời 47 dòng xuống dải thấp). Giọng TTS Mjolnir/Megingjord có thể phát âm sai nhẹ (chưa nghe).
- Không dùng asset ngoài.
