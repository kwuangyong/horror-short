# r1-camera: Ngữ pháp máy quay bản LONG 16:9 (DP)

Cơ sở: shot-language-board (Midas) cho thấy B8 cắt theo thông tin: toàn cảnh vườn -> insert lá -> cận mặt phản ứng -> insert kết quả -> toàn cảnh cung điện; mỗi shot 1 thông tin mới, 3-4 khung/shot gần như tĩnh, chuyển động ngắn rồi dừng. Short của kênh thì ngược: 1.8 s/cảnh, máy luôn động. Bản long phải biết "thở" nhưng không mất chất Sakuga.

## 1. Nguyên tắc (mỗi shot phải qua 3 câu hỏi)
- Shot này đem thông tin mới nào? (không có = gộp hoặc bỏ)
- Máy đi đâu và DỪNG ở đâu? Ghi điểm dừng; dừng >= 0.4 s trước khi cắt (trừ whip).
- Cắt vì cái gì? Chỉ 4 lý do: đổi thông tin, đổi quy mô, phản ứng, hướng đòn (whip).
- Impact frame, whip, speed ramp là "gia vị" chỉ ở đoạn trận; ngoài trận dùng nhịp B8 (push chậm, giữ).

## 2. Số cảnh và độ dài theo loại đoạn (tổng 540 s = 9 phút)
| Đoạn | Thời lượng | s/shot TB (biên) | Số shot |
|---|---|---|---|
| Hook in medias res + intro 2 bên + VS | 45 s | 3.0 (1.5-5) | ~15 |
| Kể lore Sköll / Apollo (2 x 60 s) | 120 s | 5.0 (3.5-7) | ~24 |
| Dựng không khí + bối cảnh Delphi, bé chạy nấp | 75 s | 6.0 (4-9) | ~12 |
| Trận (3 hiệp có nhịp nghỉ xen) | 245 s | 2.4 (1.0-4; cụm đòn 1.2-1.8, nghỉ 4-6) | ~100 |
| Kết lửng + CTA | 55 s | 8.0 (5-14) | ~7 |
| **Tổng** | **540 s** | **~3.3** | **~158 (khoảng 145-175)** |
So với Short: 79 cảnh/142 s. Long có ít shot/giây hơn (0.29 vs 0.55) nhưng nhiều shot tuyệt đối gấp đôi, nghĩa là ~160 nền/cel-set, không phải 300+.
Trận không được đều 2.4 s: mẫu nhịp "cụm đòn 6-8 shot nhanh -> 1 shot rộng giữ 5 s (hậu quả/địa hình) -> cụm sau".

## 3. Dùng chất Sakuga trong 16:9 (định mức, tránh nhàm)
- 4 góc thần thánh giữ nguyên, nhưng quy định: low-angle/worm's-eye chỉ cho đòn lớn (khoảng 10-12 lần cả phim); ECU mắt/tay ~15 lần, luôn là "nhịp thở" trước đòn.
- Impact frame B&W đảo màu: tối đa ~8 lần cả phim (3 hiệp: 2-3 mỗi hiệp), đúng bass drop. Dùng nhiều là nhàm và nhìn như spam.
- Whip pan: chỉ theo hướng đòn bay, ~10-12 lần. Speed ramp 1.5x -> 0.3x: 3 lần (kết mỗi hiệp), đòn kết liễu là lần dài nhất.
- Match cut: ưu tiên làm "cầu" giữa lore và trận (mặt trời Apollo -> mắt Sköll nuốt mặt trời), ~4-5 lần.

## 4. Bố cục 16:9 khác 9:16
- 9:16 là cột đứng: monster dọc, guardian dưới, ngực-đầu chiếm khung. 16:9 là dải ngang: khoảng trống hai bên trở thành NGÔN NGỮ (khoảng cách = thời gian đòn bay, = đe dọa).
- Hai nhân vật cùng khung: quy tắc 1/3; Apollo trái/Sköll phải cố định (180 độ, đã có `--check`), khoảng trống nhường phía hướng nhìn. Beam-clash đặt điểm va ở tâm, hai nguồn bắn ở 1/6 và 5/6, đây là cảnh "đắt nhất" của 16:9, dùng 2-3 lần.
- Monster khổng lồ: dùng trục ngang (thân Sköll cuộn dọc đường chân trời, người tí hon ở 1/3 dưới) và low-angle; đầu Sköll cắt ngoài khung trên = quy mô, KHÔNG cố nhét vừa. Chỉ 1-2 shot "toàn thể" trọn vẹn.
- Bố cục lớp (B8): tiền cảnh (cột/đá) 1 lớp mờ, trung cảnh nhân vật, hậu cảnh trời/mặt trời; parallax thật chỉ ở push dài, shot ngắn để tĩnh.
- Vùng an toàn phụ đề dưới 12% khung, mặt không bao giờ đặt ở 12% đó.
- Cận mặt B8 đứng ở 1/3 (như ảnh mẫu), nền ngoài nét; ECU mắt cắt ngang hẹp kiểu "letterbox thứ hai" nên rất hợp 16:9.

## 5. Mẫu 1 dòng shot ledger
`S084 | 3:12.4-3:14.8 (2.4s) | HIỆP2-BEAM | thông tin: tia Apollo chạm cánh Sköll lần đầu | cam: ECU-mắt -> whip phải 0.2s -> dừng OTS Sköll | dừng@3:13.0 | cut: hướng đòn | fx: beam+flash(2f) | L/R: Apollo trái | cel: apollo_draw_03, bg=ruins_B | phụ đề: trống`
Thêm cột sổ: góc (L/O/W/E), loại chuyển động (charge/dash/impact/climax), có impact/whip/ramp không, cờ "tái dùng nền".

## 6. Rủi ro và điều không chắc
- Whole-cel B8: máy "đẩy vào" cel tĩnh chỉ ổn ~1.1x; zoom lớn lộ pixel và cho thấy là ảnh phẳng. Cần cel độ phân giải cao (>= 3840 px ngang) hoặc giới hạn push.
- Chuyển động cơ thể: whole-cel nghĩa là đòn đánh = đổi pose (3-4 pose/đòn), không trơn như rig khớp xương. Nhịp 1.2-1.8 s/shot trong trận phù hợp, nhưng tôi KHÔNG chắc 100 shot trận đủ cel nếu ngân sách ~170 credit (9 ảnh); đây là rủi ro lớn nhất cần phòng sản xuất/ngân sách trả lời. Có thể phải giữ rig SVG cho trận, B8 cho lore.
- Con số 158 shot là ước lượng theo nhịp, chưa kiểm với kịch bản; writer chốt lại.
- Giữ chân 9 phút: luật playbook (re-hook mỗi 15-20 s) cần ép chặt vào đoạn lore 60 s; đề nghị cắm 2 micro-hook giữa mỗi đoạn lore.
- Impact frame trên cel nét dày có thể khó đọc; cần thử nghiệm.
