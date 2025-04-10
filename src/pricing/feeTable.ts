// Bảng phí hiện hành: đọc thẳng từ DB mỗi lần gọi.
import config from "./config.json";
import { pool, Source } from "./db";

export type FeeRule = { channel: string; fixedVnd: number; percent: number };

export async function currentFees(): Promise<Map<string, FeeRule>> {
  const { rows } = await pool(config.feeTableSource as Source).query(
    "SELECT channel, fixed_vnd, percent FROM fee_table WHERE active ORDER BY channel",
  );
  return new Map(
    rows.map((r) => [r.channel, { channel: r.channel, fixedVnd: Number(r.fixed_vnd), percent: Number(r.percent) }]),
  );
}


// == ghi chú thay đổi ==
// - Chuẩn hoá kiểu số của cột percent
// - Thêm test cho phí phần trăm
// - Thêm phí cho kênh nạp thẻ
// - Ghi chú: phí đổi theo chiến dịch
// - Ghi chú: phí đổi theo chiến dịch
