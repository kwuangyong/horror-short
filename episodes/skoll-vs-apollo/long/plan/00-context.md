# Bối cảnh chung cho "công ty 20 agent" — Kế hoạch bản LONG: Sköll vs Apollo

**Nhiệm vụ của cả công ty: CHỈ TƯ DUY & LẬP KẾ HOẠCH. Không viết kịch bản đầy đủ, không dựng, không gọi API trả phí, không commit.**

## Yêu cầu của chủ kênh (2026-12-13)
- Chuyển tập #010 **Sköll vs Apollo** (bản Short dọc 9:16, 142.6 s, 79 cảnh, engine SVG khớp xương `tools/anim`) sang **bản LONG YouTube ngang 16:9, 8–10 phút**.
- Dùng **style B8 "Greek Mythology"** của repo MIT `kaomei/stickman-video-director`: hoạt hình 2D **vẽ nguyên tư thế (whole-cel)**, viền nâu/đen dày, cel màu có bóng theo nhóm, nhân vật mặt biểu cảm, nền nhiều lớp chi tiết, camera có đích & điểm dừng, sổ cảnh (shot ledger), duyệt theo cổng: proposal board → keyposes → preview ngắn → render.
- Ảnh tham chiếu: `character-style-board.jpg`, `shot-language-board.jpg`, `olympian-pantheon-board.jpg` (cùng thư mục). Trích luật B8: `_b8-ref-excerpt.md`. Ghi chú repo: `docs/11-phong-cach-b8-tham-chieu.md` (trên nhánh origin/claude/b8-style-reference; nội dung chính: B8 sáng & ấm, muốn dùng cho kinh dị thì giữ họ nét, đổi bảng màu/ánh sáng/nền; bản thử vẽ thuần Python ước đạt 40–50% chất lượng).

## Tài liệu tập gốc (đọc được)
- `episodes/skoll-vs-apollo/00-brief.md` (tổ hợp A1+B1+C8, 5+5 sức mạnh có nguồn, đứa bé ở Delphi, kết lửng vòng lặp vĩnh cửu)
- `episodes/skoll-vs-apollo/script-anim.md` (kịch bản Short), `01-research.md`, `01-research-powers.md`, `review.md`
- Luật kênh: `CLAUDE.md`, `docs/07-format-battle-spin.md` (luật Short), `docs/10-luat-playbook.md`, `docs/research/playbook/`, `docs/09-kho-nhan-vat.md`

## Ràng buộc thực tế
- **Ngân sách sinh ảnh**: vidIQ còn 170 credit (~9 ảnh Nano Banana 18 cr/ảnh; GPT Image 12 cr). B8 gốc vẽ cel bằng AI (nano-banana). Bản 8–10 phút cần ước 100–200 cel + 30–60 nền. Lựa chọn: (a) chủ kênh cấp API key Gemini/nano-banana (host *.googleapis.com được phép qua proxy); (b) vẽ bằng code (Python/PIL hoặc SVG) theo họ nét B8 — chất lượng thấp hơn; (c) lai: AI cho cel chủ chốt + code cho lớp phụ/FX; (d) nạp thêm credit.
- Môi trường: container Linux cloud, có Python, Node, FFmpeg, Chromium/Playwright, edge-tts (giọng hiện dùng), engine `tools/anim` (SVG khớp xương, Sakuga FX: beam, orbs, pillar, slash, rise, eclipse…).
- Đội sản xuất có sẵn: Boss (Opus), scout (Haiku), writer (Sonnet), producer (Sonnet).
- Luật kênh không đổi: không máu/gore, chỉ nhân vật thần thoại PD, đứa bé an toàn, phụ đề không đè mặt.
- Luật Short (HP/ROUND cấm, 70–85 cảnh, 120–150 s) KHÔNG tự động áp cho long; cần đề xuất luật riêng cho long.

## Cách làm việc giữa các agent
- Vòng 1: 10 phòng ban viết đề xuất vào `long/plan/r1-<phong-ban>.md` (≤ 700 từ, tiếng Việt, gạch đầu dòng, có số liệu cụ thể, nêu rủi ro & điều mình không chắc).
- Vòng 2: 10 người phản biện đọc TẤT CẢ file r1, viết `long/plan/r2-<vai>.md` (≤ 600 từ): chỉ ra mâu thuẫn giữa các phòng ban, giả định sai, chi phí/thời gian bị đánh giá thấp, và đề xuất sửa cụ thể. Phản biện phải nêu tên file r1 bị phản biện.
- Boss (Opus) tổng hợp thành `long/plan/PLAN.md`.
