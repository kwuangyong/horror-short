# QC anim 8 min · apep-vs-thor-long (script-8min.md)
## Tiến độ
- [x] 1) validate.js `--long` (thời lượng 360-600, 170-210 cảnh, 900-1300 từ, beam-clash >= 3, cutaway bé <= 4; ở chế độ long bé chạy ra = mốc bắt đầu 1v1). Bản 141 s chạy lại: 0 FAIL.
- [x] 2) Âm thanh audio-anim-8min/: 108 đơn vị lời, voice 469.6 s, nhạc theo chương, mix -14.8 LUFS, TP -1.3 dBTP. Chưa nghe bằng tai.
- [x] 3) Scene mới: domain-sea, domain-flooded-hall, domain-karnak-camp (domains + prop shape); sea-serpent = rig Apep + `tone` (CSS filter); Set, Ra-Mau, thuyền Ra, đội khai quật, jeep + đèn pha, xe dê/hình nộm/đèn pin tái dùng. Pose Thor: row, fish-hook, heave-line, belt-reach, grip-hammer, wrap-cord, raise-hammer, strain, frozen = action có sẵn + pose override. Engine: `tone` (sakuga.js), `filters` + grain (stage.js).
- [x] 4) anim/make_timeline_8min.js -> timeline-8min.json: 200 shot, 180-RULE OK, validate --long 0 FAIL.
- [x] 5) Dựng xong.

## Kết quả dựng
- Video: episodes/apep-vs-thor-long/apep-vs-thor-8min.mp4 (1080x1920, 30 fps, 183 MB; khung render ở scale 0.5 rồi upscale), preview/apep-vs-thor-8min.mp4 (46 MB, 540 px), preview/apep-vs-thor-8min-sheet.jpg (48 khung phủ 8 chương).
- Thời lượng 469.63 s. 200 shot (197 + 3 placeholder split-roll). Loudness -14.8 LUFS, TP -1.3 dBTP.
- `render.js --check`: 180-RULE OK. `validate.js --long --script script-8min.md`: 0 FAIL, 0 WARN, 30 PASS.
- Impact Frame (đảo B&W + bass drop) #112 và #176 (slow-mo + crash-zoom), hit nhỏ #164; 3 beam-clash (#109 hòa, #164 Apep đẩy, #175-176 dây đỏ đảo chiều). FB-1 sepia + grain + letterbox, FB-2 xanh xám giảm bão hòa + grain.
- Khung đã xem (dump + sheet): hook, split-roll/intro/VS (sheet), trại khai quật, hội trường ngập, bàn thờ, FB-1 (thuyền Ra, Set, Mau), Apep trồi, Thor chắn đòn, xe dê, FB-2, orbs, beam-clash, belt, venom, bờ sông, cú lửng (bình minh, sợi dây, mắt). Chưa soi từng khung 1:1 của mọi mốc Cổng 3.
## Điểm yếu
- Chưa nghe âm thanh (phát âm Mjolnir/Megingjord, giọng đa tầng); nhạc tổng hợp đơn giản. Mix -14.8 LUFS (hơi dưới -14).
- Dựng ở scale 0.5 (nét kém hơn bản 141 s). FB-1: impact/starburst ở #32-#34 hơi to che Apep; FB-2 trời trắng cháy; sea-serpent mờ. Frame trắng ở #144 (flash) hơi dài. Khung t=0 hook hơi xám.
- Ra-Mau, Set, đội khai quật là silhouette đơn giản; OTS là `follow` giả lập (không phải OTS thật); pose Thor mới là pose override. Một số phụ đề chồng râu Thor ở cu.
- Không dùng asset ngoài.
