# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.77`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi chính trong phiên bản `Ver.sw01.77`
1. **Phân loại học viên tách biệt theo từng “Lớp học” trong mục “Xem kết quả” toàn hệ thống:**
   - Tự động nhóm kết quả Test nhanh trong *Học cùng Nhất Tâm* theo từng Lớp học kèm thanh lọc theo lớp và thống kê riêng từng lớp (số lượt nộp, điểm trung bình, tỷ lệ đạt ≥ 80%).
   - Bổ sung bộ lọc theo Lớp học trên toàn bộ tab **Bảng xếp hạng**.
2. **Tái cấu trúc Tab điều hướng gọn gàng:**
   - Đổi tên tab **“Phúc lợi”** thành **“Luyện đề”** (`/luyende`), mở trực tiếp vào Trung tâm Luyện đề (JLPT, 介護福祉士, 社会福祉士 & Sổ tay ôn tập câu làm sai).
   - Gỡ bỏ tab **“Nhóm”** và mục **“Nhóm học tập & Gia sư”**; thay bằng tab **“Bảng xếp hạng”** (`/bang-xep-hang`) chứa trọn bộ 21 Bộ sưu tập Quiz (420 câu) & Top 10 vinh danh.
   - Chuyển toàn bộ dữ liệu mục **“📒 Tài liệu học tập”** vào mục **Từ vựng** của tab **Tài liệu** (`/tuvung/tai-lieu-hoc-tap`).
3. **Chuẩn hóa “Giáo án bài giảng” (Hội thoại) chỉ hiển thị ở N3:**
   - Đổi “Giáo án bài giảng Kaiwa” thành **“Giáo án bài giảng”**, đổi “KAIWA” thành **“Hội thoại”** và chỉ hiển thị trong mục `N3` (không xuất hiện ở các cấp độ khác).
4. **Rà soát & khắc phục lỗi toàn hệ thống + Tối ưu chịu tải 300 user truy cập đồng thời:**
   - Bật bộ nhớ đệm **IndexedDB (`persistentLocalCache`)** trong `src/lib/firebase.js`.
   - Tách riêng mỗi user 1 document cho **`deviceSessions/{uid}`** và **`starBadges/{uid}`** để xóa bỏ hoàn toàn hot-document và xung đột ghi.
   - Thay listener Online `N²` bằng **`getCountFromServer()`** (1 read mỗi 5 phút) + nạp danh sách theo yêu cầu; nâng nhịp tim lên 10 phút; cache danh bạ 6 giờ; chỉ tải 1 doc `quizProgress/{uid}` ở tab Luyện đề.
   - Chấm dứt re-render mỗi giây ngoài giờ bảo trì ở `MaintenanceGate.jsx`, sửa layout thrashing & cache regex trong `RubyText.jsx`, gỡ 5 dual-listener thừa, bổ sung `orderBy('ts', 'desc')` + `firestore.indexes.json` và mở quyền xóa thông báo quá 90 ngày trong `firestore.rules`.
