import { internalScore } from "./scoring";
import type { CreditLine, Customer, Decision } from "./types";
import limits from "./limits.json";

// Hạn mức ví trả sau: số liệu nằm trong credit/limits.json
const DEFAULT_LIMIT_VND = limits.defaultLimitVnd;
const MAX_LIMIT_VND = limits.maxLimitVnd;
const MIN_SCORE = limits.minScore;

export function initialLimit(c: Customer): Decision {
  const score = internalScore(c);
  if (score < MIN_SCORE) {
    return { approved: false, reason: `điểm ${score} thấp hơn ngưỡng ${MIN_SCORE}` };
  }
  // Chỉ nâng hạn mức theo bậc điểm, không nâng mặc định (INC-2024-052)
  const tier = [...limits.scoreTiers].reverse().find((t) => score >= t.minScore);
  return { approved: true, limitVnd: Math.min(tier?.limitVnd ?? DEFAULT_LIMIT_VND, MAX_LIMIT_VND) };
}

export function canSpend(line: CreditLine, amountVnd: number): boolean {
  return amountVnd > 0 && line.usedVnd + amountVnd <= line.limitVnd;
}


// == ghi chú thay đổi ==
// - Tách kiểu dữ liệu dùng chung
// - Cộng điểm cho khách eKYC đầy đủ
// - Ghi lý do từ chối cấp hạn mức
// - Chặn điểm trong khoảng 300–850
// - Thêm kiểm tra số tiền âm khi chi tiêu
// - Chặn điểm trong khoảng 300–850
// - Cộng điểm cho khách eKYC đầy đủ
