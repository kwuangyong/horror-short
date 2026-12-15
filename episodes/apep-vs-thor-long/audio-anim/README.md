# Audio · Tập #011 apep-vs-thor-long
- 144.25 s, 338 từ, 44 đơn vị thoại. Lời dẫn `en-US-ChristopherNeural` (+12%, -10Hz, nghỉ 0.32-0.35 s, 3 lớp dark).
- Apep: en-GB-RyanNeural, 4 lớp (chính hạ pitch, bóng trầm 0.70x, lớp rít 40 ms, vọng hang); apep_whisper: 3 lớp thì thầm lệch 40 ms. Thor: en-US-GuyNeural, boom 95 Hz + bóng trầm + reverb sảnh; thor_hoarse: khàn, khô. Bé: en-US-AnaNeural thì thầm.
- Nhạc (`make_music.py`, đọc `cues.json` do `anim/make_timeline.js` ghi): trống 125 BPM, ratchet/lock/VS, SFX nạp + phóng beam theo `fx`, whoosh slash/orbs, Bass drop Impact Frame tại 71.36 s (#43) và 112.13 s (#64), nhạc tắt phụt ở 132.23 s (trước #75), im lặng giữ #77, thì thầm ở 139.58 s.
- Mix -14.3 LUFS, TP -1.4 dBTP.
## Dựng lại
python3 make_voice.py && python3 post_voice.py && node ../anim/make_timeline.js && python3 make_music.py && bash mix_test.sh
