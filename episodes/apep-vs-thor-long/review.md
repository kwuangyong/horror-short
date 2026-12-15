# Review · tập #011 apep-vs-thor-long

## Cổng 1: research (Boss) · PASS có điều kiện
- Mỗi bên có 6 sức mạnh kèm fx và giới hạn, đủ nguồn độc lập (Thor 7, Apep 11). Điểm yếu Apep (nghi lễ Overthrowing, Ra-Mau, Set) và giới hạn Thor (nọc, găng sắt) đều có.
- Đã xác minh toàn văn: hồi sinh dê bằng Mjölnir, Megingjörð, găng sắt (Prose Edda PD).
- **Sửa brief**: Bastet KHÔNG có nguồn là kẻ giết Apep, dùng **Ra-Mau (Book of the Dead Spell 17) và Set**. Dê què do Thjalfe, không Loki.
- Hơi thở/độc Apep = "(story)". Ảnh papyrus Hunefer chưa rõ giấy phép: không dùng làm tham chiếu hình.
- Chưa xác minh toàn văn: Hymiskviða, Bremner-Rhind. Kịch bản chỉ ghi "theo Edda / theo nghi lễ Overthrowing", không trích số khổ.

## Cổng 2: kịch bản (Boss đọc toàn bộ) · 9/10 · PASS
| Tiêu chí | Điểm | Ghi chú |
|---|---|---|
| Hook + mở đầu | 2 | Hook pillar Thor + mắt Apep + beam-clash, "WHO SURVIVES?", glitch; 2 intro 16 từ, 3 góc mỗi bên, VS + "WHO WINS? COMMENT" |
| Mạch lạc + tempo | 2 | Bối cảnh bé theo scarab, chạm hình nộm, rõ ràng; ~338 từ; từ nối but/so/then |
| Lore + sức mạnh + xung đột | 1.5 | Mỗi bên ≥ 5 sức mạnh có nguồn, (story) ghi rõ, điểm yếu cài từ #17–18 và trả ở #57–64. Trừ 0.5: Thor P5 chỉ có trong lời intro, không có cảnh |
| Phân cảnh Sakuga | 2 | 78 cảnh, ~141 s, 2 beam-clash, Impact Frame + Bass drop (#43, #64), Speed Ramp, whip; OTS chỉ 3 cảnh (producer nên thêm 1 OTS ở nhịp 2) |
| Bé + thoại + kết + an toàn | 1.5 | Bé chạy ra ở #25, ẩn đến #52; B2 chỉ ẩn ý; cú lửng 13 s đủ 3 nhịp. Trừ 0.5: thoại cuối cần giữ nhịp, đừng kéo #72–73 quá 3 s |
Yêu cầu cho producer: ~141 s (không vượt 150), Thor không thoại thừa ở #44, kiểm số cảnh OTS khi dựng, mọi chi tiết "(story)" giữ nguyên.

## Cổng 2: kịch bản 8 phút `script-8min.md` (Boss đọc ch.1–8) · 8.5/10 · PASS có điều kiện
| Tiêu chí | Điểm | Ghi chú |
|---|---|---|
| Hook + mở đầu | 2 | Hook D01–D03, 2 intro 16/14 từ, thêm "tale of the tape" nêu hai phe + tiêu chí (docs/10 A.2) |
| Mạch lạc + tempo | 1.5 | 1020 từ, ~473 s, re-hook (RH) đúng 15–20 s, nối but/so. Trừ 0.5: ch.2 dày (FB-1 38 từ trong 14 s) |
| Lore + sức mạnh + xung đột | 2 | Mỗi bên 6 sức mạnh, đều có chuỗi cảnh thật (P5 giờ có FB-2, A1 có FB-1); cài và trả hình nộm, găng sắt, nọc; (story) ghi rõ |
| Phân cảnh Sakuga | 1.5 | 200 cảnh, 3 beam-clash, Impact Frame + Bass drop, Speed Ramp. Trừ 0.5: nhiều rig/action mới (xem dưới) là rủi ro dựng |
| Bé + thoại + kết + an toàn | 1.5 | Bé ra ở #49, cắt về chỗ nấp đúng 4 lần, B2 ẩn ý. Cú lửng ~21 s, vượt gợi ý 15–20 s: producer rút #195/#197 mỗi cảnh ~0.5 s |
Boss đã sửa: câu "Old Egyptian texts say his gaze…" → "Some tellings say…" (nguồn A2 chỉ ở mức trung bình); lỗi chính tả #138.
Rủi ro dựng: cần rig/action mới (sea-serpent palette-swap, Set, Ra-Mau, đội khai quật, thuyền Ra, row/fish-hook/heave-line/belt-reach/wrap-cord…), scene `domain-sea`, `domain-flooded-hall`, `domain-karnak-camp`; validator cần cờ `--long`. Làm SAU khi bản 141 s xong để tránh xung đột `tools/anim`.

## Cổng 3: bản dựng 141 s `apep-vs-thor-long` (Boss xem sheet 20 khung + 16 khung tự trích) · CHƯA ĐẠT, trả producer 1 vòng
Kỹ thuật đạt: 144.25 s, 78 cảnh, −14.3 LUFS, TP −1.4 dBTP, `180-RULE OK`, `validate.js` 0 FAIL (1 WARN shot dài, chấp nhận). Hook, split-roll, 2 intro, VS, Impact Frame + bass drop (#43 ở 71.6 s, #64 ở ~112 s), thoại bé, CTA đều có.
Lỗi hình cần sửa (producer):
1. **Cú lửng yếu nhất tập (C2 là điểm chốt)**: khung 135 s chỉ thấy bàn thờ trống, không thấy hình nộm cháy dở, dây đỏ tự thắt rồi đứt từng sợi, hình nộm nứt, sông gợn ngược dòng. Phải vẽ rõ các nhịp này (prop hình nộm/dây trên bàn thờ + gợn sóng sông ngược). Mắt rắn ở 139–142 s là hình thoi xanh chanh phẳng: đổi sang mắt Apep đúng palette (vàng–tím, đồng tử dọc, glint), nền nước đen có gợn.
2. **Đèn pin của bé** (29.5–33.5 s): chùm sáng vẽ thành các chấm màu trên ống xám, trông lỗi. Sửa thành chùm sáng hình nón trắng-vàng; kiểm đầu bé không bị cắt mép khung.
3. **Xe dê ở ~52–56 s**: chỉ thấy vòng tròn mờ như ma, không đọc ra xe/dê. Cần prop xe + 2 dê rõ hoặc ít nhất silhouette dê + bánh xe.
4. Khung ~94 s gần như đen, chỉ còn một mảnh bàn thờ: kiểm lại exposure/cảnh đó (có phải chủ ý "bóng tối nuốt" không; nếu không thì sáng lên).
5. Đầu Apep trông giống mèo/rồng (tai nhọn) hơn rắn hổ mang; nếu rig cho phép, thêm mũ trùm (hood) rõ ở ít nhất các cảnh `cu` intro. Nếu không kịp, ghi vào qc là điểm yếu.
6. Báo lại: nghe và sửa phát âm "Mjölnir"/"Megingjörð" nếu sai; soi phụ đề không đè mặt ở các cảnh `cu`/`ecu`.

## Cổng 3 (vòng 2, Boss kiểm lại khung 24.5/32/40/55.7/94/129–142 s) · ĐẠT có ghi chú
Đã sửa: cú lửng (hình nộm nứt, 3 sợi dây đỏ đứt, gợn sông ngược, mắt Apep vàng-tím đồng tử dọc); chùm đèn pin hình nón, đầu bé không còn bị cắt; xe gỗ + 2 dê trắng đọc rõ. `--check` 180-RULE OK, `validate.js` 0 FAIL (1 WARN shot dài), `sakuga_demo.js` vẫn OK, 144.25 s, 78 cảnh, −14.3 LUFS.
Còn yếu (ghi nhận, không chặn): đầu Apep ở cảnh `cu` vẫn giống mèo/rồng (mép hood nhọn); khung ~94 s vẫn khá tối (chủ ý "đèn tắt"); chưa nghe phát âm Mjölnir/Megingjörð (người dùng nghe mix-test); cú lửng bình minh còn đơn giản.

## Cổng 3 – Bản 8 phút (Boss)
- Số liệu: 469,63 s, 200 cảnh, −14,8 LUFS, TP −1,3 dBTP; `validate.js --long` 0 FAIL / 0 WARN / 30 PASS; bản 141 s vẫn 0 FAIL.
- Sheet 48 khung phủ 8 chương: hook beam, intro Thor, trại, hội trường ngập, FB-1 sepia, FB-2 xanh xám, Apep trồi, xe dê, beam-clash, Impact Frame trắng, dây đỏ, cú lửng (mắt vàng + CTA) đều có mặt. Apep TRÁI, Thor PHẢI giữ nguyên.
- ĐẠT CÓ GHI CHÚ (chưa nghe âm thanh, chưa soi 1:1): khung t=0 xám; khung trắng #144 hơi dài; starburst FB-1 #32–34 che Apep; FB-2 trời cháy; đầu Apep cận cảnh còn giống mèo/rồng; vài phụ đề chồng râu Thor; render scale 0,5 nên kém nét; nhạc tổng hợp đơn giản; chưa kiểm phát âm Mjölnir/Megingjörð.
- Ảnh Codex: chưa có trong container, chưa duyệt.
