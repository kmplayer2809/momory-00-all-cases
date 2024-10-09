// Các dòng tóm tắt ở màn hình xác nhận thanh toán.
import { Quote } from "./checkout";

const vnd = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export function summaryLines(q: Quote): string[] {
  return [
    `Số tiền: ${vnd.format(q.amountVnd)}`,
    `Phí: ${q.feeVnd === 0 ? "Miễn phí" : vnd.format(q.feeVnd)}`,
    `Tổng thanh toán: ${vnd.format(q.totalVnd)}`,
  ];
}


// == ghi chú thay đổi ==
// - Thêm kiểu Quote cho báo giá
// - Thêm kiểu Quote cho báo giá
