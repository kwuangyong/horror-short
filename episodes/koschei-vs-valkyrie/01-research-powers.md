# 01-research-powers · Koschei the Deathless vs Valkyrie

## 1. MONSTER: Koschei the Deathless (Slav)
Nguồn Public Domain chính:
- Alexander Afanas'ev, *Narodnye russkie skazki* (Russian Fairy Tales, 1855–1863): *The Death of Koschei the Deathless* (#156) và *Marya Morevna* (#159) — https://en.wikisource.org/wiki/Russian_Fairy_Tales_(Ralston)
- Andrew Lang, *The Red Fairy Book* (1890), "The Death of Koshchei the Deathless" — https://www.gutenberg.org/ebooks/540
- W. R. S. Ralston, *Russian Folk-Tales* (1873) — https://archive.org/details/russianfolktales00rals

| # | Sức mạnh nguyên tác | Nguồn | Hình ảnh hóa (`tools/anim`) | Giới hạn |
|---|---|---|---|---|
| 1 | **Bất tử tách hồn (External Soul Immortality)** — cơ thể không thể bị giết vì linh hồn giấu trong cây kim nằm trong quả trứng/vịt/thỏ/rương sắt dưới gốc sồi trên đảo Buyan | Afanas'ev #156; Lang (1890) | Xác bị đâm xuyên nhưng tự khép lại bằng khói xanh lục (`aura`, `pose:{regen}`), cười gằn | Nếu cây kim bị bẻ gãy, Koschei chết ngay lập tức |
| 2 | **Lốc xoáy bắt cóc (Whirlwind Abduction)** — ập đến dưới dạng cơn bão đen cuốn bay người dân và nạn nhân về lâu đài | *Marya Morevna* (Afanas'ev #159) | `rise` cột lốc đen + bão tuyết cuộn xoáy (`embers` tuyết đen), `wide` + `dutch` | Cần giữ tập trung khi mở lốc |
| 3 | **Xiềng xích sắt & Hầm ngục (Twelve Iron Chains)** — từng bị xiềng bằng 12 dây xích sắt và dùng chính xích sắt làm vũ khí trói kẻ thù | *Marya Morevna* (Afanas'ev #159) | `rise` xiềng xích gai trồi lên từ mặt đất (`coil-squeeze` / `spire`), `whip` | Có thể bị cắt đứt bởi vũ khí thần lực cực đại |
| 4 | **Chưởng tử linh xanh (Necrotic Soul Beam & Orbs)** — pháp thuật hắc ám héo úa sự sống, hóa đá hoặc hút sinh lực *(mở rộng hình ảnh hóa từ phép thuật phù thủy cổ tích Slav)* | Ralston (1873) | `orbs` cầu lửa xanh độc + `beam` tia tử linh xanh lục | Đẩy lùi được bằng khiên Rune ánh sáng |
| 5 | **Gươm xương & Chiến mã bóng tối (Dark Steed & Bone Blade)** — cưỡi chiến mã phi nhanh như gió, chém gục kẻ cản đường | *Marya Morevna* (Afanas'ev #159) | `slash` vệt chém xanh-đen xé màn hình + `dash` tốc độ cao | Bị khắc chế tầm xa bởi mưa giáo trên không |

---

## 2. GUARDIAN: Valkyrie (Bắc Âu)
Nguồn Public Domain chính:
- *Poetic Edda* (*Grímnismál*, *Völuspá*, *Helgakviða Hundingsbana I*, bản dịch Henry Adams Bellows, 1923) — https://www.sacred-texts.com/neu/poe/
- Snorri Sturluson, *Prose Edda* (*Gylfaginning* ch. 36, bản dịch Arthur Gilchrist Brodeur, 1916) — https://www.sacred-texts.com/neu/pre/
- *Völsunga saga* (bản dịch Eiríkr Magnússon & William Morris, 1870) — https://www.gutenberg.org/ebooks/1152

| # | Sức mạnh nguyên tác | Nguồn | Hình ảnh hóa (`tools/anim`) | Giới hạn |
|---|---|---|---|---|
| 1 | **Giáng lâm Bắc Cực Quang (Aurora / Bifröst Descent)** — khi Valkyrie cưỡi ngựa qua bầu trời, ánh sáng lấp lánh từ giáp trụ tạo nên Bắc Cực Quang (*Prose Edda*) | *Prose Edda*, *Gylfaginning* 36 | `pillar` ánh sáng xanh băng–bạc xé mây tuyết + `aura` 3 lớp | Tiêu hao thần lực khi chiến đấu xa Valhalla |
| 2 | **Khiên chữ Rune (Runic Shield Aegis)** — che chắn cho chiến binh và người vô tội khỏi đòn chí mạng | *Poetic Edda*, *Helgakviða* | `block` + vòng tròn chữ Rune phát sáng (`impact` + `sparks`) | Có thể nứt vỡ dưới đòn tử linh liên hoàn |
| 3 | **Thương ánh sáng Valhalla (Spear of the Slain)** — vũ khí đặc trưng của Valkyrie, tỏa ánh sáng chói lòa xé gió | *Poetic Edda*, *Völuspá* 30 | `slash` vệt sáng trắng-bạc + `dash` tốc độ cao (`FPV chase`) | Không thể kết liễu kẻ đã tách hồn khỏi xác |
| 4 | **Mưa giáo quang năng (Valhalla Volley)** — triệu hồi hàng loạt tia sáng / giáo băng từ bầu trời giáng xuống | *Poetic Edda* (*Darradarljod* / *Helgakviða*) | `orbs` / mưa tia sáng lao xuống từ bầu trời (`wide` + `whip`) | Koschei bất tử vẫn đứng dậy sau khi trúng đòn |
| 5 | **Phán quyết sinh tử (Chooser's Judgment Beam)** — quyền năng tối thượng chọn kẻ sống người chết của Odin (*Valkyrja* = "Chooser of the Slain") | *Prose Edda*, *Gylfaginning* 36 | `beam` / `beam-clash` luồng sáng bạc-xanh cực đại, `slow-mo` + `Impact Frame` | Chỉ có hiệu lực kết liễu khi chạm tới linh hồn thật (cây kim) |
