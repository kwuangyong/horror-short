# QC audio LONG v3 (âm thanh v2, bản 408.2 s, theo ledger v2: 124 shot)

**Kết quả `mix-v3.wav` / `mix-v3.mp3` (160k): 408.2 s, I = -14.0 LUFS, LRA 5.7 LU, True Peak -1.6 dBFS (<= -1.5).** `.wav` gitignored. Dựng lại: `python3 voice/make_voice_long.py && python3 music/make_music_long.py && python3 sfx/build_sfx.py && bash mix_v3.sh`.

## Lời dẫn (voice/)
- Kokoro `am_onyx:0.6,bm_george:0.4`, speed mặc định 1.04 (~150 wpm hiệu dụng trên lời dẫn), tự tăng +0.02 đến tối đa 1.15 khi câu quá ngưỡng (Hầu hết 1.04; 6 câu 1.15). Thoại nhân vật giữ fx cũ (Sköll demon + lớp thì thầm 40 ms; Apollo vang 3 tap; bé af_nicole thì thầm; thì thầm C8 khô, không reverb), speed gốc 0.94–0.96. 78 clip, 695 từ.
- Giới hạn: câu không được vượt điểm bắt đầu câu kế - 0.2 s (qua các shot không lời) và không chạm khoảng lặng 240.2–243.2, 305.4–306.2, 393.2–397.2. Câu setup mới 0–10.2 s: "Sköll has chased the sun..." (s1), "Tonight, he bit it..." (s3), "A lost child..." (s5), "So Apollo drew his bow." (s6, kết 10.23 ~ ngay trước beam-clash 10.2).
- Tràn (đuôi vang/ngân, sau khi đã ở 1.15 hoặc ngưỡng): s18 Apollo +0.13 s, s31 +0.08 s, s37 +0.16 s, s99 Apollo +0.15 s (tràn sang đầu shot sau; đuôi reverb). Chi tiết `voice/overflow.json`.
- `voice-cues.csv` (text, speaker, chapter, shot, t_start, t_end, speed) và `voice-timing.json` đã cập nhật cho phụ đề; `words.json` là ước lượng theo tỉ lệ ký tự trong từng câu (không có model whisper offline), chính xác mức câu.

## Nhạc (music/, nhịp x1.25, 4 cue procedural)
- cue1 (0–104.9) drone D 75 BPM + taiko/trống trầm vào hook-setup: taiko mỗi nhịp 0–10.2 xây căng, bite hit 2.8, riser cung 8.2, **hit beam-clash 10.2**, **bass drop 12.4** (impact frame), sweep ngược 14.0, tom teaser 15.4/17.0/18.4+, hit split-roll 20.4; lyre 75 BPM + taiko heartbeat; shot 26: hit 55.2 rồi **nhạc im 55.55–56.7**; hạt sợ 52, 81.3; riser vào cue2.
- cue2 (104.9–162.2) ostinato **112 BPM** (Dm-Dm-Bb-C), lớp thêm theo bar (tom/taiko -> brass -> melody), taiko roll shot 50, hạt sợ 152.6, ratchet 2 bar + riser rồi **cắt tại 162.2** (mid-roll).
- cue3 (162.2–356.2) **150 BPM**: thêm taiko, tom, dây staccato 16, brass stab; riser/tom roll 191.8->206.2; **nhật thực toàn phần 206.2: hit + đổi key D -> Eb** (brass fanfare + choir); beam hit 213.6; **fade 234.2->240.2, lặng 240.2–243.2**; lyre Eb 250 (không trống); taiko xây từ 274 / 289.2; **lặng 305.4–306.2**; hit beam-clash 306.2 + 308.6; ratchet 326.8–328.8; sound drop 328.8; **0.35 s lặng 331.85–332.2 rồi BASS DROP 332.2** (impact frame); half-time + pad treo -> bình minh 343.
- cue4 (356.2–408.2) ấm D major 60 BPM, nứt dần (b9, Eb) -> **nhạc tắt phụt 393.2**, 393.2–397.2 chỉ air; drone kinh dị vào 397.2 (HOLD 6 s), nền thấp dưới thì thầm 403.2, **low sting cắt 405.6** (CTA).
- Mỗi cue chuẩn -20 LUFS (cue3 LRA 11.9, TP -1.8). Chưa nghe bằng tai.

## SFX (sfx/, 284 cue, xếp lại theo ledger v2; `sfx-cues.csv`)
- Setup mới: gió + sói lao vút (whoosh+howl tối, s1), **bite crunch trầm** (hàm `crunch` mới trong synth_lib, s3 @3.7), kéo dây cung (string_creak + whoosh, s6), twang + choir stab @9.55, beam_clash s7, impact_frame s8, tape_rewind s9. Còn lại: beam_charge/beam_clash/crackle/sustain, whoosh, ratchet+lock_hit (s13, s17), vs_slam s21, glass_break s22, slash/orbs/iron shatter, lyre, heartbeat các mầm sợ (s25, 35, 58, 70, 80, 97, 110, 119), impact_frame s106.
- Khoảng lặng SFX: 240.5–243.2 (chỉ gió -45 dB), 305.4–306.2 (mọi thứ im, kể cả ambience), 393.2–397.2 (chỉ air + 1 tiếng kẽo kẹt -47 dB @395).

## Mix v3 (`mix_v3.sh`)
- voice -3 dB, nhạc -1 dB sidechain (ratio 4, release 450 ms), sfx -1 dB duck (ratio 2.2), loudnorm 2 lượt + alimiter. Đo trong mix: 305.45–306.15 mean -84 dB; 240.5–243.1 mean -38.6 dB (gió); 393.3–397.1 mean -39.9 dB (air); 331.9–332.15 mean -43.8 dB.

## Còn yếu
- Nhạc/SFX tổng hợp, chưa nghe bằng tai; cân bằng SFX chỉnh bằng `SFX_DB` trong mix_v3.sh. Sói/gầm tổng hợp nghe "synth". words.json là ước lượng.
- Các câu nhanh (speed 1.15) ở: xem cột kokoro_speed trong voice-cues.csv; nếu thấy gấp, writer cần rút lời.
