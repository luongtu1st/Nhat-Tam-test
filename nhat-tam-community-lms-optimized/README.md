# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.78`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các bản sửa lỗi & nâng cấp trong phiên bản `Ver.sw01.78`
1. **Khắc phục triệt để các lỗi phát sinh từ `Ver.sw01.77`:**
   - Sửa lỗi **`ReferenceError: Trophy is not defined`** (bổ sung import `Trophy` trong `src/App.jsx`).
   - Sửa lỗi **`ReferenceError: usersRef is not defined`** (chuyển sang `latestContextRef.current.users` trong `src/App.jsx`).
   - Hoàn thiện bộ lọc **🏫 Lọc theo Lớp học** và sửa mảng phụ thuộc `useMemo` trong `src/features/welfare/WelfareLeaderboardView.jsx`.
   - Làm sạch cú pháp `WelfareTab.jsx`, đồng bộ `GuestLearnEntryGate.jsx` và hỗ trợ điều hướng URL trực tiếp đủ 4 ngôn ngữ (`VI / JP / EN / ZH`) trong `AppUrlRouterBridge.jsx`.
2. **Bắt buộc đăng xuất TẤT CẢ user khi đến giờ bảo trì (`00:00:00 – 03:59:59 JST`):**
   - Đúng `00:00:00 JST` mỗi ngày (và khi mở lại app sau `04:00` với phiên cũ từ trước `00:00`), hệ thống **bắt buộc tự động đăng xuất toàn bộ tài khoản** (bao gồm mọi phiên tạo trước `00:00:00 JST`).
   - Trong khung giờ bảo trì (`00:00 – 03:59:59 JST`), **duy nhất tài khoản `ID: luongtu1st`** nếu muốn đăng nhập lại vẫn có thể đăng nhập và sử dụng hệ thống bình thường qua nút **Đăng nhập bảo trì**.
3. **Kế thừa trọn vẹn toàn bộ tối ưu chịu tải 300 user đồng thời & cơ cấu Tab mới của `Ver.sw01.77`.**
