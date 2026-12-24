# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.90`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## 7 Lỗi vận hành đã được rà soát & khắc phục triệt để trong `Ver.sw01.90`
1. **Đồng bộ điểm Luyện đề đa thiết bị (`src/App.jsx`):** Hợp nhất điểm `selfRes.examScores` từ Firestore vào state `examScores` (giữ điểm `best` cao nhất) để tiến độ Luyện đề đồng bộ đầy đủ giữa điện thoại và máy tính.
2. **Sửa bộ đếm tiến độ Luyện đề (`src/features/WelfareTab.jsx`):** Đếm chính xác số lĩnh vực hoàn thành cho `社会福祉士` (20 lĩnh vực), `介護福祉士` (13 lĩnh vực) và `JLPT` (75 bộ đề), khắc phục lỗi đếm từng chương làm vượt quá `/20`.
3. **Chấm dứt lặp đôi thông báo màn hình khóa (`src/components/FloatingActionDock.jsx`):** Gỡ luồng gọi `showOsScreenNotification` trùng lặp vốn bỏ qua tùy chọn tắt âm / tắt thông báo OS của người dùng.
4. **Đồng bộ duyệt yêu cầu phòng học & Kho tài liệu giữa nhiều Admin (`src/App.jsx`, `src/lib/realtimeSyncService.js`):** Tự động gọi `fetchSingleUserFromFirestore` cho tài khoản vừa rời danh sách chờ duyệt để máy các Admin khác cập nhật trạng thái ngay lập tức.
5. **Chống mất hiển thị yêu cầu Thư mục con Kho tài liệu (`src/lib/documentVaultService.js`, `src/features/DocumentVaultSection.jsx`):** Lưu kèm họ tên/ID người xin duyệt trong bản ghi yêu cầu và dùng thông tin dự phòng khi user chưa nằm trong cache danh bạ cục bộ.
6. **Hỗ trợ lọc bản ghi tâm trạng cũ (`src/features/AdminTab.jsx`):** Hiển thị thêm thẻ lọc `🥰 Yêu đời (cũ)` trong mục *Sức khỏe 💚* nếu dữ liệu lịch sử còn bản ghi `joyful`, giúp tổng thống kê luôn khớp 100%.
7. **Hoàn thiện toast thưởng quảng cáo & điều hướng (`src/components/ContactAdminDock.jsx`, `src/App.jsx`):** Truyền `showToast` vào `SponsorAdsModal` (hiển thị `⭐ +1` khi xem xong QC) và sửa `handleAskAiExplain` không điều hướng nhầm sang tab Bảng xếp hạng.
