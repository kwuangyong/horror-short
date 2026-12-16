# Bộ ảnh BỐI CẢNH CỔ ĐẠI + BÉ CẦM ĐUỐC + CHUYỂN ĐỘNG KIỂU STICKER · Apep vs Thor · gửi Codex

Lý do đổi: câu chuyện diễn ra ở **Karnak thời Tân Vương Quốc Ai Cập cổ**, không có đèn pin, jeep, trại khai quật. Bé cầm **ĐUỐC**; dân làng và tư tế cũng cầm đuốc. Bộ này (1) vẽ lại bé theo bối cảnh cổ đại, (2) thay các khung D có đèn pin bằng đuốc, (3) thêm cảnh dân làng/tư tế, (4) thêm các tư thế nhỏ để nhân vật **di chuyển như sticker** (chu kỳ đi, chạy).

Dùng nguyên khối **STYLE** và **KHÓA NHÂN VẬT** của `image-set-8min-codex.md` (Apep TRÁI, Thor PHẢI, râu tóc Thor đỏ, không áo choàng đỏ, không máu, không chữ), chỉ **thay phần KID** bằng khối dưới. Cùng tỉ lệ 15 : 3 : 1.

## 0. KHÓA BÉ MỚI (dán thay khối KID cũ)
```
KID (ancient Egyptian child, about 9 years old): messy dark hair with a small sidelock braid, big expressive eyes, short plain linen kilt with a narrow red sash and a short linen shawl over one shoulder, leather sandals, simple copper arm band, small scarab amulet on a cord. Carries a burning wooden TORCH (rag-wrapped pitch head, orange flame, sparks). NO flashlight, NO pyjamas, NO modern clothes, NO shoes with soles, NO jeans. Always small in the frame. No blood.
```
Ánh sáng của bé là lửa đuốc: cam ấm, nhảy nhẹ, rọi một vùng nhỏ trên đá ướt.

## A. KHUNG D PHẢI VẼ LẠI (cùng mã, cùng bố cục cũ, thay đèn pin → đuốc, bé theo khối mới) — PNG 3840×2160
| ID | Nội dung |
|---|---|
| D08 | Karnak đêm bão: bé nhỏ cầm đuốc đi theo con bọ hung vàng phát sáng giữa các cột đổ |
| D09 | Bé theo bọ hung vào sảnh ngập; ánh đuốc quét lên tường chữ tượng hình ướt |
| D18 | Bé chạy VỀ PHÍA XA khung sang PHẢI (quay lưng), đuốc cháy ngược gió, về phía sphinx đổ |
| D19 | Bóng sphinx đổ; một bàn tay nhỏ dập đuốc xuống cát, tối đen (không hiện bé) |
| D48 | Cận qua hông Thor: bé mắt to run, đuốc rung, bọ hung đậu vai |
| D63 | Chỗ nấp của bé: đuốc tắt nằm trên cát, góc khăn đỏ, đôi dép; bốt Thor bước vào khung |
| D65 | Cây đuốc nằm trên cát cháy yếu rồi sáng ấm trở lại, một bàn tay nhỏ cầm lên |
| D66 | Thor quỳ, tay bỏng, mệt; bé nhỏ cầm đuốc đứng phía sau |
| D67 | Bình minh vàng ở Karnak: dân làng và tư tế cầm đuốc đang tắt chạy qua cát tới một bóng nhỏ cầm đuốc |
| D10–D13 | giữ nguyên nếu không có đèn pin; nếu có thì đổi thành ánh đuốc |
| D45 | giữ nếu không có đèn pin |

## B. CẢNH DÂN LÀNG / TƯ TẾ (mã mới, KHÔNG có Thor/Apep) — PNG 3840×2160
| ID | Nội dung |
|---|---|
| V01 | Rìa Karnak trong mưa bão: các túp nhà gạch bùn, vài dân làng và một tư tế đầu cạo, áo lanh, cầm đuốc, đứng đếm đầu người, nhìn quanh lo lắng |
| V02 | Chiếu cói trống trong túp nhà gạch, dấu chân nhỏ ướt dẫn ra cửa vào bóng tối, một đốm sáng vàng nhỏ (bọ hung) ở xa |
| V03 | Dân làng và tư tế chạy trên cát ướt lúc bình minh, đuốc sắp tàn, hướng về tượng sphinx đổ |
| V04 | Cây đuốc của bé nằm trên cát: tư thế 1 cháy bình thường, tư thế 2 lung lay, tư thế 3 gần tắt (ba ô 1×3 trên một ảnh) |
| V05 | Cận bàn tay bé nắm cán đuốc, tay run, lửa phản chiếu, mưa |
| V06 | Khung phụ: bé đứng ở cửa sảnh ngập nhìn vào, đuốc soi ánh vàng trên mặt nước (rộng, không cận) |

## C. STICKER CẮT RỜI (nền xanh lục phẳng `#00FF00`, toàn thân, đúng quy tắc kỹ thuật của `image-set-poses-codex.md` mục 0)
Mục đích: engine dùng 4 khung luân phiên để **đi, chạy, nảy** như hoạt hình sticker. Mọi khung của một chu kỳ **cùng cỡ, cùng điểm chân, cùng chi tiết**.

| ID | Tư thế |
|---|---|
| ★KW1–KW4 | **Bé đi (hướng PHẢI), 4 khung chu kỳ bước**: tiếp xúc, hạ thấp, bước qua, đẩy; tay trái cầm đuốc nâng, tay phải đung đưa |
| ★KR1–KR4 | **Bé chạy (hướng PHẢI), 4 khung**: dáng cúi, hai chân tách, đuốc cháy ngược, khăn bay |
| KB1–KB2 | **Bé chạy quay lưng về phía xa**, 2 khung bước trái/phải (cho cảnh chạy vào chỗ nấp) |
| ★K10 | Bé giật mình lùi, đuốc giơ cao che mặt |
| K11 | Bé nấp sau tượng sphinx đổ, ló đầu, đuốc đã tắt (cắt ngang tượng, vẽ tượng bên cạnh) |
| K12 | Bé ngồi dậy trên cát, đuốc sáng ấm trở lại trong tay (sau hồi sinh) |
| K13 | Bé nhón chân, nhìn quanh |
| K14 | Bé ngã ngồi, đuốc rơi, bọ hung bay lên |
| ★V10–V12 | **Dân làng / tư tế cầm đuốc (3 người)**, mỗi người 1 ảnh: tư tế đầu cạo áo lanh trắng; người đàn ông áo lanh nâu; người phụ nữ khoác khăn; tư thế chạy hướng PHẢI |
| ★SC1–SC3 | **Con bọ hung vàng**: cánh mở, cánh khép, bay (3 khung), phát sáng vàng |
| ★TR1–TR4 | **Thor chạy (hướng TRÁI), 4 khung chu kỳ chạy**: búa cầm tay phải, râu tóc bay |
| TW1–TW2 | **Thor loạng choạng đi (hướng TRÁI), 2 khung** (sau khi bị nọc độc) |
| TJ1–TJ3 | **Thor nhảy**: ngồi xổm lấy đà, bật lên, tiếp đất nhún |
| AP1–AP3 | **Đầu Apep lắc nhẹ**: cùng pose P01, đầu nghiêng trái / thẳng / nghiêng phải (để engine nhấp nhô thân) |
| AP4–AP5 | **Lưỡi thè**: cùng pose P01, lưỡi rút / lưỡi thè ra |

## D. CÁCH GIAO
- Đẩy lên nhánh `assets/apep-vs-thor-long-ancient-v1` trong repo `kwuangyong/dark-myth`, thư mục `episodes/apep-vs-thor-long/ancient/` (PNG, kèm `manifest.csv`). Không đẩy ZIP lớn.
- Thứ tự: **★ + D08 D09 D18 D19 D48 D63 D65 D66 D67 + V01 V02 V03 trước**, rồi phần còn lại.
- Kiểm: không có đèn pin/đồ hiện đại; đuốc là đuốc thật (gỗ + vải tẩm nhựa + lửa); bé mặc đồ lanh Ai Cập; Thor luôn quay TRÁI, Apep PHẢI; nền xanh `#00FF00` phẳng ở mục C; mọi khung của một chu kỳ cùng cỡ.

## E. MÌNH SẼ DÙNG THẾ NÀO
Bé đi/chạy bằng chu kỳ 4 khung nhún bước, đuốc nảy, ánh đuốc nhảy trên đá; dân làng chạy thành nhóm, tư tế ngẩng nhìn; bọ hung vỗ cánh bay lượn dẫn đường; Thor chạy/nhảy/nhún tiếp đất; Apep lắc đầu, thè lưỡi; thêm nảy co giãn, vệt mờ, hiệu ứng chớp khi trúng đòn. Đây là các hành động thay cho "ảnh tĩnh xoay camera".
