# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.83`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp trong phiên bản `Ver.sw01.83`
1. **Tích hợp bộ 100 câu `1問1答` cho 科目 01: 医学概論 — Luyện đề 社会福祉士 (`src/data/shakaiIgaku1Mon1To.js`, `src/data/shakaiExamBank.js`, `src/features/welfare/ShakaiPracticeView.jsx`):**
   - Thay thế 30 câu cũ của `科目 01: 医学概論` bằng **100 câu `1問1答`** (`47 ⭕️` / `53 ❌`, thời lượng 45 phút) trích từ 『社会福祉士の合格教科書 2027』(p.1–26).
   - Dùng ID mới (`shakai_s01_1m_q1`–`q100`) để không xung đột với bản ghi đè Firestore hoặc dữ liệu cũ trên máy người dùng.
   - Mỗi câu chỉ 1 mệnh đề độc lập; câu sai chỉ rõ **`「cụm sai」→「cụm đúng」`** kèm kiến thức liên quan trực tiếp cùng chủ đề, không lồng ghép đáp án câu hỏi khác và không có nhãn giải thích thừa.
   - Giữ nguyên toàn bộ **539 câu** của `科目 02〜20` và toàn bộ nâng cấp JLPT `Ver.sw01.82`.
2. **Bảo toàn giao diện `⭕️ / ❌` trong Sổ tay câu sai (`src/lib/mistakeReviewStore.js`):**
   - Lưu kèm `isTrueFalse` và `refCode` khi ghi nhận câu sai để câu đúng/sai không bị đảo thứ tự nút `⭕️ / ❌` và hiển thị đúng bố cục 2 cột khi ôn lại.
