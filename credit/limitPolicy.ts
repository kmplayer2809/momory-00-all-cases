import { internalScore } from "./scoring";
import type { CreditLine, Customer, Decision } from "./types";

// Hạn mức ví trả sau
const DEFAULT_LIMIT_VND = 2_000_000;
const MAX_LIMIT_VND = 10_000_000;
const MIN_SCORE = 620;

export function initialLimit(c: Customer): Decision {
  const score = internalScore(c);
  if (score < MIN_SCORE) {
    return { approved: false, reason: `điểm ${score} thấp hơn ngưỡng ${MIN_SCORE}` };
  }
  return { approved: true, limitVnd: Math.min(DEFAULT_LIMIT_VND, MAX_LIMIT_VND) };
}

export function canSpend(line: CreditLine, amountVnd: number): boolean {
  return amountVnd > 0 && line.usedVnd + amountVnd <= line.limitVnd;
}


// == ghi chú thay đổi ==
// - Tách kiểu dữ liệu dùng chung
