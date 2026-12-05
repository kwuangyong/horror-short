# Bảng sức mạnh: Karasu-tengu (GUARDIAN, tập #010)

> Scout · 2026-12-05 · Nguồn đọc được chủ yếu là **trích đoạn kết quả tìm kiếm** (xem `01-research-tengu.md` mục 6, S1–S10). `(story)` = chi tiết bịa để dẫn chuyện. Mỗi chiêu tối đa 2 màu, khác nhau giữa các chiêu.

## Bảng sức mạnh (5 sức mạnh có nguồn + power signature)

| # | Tên sức mạnh | Nguồn + link | Hình thái | Bảng màu (≤2) | Chuyển động | Âm thanh | Mẫu fx (docs/07 mục 10 / docs/07 backlog) | Giới hạn |
|---|---|---|---|---|---|---|---|---|
| 1 | **Kiếm thuật Kurama** (cận chiến, chém vòng cung) | Noh *Kurama-tengu* thế kỷ 15 (S7 https://wwwres.meijigakuin.ac.jp/~pmjs/biblio/genpei-noh.html); truyền thống Yoshitsune học kiếm ở Kurama (S2, S4) | Cận chiến | Đen tuyền + bạc lưỡi kiếm | Lướt ngang 3 nhát chém liên hoàn, kết bằng chém chéo; lưỡi kiếm vẽ vòng cung | Tiếng kiếm rít xé gió, rồi tiếng "keng" khi đỡ | `melee-combo` + `slash` | Gãy kiếm khi đỡ đòn nặng `(story)`; khinh địch khi chỉ dùng kiếm |
| 2 | **Quạt lông gọi gió** (hauchiwa) | Tengu cầm quạt lông phép, gió từ quạt (S1, S4 "magical fan"); Karasu-tengu cầm quạt (S5 `CHƯA XÁC MINH` chi tiết quạt quạ) | Vật thể + sóng (luồng gió) | Xanh gió nhạt + trắng lông | Quạt vung ngang một cú → luồng gió cong, cuốn lông đen xoáy theo, lật mặt nước | Tiếng vù gió trầm, dài | **`shockwave` gió** (cần fx mới `gust`, producer thêm vào `sakuga.js`, không dùng `beam`) | Quạt là vật phép: mất quạt → mất gió `(suy luận từ S4)`; quạt gió không thổi xa quá một vòng đầm `(story)` |
| 3 | **Bay lượn, lao từ trên cao** (xuống đòn như chim săn) | Tengu được kể bay nhờ quạt/cánh (S1, S4); hình ảnh quạ có cánh và mỏ (S5, S8) | Vật lý (lao) | Đen + xám mây | Vệt bay đường cong từ mây cao lao xuống, xòe cánh khi phanh | Vỗ cánh đập mạnh, rồi im | `follow` + `dash` (không phải fx mới) | Cánh nặng, khó bay thấp/xoay nhanh `(story)`; cánh là chỗ dễ trúng độc (xem thù địch) |
| 4 | **Biến hình / ảo ảnh phân thân** | Konjaku Monogatari (thế kỷ 12): tengu hóa thành Phật lừa tu sĩ (S1 Wikipedia Tengu, S4) | Biến đổi | Đỏ son (mặt nạ) + trắng mờ | Thân tách thành 2 bóng mờ, một bóng cười/ nghiêng đầu; bóng thật lùi xa | Tiếng niệm chú thấp, ngắt quãng, rồi im | **`transform`** (đổi hình, nứt vỡ) + bóng mờ | Ảo ảnh bị vỡ khi đối thủ tin bóng thật `(story)`; Konjaku cho thấy tengu bị lừa vì tự phụ (xem giới hạn) |
| 5 | **Thổi lửa / đốt chùa** | Konjaku: tengu đốt chùa, phá tu sĩ (S1) | Vật lý (lửa) qua gió | Cam lửa + xanh gió | Gió quạt thổi tàn lửa thành dải cuộn theo luồng gió, bám vào mục tiêu | Lốp bốp lửa, gió rít | `swarm` (tàn lửa) + `shockwave` gió | Lửa cần gió: nước/ẩm dập được `(story)`; gió từ quạt nên mất quạt là mất lửa `(story)` |

Ghi chú: #5 nối #2 để tạo "gió quạt thổi lửa đốt cổ" trong nhịp 1 (brief). Chi tiết "đốt cổ Hydra" là `(story)`, không có trong nguồn về tengu.

## Giới hạn có nguồn (bắt buộc cho nhịp lật kèo)
- **Kiêu ngạo** (có nguồn): "tengu ni naru" = trở thành tengu, chỉ người tự phụ [S, S1]. Tengu-dō: kẻ tự phụ/tà kiến rơi vào cõi tengu [S].
- **Bị hạ bởi sự tự phụ** (có nguồn): trong các bản kể sau, karasu-tengu bị Yoshitsune đánh bại một cách hài hước, vai "tự cho mình giỏi" [S5 Kappapedia]. → Dùng làm động lực: tengu coi thường Hydra, không dùng đủ lửa.
- **Bị lừa bởi hình giả** (có nguồn): Konjaku kể tengu hóa Phật để lừa tu sĩ, nên ngược lại cũng dễ bị lừa bởi người/ cảnh giả `(suy luận)`.
- **Cánh/ quạt** (story): cánh là chỗ bị độc ăn mòn; quạt bị cháy xém → mất gió tạm thời.

## Sức mạnh của Monster cần đối chiếu (không thuộc file này)
Hydra: xem `01-research-powers.md` của tập hoặc scout khác. Hydra không dùng đòn "gió" → Tengu có tầm nhìn từ trên cao, Hydra có tầm gần và độc.

## Gợi ý kịch bản (cho writer, không phải thoại chính thức)
### Guardian entrance (docs/07 mục 4.1b, chọn "bay từ trời xuống")
Mây đen dày trên đầm, một vệt đen xé mây từ trên cao rơi xuống. Cánh xòe ra, quạt gió làm mặt nước dạt, rồi Tengu đáp trên mái đền cong (cảnh `high` → `low`). Đứng nhìn xuống bé vài giây, rồi nhảy xuống chắn đòn đầu của Hydra. (Khớp docs/07 bảng 1.2.) Không dùng sấm sét để tránh trùng tập trước (nếu tập trước dùng sấm).

### FW2 (Tengu, quay mặt nhìn ống kính, ≤ 8 từ)
- Chính: **"Never drink from the marsh."** (5 từ) — khuyên tránh nước đầm. `(story)` về nội dung nước đầm, nhưng khớp "đừng tin bề ngoài" của lore tengu.
- Phương án: **"Don't trust still water at dusk."** (6 từ) — tránh nước tĩnh lúc chạng vạng.

### Thoại trong trận (≤ 6 từ)
- **"Nine heads? Nine breaths."** (4 từ) — giữ từ brief.
- Phương án: **"Pride is a blade too."** (5 từ) — hợp "tengu ni naru".

### Cách vẽ rig karasu-tengu
- **Đầu/mặt**: mỏ quạ là **cấu trúc mặt** (không phải mặt nạ che mặt) theo docs/08 mục H; mắt sáng vàng-đỏ; mặt đỏ son ở vùng má/trán nếu cần ám chỉ mặt nạ tengu.
- **Cánh**: đen, ≥ 3 lớp lông (lớp ngoài dài nhất), có khớp cánh để xòe/gập; khi lao xuống cánh gập nửa.
- **Áo**: yamabushi (mũ tokin, áo suzukake, dây buộc), màu tối trung tính để nổi cánh đen.
- **Kiếm**: dài, tsuba đơn giản, lưỡi bạc; tay cầm đỡ/chém.
- **Quạt hauchiwa**: lông đen, rìa xanh gió; tay phải cầm, vung ngang.
- **Pose khoe**: (1) đứng trên mái đền, cánh xòe, quạt giơ cao; (2) cúi người lao, kiếm chĩa xuống; (3) đứng thẳng nhìn camera, quạt hạ thấp (FW2).

## Điều CHƯA XÁC MINH
- Chi tiết hình quạt hauchiwa đúng dáng (lá/lông) — chỉ xác nhận "quạt lông phép" [S].
- Màu mặt nạ/ vảy chuẩn của karasu-tengu trong tranh cổ.
- Giấy phép ảnh tranh ukiyo-e/ bảo tàng để làm reference rig.
