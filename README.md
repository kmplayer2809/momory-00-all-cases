# MoMory demo: cả 10 case trong một repo

> Lịch sử repo (commit, PR, issue) là **hư cấu**, dùng để trình diễn MoMory: bộ nhớ sống ghi lại "vì sao" đằng sau
> code, sự cố và quyết định, rồi nhắc đúng người ngay trên PR. MoMory chỉ cảnh báo, không duyệt hay chặn PR.

Repo này gộp 10 repo `momory-01-…` đến `momory-10-…` để một tài khoản xem được đủ case. Mỗi thư mục là một module
(ví dụ `src/payment`, `bankz-connector`, `reconcile`, `credit`). Câu chuyện từng case: thư mục `cases/`. Mở PR từ
một nhánh `demo/*` (chưa mở sẵn) để xem MoMory comment.

| Case | MoMory chứng minh | Nhánh demo / thao tác → kết quả |
| --- | --- | --- |
| 01 | Gác cổng PR trọn vẹn | `demo/timeout-45` → sự cố INC-2023-014, người nên hỏi, câu hỏi ngược |
| 02 | Tri thức có test như code | `demo/max-tps-80` → bản ghi lỗi thời; đóng PR → bản ghi về đã xác minh. `demo/read-timeout-5000` → lý do ADR-007 bị làm lỗi thời |
| 03 | Nhớ quyết định từ PR bị từ chối | `demo/cache-600` → lý do ADR-012 đã xác minh (không có sự cố nào) |
| 04 | Bản đồ rủi ro + bàn giao | Bàn giao `reconcile` của `hoa.le` → bus factor 1 → 0; `demo/cutoff-22` → người nên hỏi chỉ còn `hoa.le` |
| 05 | "Tại sao" có nguồn, biết từ chối | Hỏi vì sao ngưỡng 0.85 → có nguồn; vì sao dùng FastAPI → từ chối. `demo/threshold-080` |
| 06 | Che PII và secret | Nguồn INC-2024-021 trong app đã che SĐT, email, thẻ, token. `demo/auto-approve-2m` |
| 07 | Trí nhớ sự cố | `demo/threshold-20` → nhiều sự cố cùng file breaker, ai đã xử lý |
| 08 | Chống spam | `demo/docs-typo`, `demo/ui-copy` → im lặng; `demo/expire-900` → comment |
| 09 | Coding agent hỏi qua MCP | Agent gọi `check_change` cho `credit/limits.json`; `demo/default-limit-5m` |
| 10 | Trí nhớ chung người + agent | `demo/cap-50000` → lý do đã xác minh có nguồn là PR của `ai-agent` |
