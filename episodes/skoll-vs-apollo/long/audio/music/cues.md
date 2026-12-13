# Nhạc nền LONG (procedural, numpy+ffmpeg, không asset ngoài). Dựng lại: `python3 make_music_long.py`
WAV 48 kHz stereo 24-bit. Mỗi cue đã bake fade-in (pre-roll 2 s, trừ cue1) và fade-out (đuôi 4 s; cue4 3 s). Mỗi cue chuẩn hoá −20 LUFS; stem `*.stem-{drums,bass,pad}.wav` cùng gain, không limiter.
Ghép draft: đặt cue tại `start` (giây tuyệt đối) trong bảng; chồng nhau ở pre-roll/đuôi = crossfade.

| Cue | start–end (file) | Chương phủ | BPM / Key | LUFS | LRA | TP dBTP |
|---|---|---|---|---|---|---|
| cue1-ambient-lyre | 0–159 | hook 0–25 (drone+hit+riser), intro/VS 25–65, C1 –115, C2 –155 | lyre 66 BPM (không trống), D Phrygian/minor, drone D1 | −20.0 | 5.7 | −3.4 |
| cue2-ostinato-90 | 153–239 | C3 155–235 | 90 BPM, D minor (Dm-Dm-Bb-C) | −20.0 | 4.1 | −4.7 |
| cue3-drums-125 | 233–449 | C4–C6 235–445 | 125 BPM, D minor -> **Eb minor tại 280 s** (nhật thực) | −20.0 | 10.1 | −1.9 |
| cue4-cliffhanger | 443–513 | hậu trận 445–485, kết lửng 485–510 | ~60 BPM lyre, D major ấm -> D drone + Eb | −20.0 | 5.6 | −5.8 |
| music-full-draft | 0–513 | cả tập | — | **−20.0** | 7.2 | **−1.9** |

## Mốc quan trọng (giây tuyệt đối)
- Hook: hit bass-drop 1.1; sweep ngược 1.9–3.1; tom teaser 8/13.5/17/19.5/21.5/23; riser 20–25; hit 24.9. (Ratchet/lock Split-Roll, VS: làm SFX riêng, chưa có mốc.)
- Mầm sợ: ~97.5–100.5 (C1, swell + hit), ~133 (C2 gầm xa), ~204 (C3).
- Cue2: tích dần theo 4 bar/lớp (bass+dây thấp -> timpani/pad ~165.7 -> kèn đồng ~188 -> melody ~ 220), ratchet 3 bar cuối, **hit dứt điểm tại 235.0** (mid-roll cắt sạch).
- Cue3: hit vào 235; trống đầy 250; riser 265->280; **280 hit nhật thực + đổi key D->Eb + choir**; ratchet 296–300, **đỉnh tuyệt vọng hit 300**; crash 320 -> **LẶNG TUYỆT ĐỐI 321.0–326.0 (5 s, mọi stem = 0)**; lyre phá thế 326 (không trống, không bass); tom dần dựng từ 345; riser 377–389; **lặng 1 s 389–390** trước beam-clash 390; ratchet 409–412; **BASS DROP 412.0** (có 0.35 s lặng trước); nửa nhịp 412–418; pad sus chưa trọn đến 445.
- Cue4: warm D major đến 485 (bé ra), "bình yên giả" nứt dần (Eb ngầm từ 486, nốt b9 trong arpeggio), **nhạc tắt phụt 491.0**, 491–496 chỉ air ~ −60 dB (không bass/nhịp tim), **drone kinh dị vào 496** (D1+Eb1 phách, thở, thì thầm cao), swell 504 chừa chỗ giữ khung hàm sói + thì thầm 4 từ + CTA; drone đến 510 (+3 s fade).

## Chỗ còn yếu / cần chỉnh khi có lời + hình
- Nhạc tổng hợp (additive): lyre/kèn nghe "kỹ thuật" hơn film; chưa nghe thử bằng tai, chỉ kiểm bằng RMS/ebur128.
- Mốc giây theo PLAN §2 (khung); đỉnh nhật thực 280, đáy 321, drop 412 là ước tính, đổi trong dict `T` rồi chạy lại.
- Cue3 LRA 10.1 và TP −1.9 (sát ngưỡng −1.5); nhạc sẽ cần ducking −3..−6 dB dưới giọng.
- SFX (beam, whoosh, ratchet/lock, VS) chưa làm trong bản này.
