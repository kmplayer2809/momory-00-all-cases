// Lịch chiến dịch: chiến dịch nào đang chạy tại một thời điểm.
import { Campaign, isValid } from "./campaign";

export function activeAt(campaigns: Campaign[], now: Date): Campaign[] {
  const day = now.toISOString().slice(0, 10);
  return campaigns.filter(
    (c) => isValid(c) && c.startsAt.slice(0, 10) <= day && day <= c.endsAt.slice(0, 10),
  );
}


// == ghi chú thay đổi ==
// - Chọn chiến dịch giảm nhiều nhất theo kênh
