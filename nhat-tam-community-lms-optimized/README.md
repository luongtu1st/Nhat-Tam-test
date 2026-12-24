# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.87`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.87`
1. **Fix triệt để các nguyên nhân gây đơ & giật lag (`src/components/RubyText.jsx`, `src/App.jsx`, `src/lib/uiTranslator.js`):**
   - Thay thế RegExp 4.300 nhánh trong `RubyText.jsx` bằng chỉ mục tiền tố `O(1)` theo ký tự đầu tiên kết hợp `React.memo` + `useSyncExternalStore` (nhanh gấp 50–100×, xóa bỏ 100+ `useEffect` trùng lặp mỗi màn hình).
   - Chỉ chạy `presenceClockTick` 60 giây trong `App.jsx` khi người dùng đang mở Chat hoặc tab Quản trị.
   - Tối ưu `UiDomTranslator` bằng `requestAnimationFrame` batching và bỏ qua hoàn toàn các nút `<ruby>` / `<rt>`.
2. **Fix lỗi không thể “Gửi tâm trạng” (`src/lib/moodHealthService.js`, `src/App.jsx`):**
   - Sửa lỗi `ReferenceError: MOOD_HEALTH_DOC_ID` → `MOOD_LOGS_DOC_ID` trong `submitUserMoodCheckin` & `deleteMoodHealthLog`, kèm xử lý an toàn `try/catch/finally` để hộp thoại luôn đóng mượt mà.
3. **Đồng bộ 振り仮名 chuẩn xác (`src/components/RubyText.jsx`):**
   - Nâng cấp `RubyGlobalDeduplicator` theo dõi cả thay đổi thuộc tính `data-ruby-key` / `data-ruby-kanji` khi React tái sử dụng node `<ruby>` giữa các câu hỏi, và bổ sung thêm hơn 60 cụm 漢字 còn thiếu.
4. **Chuẩn hóa Kiến thức trọng tâm & trạng thái “Đang cập nhật” (`src/data/welfareData.js`, `src/data/shakaiExamBank.js`, `ShakaiPracticeView.jsx`, `LearnWithNhatTamSection.jsx`, `WelfareTab.jsx`, `i18n.js`):**
   - Xây dựng lại 10 thẻ `SHAKAI_KNOWLEDGE` chuẩn 100% theo giáo trình *『社会福祉士の合格教科書 2027』* (`科目 01〜05`) và chuẩn hóa 5 thẻ `KAIGO_KNOWLEDGE`.
   - Đánh dấu **`Đang cập nhật`** cho `科目 06〜20` (chưa có nguồn sách gốc 2027) và thống nhất nhãn `Đang cập nhật` cho toàn bộ mục học chưa có dữ liệu gốc.
