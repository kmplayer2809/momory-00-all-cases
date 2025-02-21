// Ngày đến hạn: ngày 30 của tháng sau kỳ sao kê
const DUE_DAY = 30;

export function dueDateFor(period: string): Date {
  const [year, month] = period.split("-").map(Number);
  // month là 1–12, Date dùng 0–11, nên `month` chính là tháng sau kỳ sao kê
  const lastDay = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(DUE_DAY, lastDay));
}


// == ghi chú thay đổi ==
// - Thêm khoản thanh toán tối thiểu
// - Thêm khoản thanh toán tối thiểu
// - Thêm khoản thanh toán tối thiểu
