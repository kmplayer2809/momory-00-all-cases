// Lịch chiến dịch: chiến dịch nào đang chạy tại một thời điểm.
import { Campaign, isValid } from "./campaign";

export function activeAt(campaigns: Campaign[], now: Date): Campaign[] {
  const t = now.getTime();
  return campaigns.filter((c) => isValid(c) && Date.parse(c.startsAt) <= t && t < Date.parse(c.endsAt));
}


// == ghi chú thay đổi ==
// - Chọn chiến dịch giảm nhiều nhất theo kênh
// - Ghi chú định dạng thời gian chiến dịch
// - Ghi chú định dạng thời gian chiến dịch
// - Ghi chú định dạng thời gian chiến dịch
