# loyalty

Điểm thưởng của ví (demo cho MoMory): cộng điểm khi thanh toán / chuyển tiền, đổi điểm lấy quà, chống gian lận.

> **MoMory · case 10: trí nhớ chung của người và coding agent.** Lịch sử repo (commit, PR, issue) là hư cấu. Đầu
> 2025, 37 ví chuyển tiền vòng cho nhau để farm điểm (INC-2025-008). Coding agent `ai-agent` mở PR hạ
> `daily_cap_points` từ 50000 xuống 5000 và ghi lại lý do trong mục "Vì sao (agent ghi lại)"; người review đối chiếu
> số liệu với antifraud rồi mới duyệt. Lý do do agent viết, người xác minh, trở thành trí nhớ chung của đội.
>
> - `demo/cap-50000` (`daily_cap_points` 5000 → 50000): MoMory comment sự cố INC-2025-008, "lý do thiết kế đã xác
>   minh" có nguồn là PR của `ai-agent`, và báo bản ghi bị PR này làm lỗi thời.

| Module | Nội dung |
| --- | --- |
| `src/points` | cộng điểm, trần điểm mỗi ngày, sổ điểm (`config.yaml`) |
| `src/rewards` | danh mục quà, đổi điểm |
| `src/antifraud` | luật chống gian lận chuyển tiền giữa các ví |
