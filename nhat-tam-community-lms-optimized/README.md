# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.85`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.85`
1. **Chuyển `Tai_lieu_sach_IMG_7591-7614_46_trang_full.pdf` thành bộ `1問1答` cho 科目 02 & 科目 03 (`src/data/shakaiShinri1Mon1To.js`, `src/data/shakaiShakaigaku1Mon1To.js`, `src/data/shakaiExamBank.js`, `ShakaiPracticeView.jsx`):**
   - **科目 02: 心理学と心理的支援** — **80 câu `1問1答`** chia 4 chương (I: 8 câu/3p, II: 36 câu/12p, III: 14 câu/5p, IV: 22 câu/7p; tổng hợp 27 phút).
   - **科目 03: 社会学と社会システム** — **80 câu `1問1答`** chia 4 chương (I: 48 câu/16p, II: 10 câu/3p, III: 12 câu/4p, IV: 10 câu/3p; tổng hợp 27 phút).
2. **Đồng bộ định dạng & bổ sung 振り仮名 toàn hệ thống (`src/components/RubyText.jsx`, `src/index.css`):**
   - Hợp nhất toàn bộ từ điển Ruby (`ALL_ENTRIES` + `N2_ENTRIES` + hơn 480 từ chuyên ngành y học, tâm lý học, xã hội học, phúc lợi & 170+ chữ Hán đơn độc lập), giúp mọi cấp độ đều nhận đủ 振り仮名 thống nhất chỉ trên phần 漢字.
3. **Tối ưu ổn định cho 300 user truy cập đồng thời (`moodHealthService.js`, `quickTestResultsService.js`, `realtimeSyncService.js`, `App.jsx`):**
   - Chuyển `submitUserMoodCheckin`, `deleteMoodHealthLog`, `submitKanjiN3QuickTestResult` sang **`runTransaction`** (chống mất dữ liệu khi hàng chục/trăm user gửi đồng thời vào cùng 1 document).
   - Bỏ ghi đè tự động từ client trong `handleIncomingSnapshot` của Quick Test và trong fallback của `fetchOnlineUsersCountFromFirestore`, thêm cache 45 giây và độ trễ ngẫu nhiên (jitter) cho `pollOnlineCount` & `heartbeatTimer`.
