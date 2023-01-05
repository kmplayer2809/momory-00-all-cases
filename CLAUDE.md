# Hướng dẫn cho coding agent

Repo ví trả sau: `credit` (chấm điểm, hạn mức), `collection` (nhắc nợ, phí trễ hạn), `statement` (sao kê, ngày đến
hạn). Hạn mức nằm trong `credit/limits.json`.

## Trước khi sửa: hỏi MoMory

MoMory giữ trí nhớ của đội: sự cố cũ, lý do thiết kế đã được người xác minh, giả định config và người nên hỏi. Server
MCP `momory` (cấu hình mẫu: `.mcp.json.example`) có ba tool chỉ đọc: `warnings_for_file(path)`,
`check_change(path, diff)`, `why(question)`.

1. Trước khi sửa bất kỳ file nào trong `credit/` hoặc bất kỳ file config nào (`*.json`, `*.yaml`, `*.env`, ...), gọi
   `check_change(path, diff)` với diff định sửa. Chưa có diff thì gọi `warnings_for_file(path)`.
2. Nếu kết quả có `incidents`, `records` hoặc `would_be_stale`: **không sửa im lặng**.
   - Nói rõ cho người dùng: sự cố hoặc lý do nào, nguồn nào, giá trị nào sẽ bị phá.
   - Đề xuất cách khác đạt cùng mục tiêu mà không lặp lại sự cố.
   - Nêu tên người nên hỏi (mục `experts`) và chờ người dùng quyết định.
3. MoMory chỉ cảnh báo, không duyệt hay chặn. Người quyết định, không phải agent.
4. Kết quả rỗng thì sửa bình thường.

## Quy ước code

- TypeScript strict, không dùng `any`.
- Số tiền là số nguyên VND.
- Mỗi PR một thay đổi; mô tả PR ghi "vì sao", không chỉ "làm gì".
