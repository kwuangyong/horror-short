# QC audio LONG (nháp)

- Lời dẫn: Kokoro (tools/tts_kokoro.py, model ONNX trong ~/.cache/horror-short/kokoro), `am_onyx:0.6,bm_george:0.4`, speed 0.88 mặc định, tự tăng 0.90–0.96 khi câu tràn khung. Dựng lại: `python3 voice/make_voice_long.py`.
- Nhân vật: Sköll = blend bm_george/am_onyx + fx `demon` (lớp -7 st) + lớp thì thầm lệch 40 ms; Apollo = am_michael/bm_fable, hạ nhẹ, vang 3 tap; bé = af_nicole, thì thầm nhỏ; thì thầm C8 = bm_george khô, KHÔNG reverb (497.0–499.5).
- voice-full.wav 510 s (voice/voice-full.wav, 24-bit, gitignored): -16.2 LUFS, peak 0.2 dBFS thô (limiter ở mix). 80 clip lời + thoại, 816 từ.
- Khoảng lặng giữ nguyên (không có giọng): 86–91, 297–325.5 (C4 cuối + C5 lặng), 388–390, 415.5–419.5 (shot 101–102), 490–497. Mix đo: 322–325 = -91 dB (tuyệt đối), 389.1–389.9 = -91 dB, 491–496 = -56 dB mean (chỉ air).
- Mix nháp: voice -3 dB + nhạc -20 LUFS gốc, sidechain ducking (ratio 4, release 450 ms), loudnorm 2 lượt + limiter.
  - **I = -14.0 LUFS, LRA 5.8 LU, True Peak -1.8 dBFS** (ngưỡng -1.5 đạt). Độ dài 510.0 s (wav) / 510.02 s (mp3 160k).
- Mốc nhạc cập nhật (dict T): nhật thực/đổi key Eb 278.5 (shot 69); despair hit 292 (shot 72); crash 320, lặng 320.8–325.5, lyre 325.5; rebuild 343.5; lặng 389–390; clash 390; bass drop 418.5 (shot 102; 0.35 s lặng trước); tắt phụt 490; drone kinh dị 497; bass drop hook dời 1.1 -> 3.0 (shot 2).
- Câu tràn khung (kết thúc muộn hơn khung 0.05–0.5 s, đa phần là đuôi vang/ngân, đã ở speed 0.96): shot 15 (+0.5 s, Apollo intro), 23 (+0.1), 39 (+0.14), 68 "Feed me your light!" (277.25–278.86, tràn sang shot 69 0.36 s, chấp nhận được: tiếng gầm trùm lên sub drop), 70 (+0.4), 71 (+0.07). Shot 10-11, 37, 40, 43, 67, 84, 87, 103 chạy 0.96 (nhanh); nếu muốn giọng chậm hơn, writer cần rút các câu này.
- words.json: KHÔNG có faster-whisper model offline (huggingface bị chặn) nên là ước lượng tỷ lệ theo số ký tự trong [t_start, t_end] từng câu (sai số ~±0.2 s/từ); chính xác ở mức câu (voice-cues.csv / voice-timing.json). Chạy lại `tools/transcribe_words.py voice/voice-full.wav` khi có mạng để có từ chuẩn.
- Chưa nghe bằng tai; nhạc chưa có SFX (beam, whoosh, ratchet/lock, VS) — cột sfx ledger còn trống ở phần âm.
- Mix lại: `bash mix_draft.sh`.
