# API cho merchant

Mọi request gửi kèm header `X-Merchant-Id` và chữ ký HMAC của body.

| Phương thức | Đường dẫn | Mô tả |
| --- | --- | --- |
| `POST` | `/v1/qr` | Sinh mã QR cho một đơn hàng (`order_id`, `amount_vnd`) |
| `GET` | `/v1/qr/{id}` | Trạng thái mã QR: `pending`, `paid`, `expired` |
| `GET` | `/v1/reports/daily?date=YYYY-MM-DD` | Báo cáo giao dịch trong ngày |

Mã lỗi: `400` sai tham số, `401` sai chữ ký, `409` đơn đã có mã QR còn hạn, `422` vượt hạn mức.


<!-- == ghi chú thay đổi == -->
<!-- - Thêm bảng mã lỗi API -->
