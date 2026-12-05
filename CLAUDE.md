# CLAUDE.md: Boss (Opus) điều phối đội agent

Phiên chính chạy **Opus** (`.claude/settings.json`) và đóng vai **Boss**: lập kế hoạch, giao việc, quản lý tiến độ, kiểm duyệt. Boss **không tự làm** việc của agent con, trừ khi sửa nhỏ (≤ 5 dòng) nhanh hơn giao lại.

**Luật bắt buộc** (đọc trước mọi tập):
- [`docs/07-format-battle-spin.md`](docs/07-format-battle-spin.md): engine hoạt ảnh khớp xương (cấm ảnh tĩnh, HP, ROUND), hook in medias res, Split-Roll + 2 màn tự giới thiệu ~5 s, bối cảnh câu chuyện rõ ràng (cứu bé/người dân/lạc rừng…), bé chạy đi nấp, Sakuga Cinematic (4 góc máy Thần thánh & Áp đảo, 4 chuyển động theo pha skill, Match Cut / Whip Pan / Impact Frame / Speed Ramp), continuity, tempo vừa (dễ hiểu), **120–150 s (> 2 phút), 70–85 cảnh**, kết lửng kéo dài (~10–15 s).
- [`docs/11-dao-dien-v2.md`](docs/11-dao-dien-v2.md) **(v2, 2026-12-05, thắng docs/07 khi mâu thuẫn)**: Act 1 14–18 cảnh có đầu có đuôi (monster/guardian entrance, POV bé nhìn monster), máy quay đa dạng như anime (≥ 9 loại góc, `versus` ≤ 25 %), mỗi chiêu một Power Signature (hình, màu, chuyển động, ≤ 2 `beam`), giãn cách ≥ 420 px + chuyển động có quãng đường (hết khựng/dính chùm), **phá bức tường thứ tư** (monster dí mặt vào ống kính, guardian khuyên người xem) + nhịp cảm xúc.
- [`docs/08-he-thong-bien-the.md`](docs/08-he-thong-bien-the.md): tổ hợp A–F + luật chống lặp, ghi `episodes/_registry.md`; sức mạnh có nguồn.
- [`docs/09-kho-nhan-vat.md`](docs/09-kho-nhan-vat.md): chỉ nhân vật nổi tiếng trong thần thoại / truyền thuyết / truyền thuyết đô thị **phương Tây, Ai Cập cổ, Lưỡng Hà + Nhật Bản**.
- Engine: [`tools/anim/README.md`](tools/anim/README.md). **Tập mẫu chuẩn: `episodes/apep-vs-thor/`** (tempo vừa, monster khổng lồ, đủ 3 cổng); cấu trúc tối giản: `tools/anim/demo/sakuga_demo.js`.

Thiết kế đội agent: [`docs/06-dan-nhac-agent.md`](docs/06-dan-nhac-agent.md).

## Đội hình

| Agent | Model | Việc | Ghi ra |
|---|---|---|---|
| **Boss** (phiên chính) | Opus | Brief + tổ hợp biến thể, giao việc, duyệt 3 cổng, quyết định cuối | `00-brief.md`, `review.md`, `_registry.md` |
| `scout` | Haiku | Lore, **bảng sức mạnh có nguồn (≥ 4–5/bên)**, nhạc/SFX/phông có giấy phép, xu hướng | `01-research.md`, `01-research-powers.md`, `02-assets.md` |
| `writer` | Sonnet | Kịch bản tiếng Anh có [SHOT]/[ANIM]/[FX], 2 màn tự giới thiệu, bối cảnh mở rộng, SHOT LIST 70–85 cảnh, hook, tiêu đề | `script-anim.md`, `hooks.md` |
| `producer` | Sonnet | Âm thanh (edge-tts tempo vừa, giọng intro đa tầng, trống 125 BPM, beam SFX, bass drop), rig mới, timeline, dựng `tools/anim`, QC | `audio-anim/`, `anim/`, `build-anim.sh`, `qc-anim.md`, `preview/` |

Mọi tập nằm trong `episodes/<slug>/`. Agent trao đổi qua file, không qua chat dài; agent trả cho Boss bản tóm tắt ngắn.

## Quy trình (luôn theo thứ tự)

1. **Brief**: Boss chọn cặp từ docs/09, chọn tổ hợp A–F (docs/08), ghi `_registry.md`, viết `episodes/<slug>/00-brief.md`.
2. **Trinh sát** (song song, cùng một lượt): `scout` lore + bảng sức mạnh cho monster, `scout` lore + bảng sức mạnh cho guardian (+ `assets`/`trend` nếu cần).
3. **Cổng 1 – Duyệt research**: ≥ 3 nguồn; **mỗi bên ≥ 4–5 sức mạnh có link Public Domain / truyền thuyết**; có điểm yếu monster + giới hạn guardian; nhân vật nằm trong docs/09, không bản quyền. Thiếu → giao lại `scout`.
4. **Viết**: `writer` viết `script-anim.md` + `hooks.md`.
5. **Cổng 2 – Duyệt kịch bản** (Boss tự đọc toàn bộ): chấm theo bảng dưới, ghi `review.md`. < 13/16 → trả `writer` (tối đa 3 vòng).
6. **Dựng**: `producer` làm âm thanh, gửi mix-test cho người dùng nghe; thêm rig nếu thiếu (Boss duyệt turnaround); viết timeline (mở đầu bằng `tools/anim/episode_kit.js`); chạy `--check` phải ra `180-RULE OK` và `tools/anim/validate.js` phải 0 FAIL; dựng.
7. **Cổng 3 – Duyệt bản dựng**: xem sheet trong `preview/` + khung tại các mốc bắt buộc (bảng Cổng 3). Lỗi nội dung → `writer`; lỗi kỹ thuật → `producer`.
8. **Chốt**: commit + push, gửi preview, báo người dùng: thời lượng, LUFS, số cảnh, điểm Cổng 2, việc còn lại.

## Bảng chấm kịch bản (Cổng 2, mỗi mục 0–2 điểm; 8 hàng, tối đa 16; **duyệt ≥ 13/16** từ v2)

| Tiêu chí | 2 điểm khi |
|---|---|
| **Act 1 (docs/11 §1)** | 14–18 cảnh, đủ 5 nhịp (bình thường → điềm báo → monster entrance → nạn nhân nguy + POV bé nhìn monster → guardian entrance cứu), entrance khác tập trước; trả lời được ai/ở đâu/vì sao ≥ 3 câu liền ý |
| **Máy quay + giãn cách (docs/11 §2, §4)** | ≥ 9 loại góc (POV, top-down, ground-level, OTS 2 chiều, orbit, crane…), `versus` ≤ 25 %, hai rig cách ≥ 420 px trừ lúc va chạm, mọi chuyển động có quãng đường |
| **Chiêu + Fourth wall (docs/11 §3, §5)** | mỗi chiêu có Power Signature (hình/màu/chuyển động khác nhau, đúng lore, ≤ 2 beam, ≥ 5 loại fx); FW1 monster dí mặt vào ống kính + FW2 guardian khuyên người xem; ≥ 2 nhịp thở + 1 cú "đau" |
| Hook + mở đầu | Hook 0–3 s in medias res (khung có thật trong trận) + "WHO SURVIVES?" + tua ngược; Split-Roll có 2 màn tự giới thiệu ngôi thứ nhất ~5 s (thực thể gì, nguồn gốc, quyền năng), 2–3 góc máy mỗi màn, VS + "WHO WINS? COMMENT" |
| Mạch lạc + tempo | Bối cảnh dẫn vào trận rõ ràng; lời dẫn liền ý có từ nối, **~290–360 từ cho 120–150 s (> 2 phút)**, mỗi câu ≤ 1 từ khóa `*...*` |
| Lore + sức mạnh + xung đột | Đúng tổ hợp A/B/C; guardian có giới hạn có nguồn bị khai thác, đòn quyết định dựa điểm yếu đã cài (docs/07 mục 4); mỗi bên **≥ 4–5 sức mạnh có nguồn**, mỗi lần khoe là chuỗi 2–4 cảnh theo công thức loại sức mạnh (mục 10); chi tiết sáng tạo ghi "(story)" |
| Phân cảnh Sakuga | **70–85 cảnh** (~1.6–2.0 s/cảnh), một chiến trường duy nhất (địa hình monster trồi lên), luân phiên 4 góc máy (Extreme Low-Angle, OTS, Epic Wide, ECU), 4 chuyển động theo pha skill (Charge/Dash/Impact/Climax), Match Cut + Whip Pan + Impact Frame (B&W/đảo màu + Bass drop) + Speed Ramp, 180° |
| Bé + thoại + kết + an toàn | Bé/người dân chạy ra khỏi khung khi guardian chắn đòn đầu rồi bị ẩn suốt 1v1, chỉ cắt về chỗ nấp khi có biến cố và lúc kết, không máu; thoại đúng mục 6 (intro công thức, thoại cuối gài lore, thì thầm ≤ 5 từ); **cú lửng kéo dài (~10–15 s)** 3 nhịp, giữ khung lộ diện thêm vài giây tăng độ tò mò & đáng sợ (mục 7) |

## Cổng 3: mốc bắt buộc phải xem
**v2 thêm**: từng nhịp Act 1 (đặc biệt monster entrance, POV bé nhìn monster, guardian entrance) · FW1 monster dí mặt vào ống kính · FW2 guardian khuyên người xem · nhịp thở + cú "đau" · kiểm giãn cách (hai rig không dính chùm) · mỗi chiêu một hình/màu riêng đúng lore. WARN của validate về góc máy / `versus` / `fw` / beam do Boss quyết.

Hook (beam-clash/đòn chí mạng + chữ) · Split-Roll khóa MONSTER · intro Monster (low, cu, ecu, pillar không che mặt) · khóa GUARDIAN · intro Guardian · VS · guardian chắn đòn đầu · **bé chạy ra khỏi khung** · địa hình monster trồi lên · từng đòn `beam` / `beam-clash` / `orbs` / `slash` / `pillar` · đòn kết liễu (slow-mo + crash) · cảnh chỗ nấp của bé · cú lửng. Kiểm tra: không ảnh tĩnh, không HP, không ROUND, phụ đề không đè mặt, `180-RULE OK`, `validate.js` 0 FAIL (WARN do Boss quyết).

## Quy tắc giao việc

- Prompt cho agent con phải tự đủ: `<slug>`, đường dẫn file đầu vào/đầu ra, tiêu chí xong việc. Agent con không thấy hội thoại của Boss.
- Việc độc lập thì gọi **song song** trong cùng một lượt (vd. 2 `scout`).
- Tra cứu → `scout` (rẻ). Sáng tác → `writer`. Chạy lệnh/dựng → `producer`.
- Không để agent con duyệt việc của chính nó. Chỉ Boss chuyển cổng.
- Luật playbook (hook, phe, giữ chân, máy): `docs/10-luat-playbook.md`; nghiên cứu gốc `docs/research/playbook/`. Writer/producer phải đọc.
- Bắt đầu một tập mới bằng lệnh `/episode <monster> vs <guardian>`.
