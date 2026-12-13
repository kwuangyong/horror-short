# r1 · Giám đốc âm thanh — bản LONG 8–10 phút

## 1. Giọng dẫn
- Bản Short: 336 từ / 142 s ≈ 142 wpm (edge-tts Christopher +12%, pitch −10Hz, qua `voice_fx` kiểu deep). Với long nên **tụt xuống 125–135 wpm** (rate +0…+4%): tempo "vừa" nhưng có chỗ thở. Mục tiêu ~**750–950 từ cho 9 phút** (voice phủ ~60–65%, còn lại là nhạc/SFX/khoảng lặng). Không viết 1300 từ.
- edge-tts **đủ về kỹ thuật** (không giới hạn 10 phút nếu cắt theo đơn vị câu như `make_voice.py`, ~28 → ~150 đơn vị). **Mệt tai: có.** Giọng Neural đơn điệu, nhịp câu đều, pitch −10Hz + lớp bass tích lũy gây ù sau ~3 phút. Giảm bằng: (a) đổi giọng theo chương (Christopher chương 1–2, Ryan/Thomas GB cho chương "lore Bắc Âu", Guy cho chương Hy Lạp) — nhưng chỉ nếu kịch bản kể theo chương; (b) pitch −4…−6Hz thay −10Hz, bớt layer bass; (c) thêm nhịp nghỉ 0,5–1,2 s giữa đoạn, câu thì thầm xen kẽ; (d) rate biến thiên theo cảm xúc.
- Phương án nâng cấp (chủ kênh quyết): ElevenLabs/Kokoro blend (docs/05). Kokoro offline, Apache-2.0, miễn phí → **đề xuất chạy thử A/B 60 s** trước khi chốt. Không chắc: Kokoro cần tải model qua proxy (host chưa kiểm).
- Rủi ro: edge-tts cần `speech.platform.bing.com`, dịch vụ không chính thức, có thể bị chặn/đổi; nội dung thương mại hoá (bật kiếm tiền) về giấy phép TTS **không rõ ràng** → cần chủ kênh chấp nhận hoặc dùng Kokoro/tự đọc.

## 2. Giọng nhân vật
- Tái dùng nguyên: `skoll` (Ryan −14%/−24Hz, 4 lớp), `skoll_whisper`, `apollo` (Guy, reverb đền), `kid` (Ana). Chúng đã được duyệt Cổng 3.
- Long cần **thoại dài hơn** (Short toàn câu 3–6 từ): Sköll méo 4 lớp nói câu >12 từ sẽ nghe đục → với thoại dài giảm lớp sub-octave xuống 50%, giữ consonant rõ, phụ đề bù.
- Thêm giọng phụ nếu có chương dân làng/lore: 1 giọng nữ GB (Sonia) + 1 nam già (Thomas). Bé chỉ 3–5 câu, thì thầm, giữ nguyên.
- Mọi giọng đi qua `post_voice.py` + chuẩn hoá −23 LUFS riêng trước khi mix để Sköll không át người dẫn.

## 3. Nhạc nền theo chương (không lặp 125 BPM)
Đề xuất 6 "cue" (chương dài tuỳ kịch bản):
1. Mở/hook: bản Short (beam-clash, bass drop) — tái dùng.
2. Lore/Delphi trước trận: ambient, đàn lyre + pad chậm 60–70 BPM, không trống.
3. Dẫn vào trận / bé chạy: ostinato căng 90 BPM, sub-drone.
4. Trận 1 (bắn cung/gai rừng sắt): trống 125 BPM (tái dùng `make_music.py`).
5. Trận 2 (nhật thực): đổi key + tempo 140 BPM hoặc half-time 70, choir tổng hợp.
6. Kết liễu → kết lửng: tái dùng cue dawn + tắt phụt + drone thì thầm.
- **Nguồn**: ưu tiên (1) **nhạc sinh bằng code** (đã có `make_music.py`; không vướng bản quyền, nhưng kém "film"); (2) **CC0/PD**: Kevin MacLeod (CC-BY, cần ghi credit), Incompetech, FreePD (CC0), Pixabay Music (license riêng, cần kiểm khi bật kiếm tiền), YouTube Audio Library (chỉ dùng được trong YouTube); (3) vidIQ `generate_music` tốn credit → **không dùng** (còn 170 cr dành cho ảnh). Cần scout xác nhận từng bài, lưu URL + license vào `02-assets.md`. Không chắc: chất lượng "nhạc procedural 10 phút" có đủ cinematic không → làm thử cue 2 và 5 để nghe.
- Crossfade 2–4 s giữa cue, hoặc cắt cứng theo Impact Frame/Match Cut.

## 4. SFX & ambience
- Tái dùng: beam charge/clash, ratchet, lock slam, VS smash, bass drop, whoosh, rumble Ironwood (đều trong `music.wav`; tách ra stem riêng để tái dùng — việc cần làm: xuất SFX thành file riêng, hiện bị trộn chung).
- Mới cần: gió núi Delphi (noise lọc + LFO, loop 30 s, đổi theo cảnh), **rừng sắt Járnviðr** (kim loại ken két, rít gió trong lá thép, sinh bằng resonant noise + pitch drop), lửa/cháy, đá đổ, bước chân bé, tiếng cung dây, mũi tên rít, dịch bệnh (ù ù + côn trùng low), nhật thực (sub-bass tụt + hút khí đảo ngược), chim sẻ khi bình minh.
- Layer 3 tầng: ambience nền (−38 LUFS) / SFX (−20) / stinger.

## 5. Khoảng lặng
- Long **cần** khoảng lặng: 3–5 chỗ 1,5–3 s (trước đòn kết, sau khi bé trốn, trước kết lửng 4–6 s như Short). Mỗi chương kết bằng 1 nhịp thở 1 s. Khoảng lặng chỉ có ambience, không tuyệt đối câm (trừ cú tắt phụt cuối).

## 6. Loudness & phụ đề
- Mục tiêu −14 LUFS integrated, TP ≤ −1,0 dBTP, **LRA 7–10** (Short 11). Bản Short đo −15,8 LUFS/−0,5 dBTP do limiter sau loudnorm → với long: loudnorm 2 lượt **đưa limiter lên trước** hoặc đặt TP −1,5 trên bản WAV rồi mới encode AAC 256k (tránh over sau nén).
- Ducking nhạc dưới giọng 8–10 dB (sidechain `sidechaincompress`), không chỉ tăng volume giọng.
- Phụ đề: SRT + burn-in tiếng Anh. Tái dùng `words.json` (WordBoundary) cho từng từ; long nên đổi sang **câu hai dòng, 1 cụm/2–3 s**, dải thấp, tránh đè mặt. Ngoài ra xuất SRT cho YouTube (CC) và file song ngữ Việt nếu muốn.

## 7. Tái dùng từ Short
`make_voice.py`, `post_voice.py`, `voice_fx.sh` (deep/demon/whisper), `make_music.py` (trống 125 BPM, hook, split-roll, bass drop, tắt phụt, C8), `mix_test.sh`. Cần refactor: `sections.json`/`find_t` hiện neo vào câu cụ thể → tham số hoá theo timeline long.

## 8. Rủi ro / không chắc
- Thời gian render: 150 đơn vị edge-tts × FX ffmpeg ≈ 15–25 phút; ổn.
- Nhạc procedural 9 phút dễ nghe "rẻ"; cần ngân sách thời gian cho thiết kế cue.
- Giấy phép edge-tts khi thương mại hoá chưa rõ.
- Chỉ nghe thử được qua chủ kênh; tôi không tự đánh giá "mệt tai" bằng tai.
