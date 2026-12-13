# r2-integration: Mâu thuẫn liên phòng ban (r1)

| Chủ đề | File A | File B | Đề xuất chốt + lý do |
|---|---|---|---|
| Thời lượng | story/camera: 540 s (biên 8:30–9:30) | pm/youtube: 8–10 phút; youtube dự phòng 6–7 phút | Chốt 9:00 (biên 8:30–9:30): đủ mid-roll (≥8 phút), không phình |
| Số cảnh | story 105–125 | camera ~158; cast 110–130; pm 110–140 | Chốt ~130 (4,2 s/cảnh): camera tính theo nhịp, story/pm theo cel; 158 vượt ngân sách |
| Số cel/nền | cast 140 (vừa); budget ~150; tech 150–200 cel + 40–60 nền | pm 60–100 ảnh mới sau tái dùng; camera ~160 nền/cel-set | Chốt ~140 cel duyệt + ~25 nền (nền tái dùng parallax) |
| Từ/wpm | story ~1.050 từ (~117 wpm tính cả lặng) | audio 750–950 từ, 125–135 wpm, giọng phủ 60–65% | Chốt ~900 từ, 130 wpm: 1.050 lệch trần của audio |
| Số sức mạnh | story/youtube: 5+5 | lore: 6+6 (Hati-Echo, Paean Healing) | Giữ 5+5 có nguồn; Hati chỉ làm cameo (story), Paean bỏ vì Apollo không rời trận để chữa bé |
| Cast phụ | lore: Hati (bóng), Sól+xe, Artemis 1 câu | cast: Hati 0 cel, Sól 2, dân 3 (tùy chọn); story: không dân, Sól/Ragnarök chỉ tiên tri | Hati = bóng/phụ đề, Sól = 1–2 cel silhouette trong cảnh tiên tri, bỏ dân và Artemis (tiết kiệm cel) |
| Re-hook | story 25–30 s | camera 15–20 s (+2 micro-hook/lore); youtube 60–90 s/chương | Hai tầng: đổi cảnh/góc 15–20 s; câu hỏi mở 30 s; lật kèo/chương 60–90 s |
| Cấu trúc/số chương | story P0–C8 (9 khối); youtube 6 chương, lore trước 3:15 | lore 4 khối giải thích ~200 s; camera 5 đoạn; tech render 8–10 chương | Dùng bản story (bé vào trận từ 72 s) làm xương; youtube chỉ đổi tên chương để mô tả; render chia theo chương story |
| Tỷ lệ lore | youtube 35% lore; lore 35–40% | story ~25%; camera 195 s (36%) | Chốt ≤30% (~160 s), tối đa 3 khối lore, phần lớn chồng hình trận; C2 rút 55→40 s nếu preview chậm |
| Bé trong hook | youtube: bé chạy ở 12–30 s | story: bé chạy nấp ~118 s, ẩn suốt 1v1 | Theo story (luật an toàn Short); hook chỉ cho thoáng 1 s |
| Độ phân giải/cel | tech 1080p30, cel 2048, nền 2752x1536; 60 fps không | camera: cel ≥3840 ngang, push chỉ ~1,1x; tech bù pan 1,3x | Chốt 1080p30 xuất; cel 2048, giới hạn push ≤1,15x; 1440p chỉ nếu dư |
| Họ nét | art: Midas chính, Pantheon xa/đám đông, không trộn trong khung | cast: dân silhouette; tech: không nêu | Khóa Midas toàn phim; bỏ Pantheon vì dân đã bỏ |
| Engine trận | tech: B8 runtime + FX overlay từ tools/anim | camera: có thể giữ rig SVG cho trận; cast: whole-cel đổi pose; story: đòn 5–8 cảnh | Phương án lai: cel B8 cho lore/hậu trận, trận B8 cel + FX engine; rig SVG chỉ làm dự phòng nếu preview 20 s không đủ nhịp |
| Kết lửng | story 35 s (hold 8 s) | camera kết+CTA 55 s; audio 4–6 s lặng; luật kênh ~10–15 s | Chốt 25 s (lặng 4–6 s + hold 8 s + thì thầm + CTA); 35 s quá xa luật |
| Nguồn vẽ/thử | budget: 5+4 ảnh thử; art/cast/pm: 170 cr gần hết | pm: lát cắt dọc dùng hết 9 ảnh | Thử 5 ảnh (90 cr) trước, lát cắt sau khi có key |
| Vai mới | pm: thêm illustrator | các file khác không nêu | Chấp nhận, nhưng không tự duyệt |

## Quyết định chỉ chủ kênh chốt
1. Cấp API key Gemini (hoặc nạp credit)? Quyết định cả kế hoạch; không có thì hạ xuống 50–60% B8.
2. Ngân sách tối đa (budget đề xuất ≤ 70 USD gồm dự phòng) và chấp nhận điều khoản thương mại hóa ảnh AI.
3. Mức tối của B8-dark (art/pm) và thumbnail ấm có hợp kênh không.
4. Giấy phép edge-tts khi bật kiếm tiền; đổi sang Kokoro/giọng người?
5. Chọn 9:00 hay bản ngắn 6–7 phút không mid-roll (rủi ro retention).
6. Nhân vật phụ (Hati, dân, Artemis) và 5+5 hay 6+6.
7. Có làm series long tập cũ sau 7–14 ngày dữ liệu không.
