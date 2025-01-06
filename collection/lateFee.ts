// Phí trễ hạn ví trả sau
export const LATE_FEE_VND = 30_000; // mỗi kỳ trễ, không cộng dồn theo ngày
export const LATE_FEE_MAX_RATE = 0.1; // không quá 10% dư nợ
export const GRACE_DAYS = 3;

export function lateFee(overdueDays: number, outstandingVnd: number): number {
  if (overdueDays <= GRACE_DAYS || outstandingVnd <= 0) return 0;
  return Math.min(LATE_FEE_VND, Math.round(outstandingVnd * LATE_FEE_MAX_RATE));
}


// == ghi chú thay đổi ==
// - Thêm kênh gọi điện cho nợ quá 7 ngày
// - Miễn phí trễ hạn 3 ngày đầu
// - Miễn phí trễ hạn 3 ngày đầu
