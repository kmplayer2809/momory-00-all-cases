# fee-service

Dịch vụ phí và khuyến mãi của ví (demo cho MoMory): bảng phí theo kênh, chiến dịch giảm phí, báo giá ở checkout.
TypeScript / Node 20.

> **MoMory · case 03: nhớ quyết định từ PR bị từ chối.** Lịch sử repo (commit, PR, issue) là hư cấu. ADR-012 chốt
> không cache bảng phí trong service (`cacheTtlSeconds` = 0 trong `src/pricing/config.json`) vì phí đổi theo chiến dịch
> 4–5 lần mỗi ngày, cache thì khách bị thu phí cũ; giảm tải bằng read replica. Hai PR cache (15 phút, rồi 5 phút bằng
> Redis) đều bị đóng không merge, review dẫn ADR-012. Module `fee` cố ý không có sự cố nào: MoMory chỉ comment nhờ
> bản ghi lý do đã được người xác minh.
>
> - `demo/cache-600` (`cacheTtlSeconds` 0 → 600): khi bản ghi ADR-012 đã xác minh, MoMory comment "lý do thiết kế
>   đã xác minh" và báo bản ghi bị PR này làm lỗi thời. Mở PR trước khi xác minh thì MoMory im lặng (bản nháp không
>   bao giờ được trích lên PR); xác minh rồi push thêm một commit thì comment xuất hiện.

| Module | Nội dung |
| --- | --- |
| `src/pricing` | bảng phí theo kênh, tính phí, cấu hình nguồn đọc (`config.json`) |
| `src/campaign` | chiến dịch giảm phí và lịch chạy |
| `src/checkout` | báo giá cho khách: số tiền, phí sau khuyến mãi, tổng |
