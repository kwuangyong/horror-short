# Audio Pipeline · Tập #010: Sköll vs Apollo

## Thông số
- **Thời lượng**: `142.64 s` (2m22s) · **336 từ** (`words.json`) · **28 đơn vị thoại** (`units.json`).
- **Lời dẫn**: `en-US-ChristopherNeural` (rate `+12%`, pitch `-10Hz`, dark cinematic 3-layer blend).
- **Giọng nhân vật đa tầng**:
  - `skoll`: `en-GB-RyanNeural` (`-14%`, `-24Hz`) — 4 lớp: chest boom 90Hz + sub-octave 0.66x + rít trễ 38ms + cavern echo.
  - `skoll_whisper`: `en-GB-RyanNeural` (`-26%`, `-20Hz`) — khô, sát tai cho câu thì thầm kết lửng C8 (*"The hunt never ends."*).
  - `apollo`: `en-US-GuyNeural` (`-10%`, `-8Hz`) — 3 lớp: baritone + sáng hòa âm + reverb đền cẩm thạch.
  - `kid`: `en-US-AnaNeural` (`-10%`, `+4Hz`) — thì thầm mềm.
- **Nhạc & SFX (`music.wav`)**: trống chiến trận 125 BPM, sub-drone Bắc Âu, Split-Roll ratchet + lock slams + VS smash, hợp âm Đàn Lyre Vàng (Dorian/pentatonic), plasma/solar beam SFX, Impact Frame Bass Drop (1.12 s & 108.84 s), tắt phụt hoàn toàn tại `132.01 s` trước đoạn giữ khung kinh dị C8.
- **Mix**: 2-pass `loudnorm` (`-14 LUFS`, true peak `<= -1 dBTP`).

## Lệnh dựng lại
```bash
python3 episodes/skoll-vs-apollo/audio-anim/make_voice.py
python3 episodes/skoll-vs-apollo/audio-anim/post_voice.py
python3 episodes/skoll-vs-apollo/audio-anim/make_music.py
bash episodes/skoll-vs-apollo/audio-anim/mix_test.sh
```
