# r2-scope: Phản biện phạm vi & lịch (phản biện r1-pm, đối chiếu 9 file r1 còn lại)

## 1. Điểm yếu của r1-pm
- **Đánh giá thấp khối lượng**: r1-pm ghi 25–30 phiên, nhưng r1-cast nói mức "vừa" ~140 cel = 25–30 lần gọi contact sheet + 20–30% sinh lại; r1-camera/r1-story mỗi bên 105–125 shot, mỗi shot phải có dòng ledger, điểm dừng camera. Chỉ riêng lô cel đã cần ≥ 8–10 phiên illustrator, không phải 6–8. Ước thực tế: **40–50 phiên**.
- **Slice 20–30 s không đại diện**: chỉ 6–9 cel nhưng r1-pm tự nhận "đủ cả chuỗi". Không kiểm được thứ rủi ro nhất: nhất quán Sköll qua >100 cel và tỉ lệ hỏng (r1-budget cần ≥ 2 đợt 5+4 ảnh, mẫu thống kê nhỏ). Nên chia: slice 1 = test nhất quán (3 góc Sköll + Apollo trên 1 nền); slice 2 = 20 s ghép.
- **Thiếu cổng đo benchmark** `b8 demo` (r1-tech: chưa chạy, chưa xác minh alpha-layer, rung/whip) và thiếu cổng quyền TTS thương mại (r1-audio) — đều có thể lật kế hoạch.
- **4 điểm chờ chủ kênh** đều nằm tuần tự trong đường găng; G0 (key Gemini) chưa có ngày hết hạn.

## 2. Scope creep (đã thấy trong r1)
- **Sól + cỗ xe (2 cel), dân Delphi (3), Hati (r1-lore "nên có", +1 sức mạnh Echo), Artemis, Pythia**: mâu thuẫn r1-cast (Hati không vẽ) và r1-lore. Người xem Short không nhận ra thiếu. Chốt: Sól = bóng/silhouette trong lore-pause tranh thêu, Hati/Artemis chỉ lời dẫn, bỏ Pythia, dân = silhouette dùng lại.
- **6/6 sức mạnh (12 tổng)**: +2 sức mạnh = +8–12 cảnh, +~8 cel. Giữ 5+5 đã có nguồn.
- **4 khối lore 40–70 s (r1-lore) + 8 chương (r1-tech) + 6 cue nhạc (r1-audio) + đổi giọng theo chương + thêm giọng Sonia/Thomas**: mỗi thứ cộng việc. Cắt còn 2 khối lore ~25 s (r1-story chỉ cần 25 s tranh thêu), 5 chương, 4 cue (tái dùng Short), 1 giọng dẫn + 3 giọng nhân vật cũ.
- **Tiêu đề 5 phương án, series long cho tập cũ, bản song ngữ SRT Việt, Kokoro A/B**: dời sau phát hành.
- **Đầy đủ ~230 cel / 8–10 chương / 120+ shot**: quá cho MVP.

## 3. Cắt mà người xem không nhận ra
- Thoại dài của Sköll (làm đục, r1-audio) → giữ câu ≤ 6 từ như Short.
- Mốc nền 3 pha nhật thực bằng vẽ riêng → 2 nền + grade/dissolve bằng code.
- Phụ đề hai dòng mới → tái dùng engine Short; Hold 8 s kết lửng giữ nguyên (tái dùng cue).
- Bản 1440p, 60 fps (r1-tech đã loại): 1080p/30.

## 4. Đường găng
G0 (key/Quyết định) → style test + benchmark b8 → keyposes Sköll/Apollo/bé (chủ kênh duyệt) → sheet pose + nền → shot ledger đóng băng → render chương → ghép/mix/QC. Âm thanh, kịch bản, FX code chạy song song, không nằm trên đường găng. **Kịch bản chỉ cần khóa sau keyposes** (đổi shot ledger theo cel có sẵn rẻ hơn vẽ lại).

## 5. Điểm chờ chủ kênh (gộp, đặt hạn)
1. Key Gemini + xác nhận giá/điều khoản (trước mọi thứ).
2. Duyệt style + mức tối (G3+G4 gộp 1 lần).
3. Duyệt slice cuối (G5) và bản cuối. Thêm: chấp nhận rủi ro TTS thương mại.
Nếu không có key sau hạn: hạ về bản 4–5 phút (xem MVP), không hứa B8 thật.

## 6. Đề xuất MVP bản long đầu
- **Độ dài 6:30–7:30** (không ép 9; mid-roll ≥ 8 phút là mục tiêu phụ, r1-youtube), 5 chương, ~85 shot, 4.5–5 s/shot.
- ~**90 cel + 15 nền** (giữa "tối thiểu" 75 và "vừa" 140), contact sheet 6 pose/ảnh ≈ 18–22 lần gọi; FX bằng code; nhân vật: Sköll, Apollo, bé; 5+5 sức mạnh, mỗi cái 3–5 cảnh (không 5–8).
- Lời dẫn ~600–700 từ, 4 cue nhạc, 1 giọng dẫn.
- Giữ mở rộng (nếu mọi cổng xanh): Sól tranh thêu, +1 khối lore, thêm cel cho cao trào.

## 7. Lịch theo mốc (không theo ngày; phụ thuộc chủ kênh)
- **M0** brief + luật long + hỏi key + benchmark b8 (~2 phiên).
- **M1** kịch bản dài nháp + ledger 5 chương ‖ board/prompt ‖ scout (~6 phiên) → G3.
- **M2** style test + keyposes (≤ 15% rồi ≤ 35% ngân sách) → chủ kênh duyệt (~8 phiên).
- **M3** slice 20 s hoàn chỉnh (~4 phiên) → G5.
- **M4** sheet pose + nền theo chương, âm thanh song song (~14 phiên).
- **M5** render, ghép, QC, chốt (~8 phiên). Tổng ~**40 phiên**.
