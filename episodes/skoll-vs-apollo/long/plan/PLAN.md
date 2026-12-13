# PLAN · Sköll vs Apollo bản LONG 16:9, style B8-dark (Boss chốt sau 20 agent)

Nguồn: 10 đề xuất `r1-*.md` + 10 phản biện `r2-*.md` trong thư mục này. Đây là kế hoạch, **chưa có gì được sản xuất hay chi tiền**.

## 1. Phán quyết của Boss (các điểm tranh cãi)

| Chủ đề | Tranh cãi | Boss chốt | Lý do |
|---|---|---|---|
| Thời lượng | 9:00 (story, retention, integration) vs 6–7' (channel, scope) vs 5–6' B8-lite (devil) | **8:30 (biên 8:00–9:00)** | Chủ kênh yêu cầu 8–10'; ≥ 8:00 mới có mid-roll; cắt lore và nhân vật phụ để không phình. Bản 6:30 là phương án dự phòng nếu lát cắt dọc chậm. |
| Số cảnh | 105–125 / 115 / 125–135 / 158 | **~120 shot** (~4.2 s/shot) | 158 vượt ngân sách cel và trái "camera có đích & điểm dừng" của B8 |
| Lời dẫn | 1.050 từ vs 750–950 | **~850 từ**, ~130 wpm khi đọc, còn lại là khoảng lặng/đòn | Tránh mệt tai 8 phút |
| Sức mạnh | 6+6 (lore) vs 5+5 | **5+5 như bản Short** | 10 đòn đã có nguy cơ lặp; Paean yếu nguồn |
| Cast | Hati, Sól, dân, Artemis, Pythia | **Sköll, Apollo, bé**; Hati chỉ là bóng/lời dẫn; Sól 1–2 cel bóng trong cảnh tiên tri | Mỗi nhân vật thêm = thêm cel + rủi ro nhất quán |
| Lore | 35–40% vs ≤ 20% | **≤ 20–25% (~110 s)**, tối đa 3 khối, mỗi khối ≤ 25 s, chồng lên hình trận | Retention + giữ chất kinh dị (r2-horror) |
| Họ nét | Midas + Pantheon | **Chỉ Midas, toàn phim** | Không trộn họ (r2-b8purist) |
| Engine trận | Rig SVG cho trận vs cel B8 toàn phim | **Cel B8 toàn phim**; FX (beam, nhật thực, mũi tên) vẽ kiểu cel có viền nâu, không glow; rung/whip/ramp/xfade làm bằng ffmpeg. Rig SVG **chỉ** là dự phòng nếu lát cắt dọc trượt ngưỡng | Chủ kênh chọn B8; trộn rig phá họ nét |
| Luật "cấm ảnh tĩnh" (docs/07) | cel B8 là ảnh tĩnh | Bản long có **luật riêng**: mỗi shot ≥ 2 lớp độc lập chuyển động có động cơ + đổi tư thế/biểu cảm; cấm chỉ zoom một ảnh; push ≤ 1.15x | Giữ tinh thần luật, hợp B8 |
| Kết lửng | 35 s / 55 s / 10–15 s | **~25 s** (bình yên giả → lặng 4–6 s → hold 8 s hàm sói sau mặt trời → thì thầm 4 từ → CTA) | Nới vừa phải so với Short |
| Kỹ thuật | 1080p/1440p, 30/60 fps | **1080p30**; cel 2048 px; nền 2752×1536; render chia 6 chương | r2-techcheck: B8 chậm, cache 64 MB → tăng 512 MB |

## 2. Cấu trúc 8:30 (khung, writer chi tiết sau)
- **0:00–0:25 Hook**: beam-clash như Short + "WHO SURVIVES?" + tua ngược + lời hứa 1 câu + 3 nhát teaser.
- **0:25–1:05 Split-Roll + 2 intro** (công thức cũ) + VS.
- **1:05–1:55 C1 Hoàng hôn lạc lối**: bé + đèn pin, mặt trời bị gặm, Apollo chắn đòn, bé chạy nấp.
- **1:55–2:35 C2 Tiên tri** (khối lore lớn nhất, ≤ 40 s, trận vẫn chạy nền): Sól bị đuổi, Ragnarök; Python + mũi tên dịch bệnh (gài bom lyre/dịch).
- **2:35–3:55 C3 Apollo áp đảo**: Descent, Silver Bow, Prophecy Sight ↔ Sköll Blitz. *Mid-roll ~3:55.*
- **3:55–5:20 C4 Lật kèo**: Spires, Howl + Orbs, Devour → nhật thực toàn phần, Eclipse Beam. Insert bé ≤ 3 s. Đỉnh tuyệt vọng ~5:00.
- **5:20–6:30 C5 Đáy & pivot**: lặng 4–6 s, Lyre phá thế, rút Plague Arrow. *Mid-roll ~6:30.*
- **6:30–7:25 C6 Cao trào**: beam-clash dài, speed ramp, Impact Frame + bass drop; giải tỏa "chưa trọn".
- **7:25–8:05 Hậu trận**: bé ra, "Never trust a quiet dawn."
- **8:05–8:30 C8 kết lửng** (~25 s).
- Nhịp giữ chân 3 tầng: đổi cảnh 4–6 s · câu hỏi mở mỗi ~30 s · re-hook chương 60–90 s. Mỗi chương gieo 1 "mầm sợ" 2–3 s.

## 3. Mỹ thuật B8-dark
- Giữ: viền nâu #2B1A12, cel shading theo nhóm, mặt biểu cảm, tay tròn cổ tay hẹp, nền 3 lớp ánh sáng có hướng, vẽ nguyên tư thế.
- Nới: bóng tím chàm (đáy #14101A, không đen thuần), rim đỏ #B3362B, corona vàng; mặt/silhouette nhân vật phải giữ ≥ 40% mảng sáng.
- Sköll: khối tối nhất khung, chỉ lộ mắt đỏ + răng kem, viền dày 1.5x, 3 biểu cảm; bé không thấy rõ mặt Sköll trước C8.
- Cấm: glow/bloom, filter tối phủ cả cảnh, họ Pantheon, che lỗi tư thế bằng FX, máu.
- Bảng hex cho 3 không gian và prompt "B8-dark style anchor" ở `r1-art.md` §2, §5.

## 4. Âm thanh
- 4 cue nhạc (ambient lyre · ostinato 90 BPM · trống 125 BPM + đổi key ở nhật thực · kết lửng), nhạc sinh bằng code hoặc CC0/CC-BY có sổ giấy phép.
- Tái dùng giọng nhân vật và `voice_fx`/`make_music.py` của Short; sửa limiter: −14 LUFS, TP ≤ −1.5.
- Giọng dẫn: **chủ kênh chọn** edge-tts (rủi ro thương mại chưa rõ) / Azure Speech / Kokoro offline; A/B thử 1 đoạn trước.

## 5. Ngân sách & nguồn ảnh
- Ước **~140 cel + ~25 nền** duyệt cuối → ~200–250 lượt sinh (tính hỏng 30–50%).
- Gemini API (nếu chủ kênh cấp key): ước **~10–50 USD**, giá phải xác nhận lại; **trần cứng 70 USD**, ~40 phiên agent.
- vidIQ: ~3.000–4.500 credit cho cùng khối lượng, hiện chỉ còn 170 → chỉ dùng cho style test.
- Thêm vai **`illustrator` (Sonnet)**: viết prompt, gọi API, sổ ảnh/ngân sách; không tự duyệt.

## 6. Lộ trình & cổng (đường găng: nguồn ảnh → keyposes → render)
- **M0 Chủ kênh quyết** (mục 8). Không có M0 thì không chi tiền.
- **M1 Song song, miễn phí + 90 cr**:
  - Spike kỹ thuật 1 ngày (r2-techcheck): đo s/frame B8, thử whip/rung/ramp ffmpeg, đặt FX lên cel, grade chung → `spike/bench.csv`, `fx-overlay-test.mp4`.
  - Style test 5 ảnh vidIQ (90 cr): sheet Sköll, sheet Apollo, nền Delphi nhật thực, cel Sköll nuốt mặt trời, cảnh ghép 2 nhân vật. Chỉ dùng tham chiếu bằng chữ và sheet tự làm, chưa đưa ảnh B8 vào prompt khi chưa rõ giấy phép assets.
  - Scout kiểm số stanza/dòng trích dẫn + link bản dịch PD; kiểm LICENSE B8 có phủ assets.
- **M2 Lát cắt dọc 2 phần** (sau khi có key): (a) Sköll 3 góc để đo nhất quán; (b) 20–30 s "nuốt mặt trời + Apollo bắn + bé nấp". **Chủ kênh duyệt #1.**
- **M3 Kịch bản + shot ledger** (writer) → Cổng 2 long → proposal board B8. **Chủ kênh duyệt #2.**
- **M4 Keyposes** toàn bộ (illustrator) ‖ âm thanh + timeline placeholder (producer). Preview 20 s. **Chủ kênh duyệt #3.**
- **M5 Render 6 chương** song song, QC, mix, thumbnail. **Chủ kênh duyệt bản cuối #4.** Commit, push.

## 7. Ngưỡng dừng (kill criteria)
- Style test: ≥ 55% ảnh dùng được và 3 góc Sköll nhận ra là cùng một con → đi tiếp; 30–55% → hạ xuống mức tối thiểu (~75 cel, bản 6:30); < 30% → dừng B8, quay lại rig SVG hoặc B8-lite chỉ cho lore.
- Spike: render > 3 giờ/10 phút hoặc FX lộ "dán" sau khi grade → sửa trước khi M2.
- Bất kỳ mốc nào: chi phí vượt 15% / 35% / 45% ngân sách tại M1 / M3 / M4 → dừng, báo chủ kênh. Trần 70 USD hoặc 40 phiên.
- Sau đăng 7–14 ngày: APV ≥ 40% và sub-gain ≥ Short → làm tập long tiếp; APV < 30% hoặc CTR dưới baseline → dừng long B8.

## 8. Chủ kênh cần quyết (trước M1/M2)
1. **Nguồn ảnh**: cấp API key Gemini (khuyến nghị) / nạp credit vidIQ / vẽ bằng code (~40–50% chất lượng)?
2. **Ngân sách trần** (đề xuất 70 USD) và đồng ý điều khoản thương mại ảnh AI.
3. Cho phép dùng **90/170 credit vidIQ** cho style test 5 ảnh?
4. **8:30** như kế hoạch, hay bản an toàn **6:30**?
5. **Giọng dẫn**: edge-tts / Azure / Kokoro?
6. Mức tối B8-dark: duyệt qua style test.

## 9. Ý kiến thiểu số được ghi nhận
- r2-devil, r2-channel, r2-scope: nên làm 5–7 phút, hoặc B8-lite (B8 cho lore, rig SVG cho trận). Boss giữ 8:30 theo yêu cầu chủ kênh, nhưng đặt 6:30 làm phương án dự phòng có ngưỡng chuyển rõ ràng (mục 7).
- r2-channel: không đổi Shorts sang B8 cho tới khi long chứng minh được hiệu quả; tối đa 1 bản long mỗi ~6 tuần.
