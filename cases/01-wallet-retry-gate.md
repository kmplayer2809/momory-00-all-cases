# Wallet demo

Dịch vụ ví điện tử (demo cho MoMory): nạp tiền, số dư, thanh toán qua ngân hàng đối tác, tính phí, quyết toán.

> **MoMory · case 01: gác cổng PR.** Lịch sử repo (commit, PR, issue) là hư cấu. Năm 2023, tăng retry và timeout
> gọi ngân hàng X làm khách bị trừ tiền hai lần (INC-2023-014) nên phải revert về 3 lần / 30 giây. Mở PR từ nhánh
> `demo/timeout-45` (đổi `timeout_seconds` 30 → 45): MoMory comment lên PR sự cố cũ, người nên hỏi và câu hỏi
> "vì sao đổi?". MoMory chỉ cảnh báo, không duyệt hay chặn PR.

| Module | Nội dung |
| --- | --- |
| `src/payment` | thanh toán qua ngân hàng X: client, retry, timeout |
| `src/settlement` | batch quyết toán và đối soát cuối ngày |
| `src/fee` | bảng phí và tính phí theo chiến dịch |
| `src/wallet` | nạp tiền, số dư |
