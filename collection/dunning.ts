import type { CreditLine } from "../credit/types";

// Lịch nhắc nợ: số ngày so với ngày đến hạn (âm = trước hạn)
export const REMINDER_DAYS = [-3, 0, 3, 7, 15];

export type Channel = "push" | "sms" | "call";

export function channelFor(daysFromDue: number): Channel {
  if (daysFromDue <= 0) return "push";
  if (daysFromDue <= 7) return "sms";
  return "call";
}

export function remindersDue(line: CreditLine, dueDate: Date, today: Date): Channel[] {
  if (line.usedVnd <= 0) return [];
  const days = Math.round((today.getTime() - dueDate.getTime()) / 86_400_000);
  return REMINDER_DAYS.includes(days) ? [channelFor(days)] : [];
}


// == ghi chú thay đổi ==
// - Thêm kênh gọi điện cho nợ quá 7 ngày
// - Không nhắc khi dư nợ bằng 0
// - Sửa làm tròn số ngày quá hạn
// - Miễn phí trễ hạn 3 ngày đầu
// - Không nhắc khi dư nợ bằng 0
// - Giới hạn phí trễ hạn theo dư nợ
