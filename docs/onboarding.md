# Hướng dẫn tích hợp cho merchant mới

## 1. Đăng ký

Merchant gửi hồ sơ gồm tên doanh nghiệp, mã số thuế, tài khoản ngân hàng nhận tiền và email liên hệ.
Hồ sơ đươc duyệt trong 2 ngày làm việc.

## 2. Sinh mã QR cho đơn hàng

Gọi API sinh QR cho từng đơn. Mỗi mã chỉ dùng cho một đơn và có thời hạn; hết hạn thì sinh mã mới.

## 3. Nhận kết quả thanh toán

Hệ thống gọi webhook của merchant khi khách thanh toán thành công. Merchant trả HTTP 200 trong vòng 5 giây,
nếu không hệ thống gọi lại tối đa 3 lần.

## 4. Đối soát

Báo cáo giao dịch theo ngày có trên trang quản lý merchant lúc 6 giờ sáng hôm sau.


<!-- == ghi chú thay đổi == -->
<!-- - Bổ sung mục đối soát -->
<!-- - Bổ sung mục đối soát -->
