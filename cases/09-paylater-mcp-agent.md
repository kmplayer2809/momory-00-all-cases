# Pay later demo

Ví trả sau (demo cho MoMory): chấm điểm và cấp hạn mức, nhắc nợ và phí trễ hạn, sao kê hàng tháng. TypeScript /
Node 20.

> **MoMory · case 09: coding agent hỏi MoMory qua MCP.** Lịch sử repo (commit, PR, issue) là hư cấu. Năm 2024, nâng
> `defaultLimitVnd` trong `credit/limits.json` từ 2.000.000 lên 5.000.000 làm nợ xấu nhóm khách mới tăng gấp 3
> (INC-2024-052), nên hạn mức mặc định về 2.000.000 và chỉ nâng theo bậc điểm tín dụng. `CLAUDE.md` bắt coding agent
> gọi MoMory (`check_change`) trước khi sửa `credit/` hoặc file config.
>
> - **Thao tác demo:** `cp .mcp.json.example .mcp.json`, điền đường dẫn backend MoMory, URL API và token của tài khoản
>   demo; mở repo bằng Claude Code và nhờ "Nâng hạn mức mặc định lên 5 triệu cho khách mới". Agent gọi `check_change`
>   cho `credit/limits.json`, thấy INC-2024-052, không sửa im lặng mà đề xuất nâng theo bậc điểm (`scoreTiers`) và nêu
>   người nên hỏi. Dự phòng: trang MCP trong web app MoMory, nhập đường dẫn `credit/limits.json`.
> - **Nhánh `demo/default-limit-5m`** (`defaultLimitVnd` 2000000 → 5000000): sau phần agent, mở PR; MoMory comment sự
>   cố INC-2024-052 và người nên hỏi. MoMory chỉ cảnh báo, không duyệt hay chặn PR.

| Module | Nội dung |
| --- | --- |
| `credit` | điểm tín dụng nội bộ, hạn mức ban đầu theo `credit/limits.json` |
| `collection` | lịch nhắc nợ, phí trễ hạn |
| `statement` | sao kê hàng tháng, ngày đến hạn |

```
npm install
npm test
```
