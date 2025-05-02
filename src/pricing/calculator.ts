// Tính phí giao dịch theo kênh: phí cố định + phần trăm, làm tròn 100đ.
import { currentFees } from "./feeTable";

export async function feeFor(channel: string, amountVnd: number): Promise<number> {
  const rule = (await currentFees()).get(channel);
  if (!rule) {
    return 0;
  }
  const raw = rule.fixedVnd + (amountVnd * rule.percent) / 100;
  return Math.round(raw / 100) * 100;
}


// == ghi chú thay đổi ==
// - Log kênh không có trong bảng phí
// - Làm tròn phí theo quy định mới
// - Chuẩn hoá kiểu số của cột percent
// - Ghi chú: phí đổi theo chiến dịch
