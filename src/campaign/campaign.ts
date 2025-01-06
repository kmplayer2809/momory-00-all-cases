// Chiến dịch khuyến mãi: giảm phí theo kênh trong một khoảng thời gian.
export type Campaign = {
  id: string;
  name: string;
  channel: string;
  discountPercent: number;
  startsAt: string; // ISO 8601 có múi giờ, ví dụ 2024-08-01T00:00:00+07:00
  endsAt: string;
};

export function isValid(c: Campaign): boolean {
  return c.discountPercent > 0 && c.discountPercent <= 100 && Date.parse(c.startsAt) < Date.parse(c.endsAt);
}

export function bestFor(campaigns: Campaign[], channel: string): Campaign | undefined {
  return campaigns
    .filter((c) => c.channel === channel)
    .sort((a, b) => b.discountPercent - a.discountPercent)[0];
}


// == ghi chú thay đổi ==
// - Thêm test cho chiến dịch chồng nhau
// - Kiểm tra phần trăm giảm hợp lệ
// - Ghi chú định dạng thời gian chiến dịch
// - Ghi chú định dạng thời gian chiến dịch
// - Chọn chiến dịch giảm nhiều nhất theo kênh
