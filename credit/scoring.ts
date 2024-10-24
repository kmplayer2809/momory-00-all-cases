import type { Customer } from "./types";

// Điểm tín dụng nội bộ: điểm đối tác + thâm niên dùng ví + eKYC, chặn trong khoảng 300–850
export function internalScore(c: Customer): number {
  const tenureBonus = Math.min(c.monthsOnWallet, 24) * 2;
  const ekycBonus = c.hasFullEkyc ? 10 : 0;
  return Math.max(300, Math.min(850, c.creditScore + tenureBonus + ekycBonus));
}

export function riskBand(score: number): "low" | "medium" | "high" {
  if (score >= 720) return "low";
  if (score >= 650) return "medium";
  return "high";
}


// == ghi chú thay đổi ==
// - Chặn điểm trong khoảng 300–850
// - Tách kiểu dữ liệu dùng chung
// - Thêm phân nhóm rủi ro theo điểm
// - Tách kiểu dữ liệu dùng chung
// - Chặn điểm trong khoảng 300–850
// - Tách kiểu dữ liệu dùng chung
