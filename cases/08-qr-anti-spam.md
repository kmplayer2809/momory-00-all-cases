# QR merchant demo

Thanh toán bằng mã QR cho merchant (demo cho MoMory): sinh mã QR theo đơn, kiểm tra mã khi khách quét, quản lý
merchant, trang thanh toán. PHP 8.1, không framework.

> **MoMory · case 08: chống spam.** Lịch sử repo (commit, PR, issue) là hư cấu. Năm 2024, mã QR sống cả ngày nên ảnh
> chụp mã cũ bị quét lại để thanh toán đơn đã đóng (INC-2024-040); `QR_EXPIRE_SECONDS` trong `qr/limits.env` hạ về 300.
> MoMory chỉ comment khi biết điều gì liên quan tới đúng file bị sửa; không biết gì thì im lặng.
>
> - **Nhánh `demo/docs-typo`** (sửa lỗi chính tả trong `docs/onboarding.md`): MoMory **không** comment.
> - **Nhánh `demo/ui-copy`** (đổi nhãn `pay_button` trong `web/lang/vi.json`: trông như config nhưng MoMory không có
>   nguồn nào về nó): MoMory **không** comment.
> - **Nhánh `demo/expire-900`** (`QR_EXPIRE_SECONDS` 300 → 900): MoMory comment sự cố INC-2024-040 và người nên hỏi.
>   MoMory chỉ cảnh báo, không duyệt hay chặn PR.

| Module | Nội dung |
| --- | --- |
| `qr` | sinh mã QR có chữ ký, kiểm tra mã khi quét, giới hạn trong `qr/limits.env` |
| `merchant` | đăng ký merchant, trạng thái và hạn mức nhận tiền |
| `docs` | hướng dẫn tích hợp cho merchant |
| `web` | trang thanh toán và chuỗi hiển thị |
