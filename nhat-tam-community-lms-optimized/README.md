# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.88`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.88`
1. **Tích hợp trọn bộ 240 câu `1問1答` cho `科目 06`, `科目 07`, `科目 08` (`shakaiKenri1Mon1To.js`, `shakaiChiiki1Mon1To.js`, `shakaiShogai1Mon1To.js`, `shakaiExamBank.js`):**
   - **科目 06: 権利擁護を支える法制度** — **80 câu** chia 6 chương (27 phút).
   - **科目 07: 地域福祉と包括的支援体制** — **80 câu** chia 5 chương (27 phút).
   - **科目 08: 障害者福祉** — **80 câu** chia 5 chương (27 phút).
   - Tổng đã mở chuẩn theo *『社会福祉士の合格教科書 2027』*: **科目 01〜08 (670 câu `1問1答`)**; `科目 09〜20` giữ trạng thái **Đang cập nhật**.
2. **Sắp xếp lại “Kiến thức trọng tâm” dạng gạch đầu dòng dễ học (`welfareData.js`, `ShakaiPracticeView.jsx`, `KaigoPracticeView.jsx`):**
   - Tách toàn bộ 16 thẻ trọng tâm `社会福祉士` (`科目 01〜08`) và 5 thẻ `介護福祉士` thành từng gạch đầu dòng ngắn gọn, rõ ý (cả tiếng Nhật và tiếng Việt), loại bỏ khối văn bản dài.
3. **Khử triệt để lặp 振り仮名 theo đúng thứ tự trước-sau (`RubyText.jsx`, `ExamRunner.jsx`):**
   - Loại bỏ tự động các từ ghép siêu dài dư thừa có thể tách khớp 100% thành các từ cấu thành (ví dụ `社会保障給付費` → `社会保障` + `給付費`) để chữ 漢字 đã có 振り仮名 phía trước không bao giờ hiện lại lần 2 trong cùng 1 giao diện.
   - Bọc tiêu đề bài thi `examSet.title` trong `ExamRunner.jsx` bằng `<RubyText>` và bổ sung toàn bộ từ vựng chuyên ngành mới của `科目 06〜08`.
