// Ngày đến hạn: ngày 30 của tháng sau kỳ sao kê
const DUE_DAY = 30;

export function dueDateFor(period: string): Date {
  const [year, month] = period.split("-").map(Number);
  // month là 1–12, Date dùng 0–11, nên `month` chính là tháng sau kỳ sao kê
  return new Date(year, month, DUE_DAY);
}


// == ghi chú thay đổi ==
// - Thêm khoản thanh toán tối thiểu
