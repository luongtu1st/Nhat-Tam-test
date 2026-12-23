# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.84`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.84`
1. **Fix triệt để lỗi không có user vẫn hiện nhiều người trực tuyến (`src/lib/realtimeSyncService.js`, `src/App.jsx`):**
   - Nâng cấp `fetchOnlineUsersCountFromFirestore()` lọc đồng thời `isOnline === true` và `lastSeenAt >= now - 6 phút` (tận dụng composite index sẵn có trong `firestore.indexes.json`, có fallback lọc bằng `isUserOnlineNow()` + tự động dọn ngầm các phiên kẹt `isOnline: true` và xử lý đúng khung giờ bảo trì `00:00–03:59:59 JST`).
   - Rút ngưỡng hết hạn Online từ `20 phút` xuống **`6 phút`**, nhịp tim duy trì mỗi **`3 phút`**, làm mới số lượng mỗi **`2 phút`** và ngay khi quay lại tab hoặc vừa dọn phiên kẹt.
   - Lọc đồng bộ danh sách Online trong Chat/Bạn bè bằng `isUserOnlineNow()` và đặt lại `serverOnlineCount` khi đăng xuất.
2. **Chia tách 4 bộ đề nhỏ theo Chương I, II, III, IV trong `科目 01: 医学概論` (`src/data/shakaiIgaku1Mon1To.js`, `src/features/welfare/ShakaiPracticeView.jsx`):**
   - Khi nhấn vào `科目 01: 医学概論`, hiển thị màn hình chọn **4 chương nhỏ** (Chương I: 20 câu, Chương II: 9 câu, Chương III: 52 câu, Chương IV: 19 câu) hoặc làm **Tổng hợp toàn môn 100 câu**, lưu điểm độc lập từng chương.
3. **Phân bổ lại thời gian thi hợp lý cho `介護福祉士` & `社会福祉士` (`src/data/kaigoExamBank.js`, `src/data/shakaiExamBank.js`, `src/data/shakaiIgaku1Mon1To.js`, `KaigoPracticeView.jsx`, `ShakaiPracticeView.jsx`, `ExamRunner.jsx`):**
   - Quy đổi từ chuẩn **90 giây / câu 5 đáp án** (`18 giây / mệnh đề`) sang: **20 giây / câu kiến thức `一問一答`**, **35 giây / câu tình huống `事例問題`**, và **90 giây / câu 5 đáp án** (làm tròn phút chẵn, tối thiểu 3 phút).
