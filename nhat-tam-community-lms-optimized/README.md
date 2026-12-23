# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.82`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp trong phiên bản `Ver.sw01.82`
1. **Nâng cấp toàn bộ 1.500 câu Luyện đề JLPT (`N5–N1`, 75 bộ đề) sát chuẩn đề thi thật (`src/data/jlptExamBank.js`):**
   - **問題1 漢字読み:** Thay thế toàn bộ đáp án nhiễu ngẫu nhiên bằng 3 đáp án nhiễu sát ngữ âm (giữ nguyên `送り仮名`, bẫy trường âm – âm ngắn, âm đục – âm bán đục, âm ngắt `っ`/`ん`) và thay các câu mẫu lỗi `例文：...を使う` bằng câu ví dụ tự nhiên.
   - **問題2 表記:** Đồng bộ `送り仮名` giữa cả 4 đáp án và dùng chữ Hán gần nét / dễ nhầm lẫn thay cho các từ lệch loại từ.
   - **問題3 文脈規定:** Gỡ sạch phiên âm `（...）` thừa trong đáp án và thay bằng 4 lựa chọn cùng nhóm nghĩa / cùng từ loại để học viên thực sự tư duy theo ngữ cảnh.
   - Dọn sạch các gợi ý phiên âm lồng trong đề như `気持ち（きもち）` (đã có `<RubyText>`).
2. **Tắt 振り仮名 trong mục giải thích cho câu hỏi chọn cách đọc Kanji (`src/features/welfare/ExamRunner.jsx`):**
   - Các câu hỏi `問題1 漢字読み` / chọn cách đọc Kanji tự động không gắn 振り仮名 dư thừa trong khung giải thích.
