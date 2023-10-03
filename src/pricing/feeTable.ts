// Bảng phí hiện hành: đọc thẳng từ DB mỗi lần gọi.
import config from "./config.json";
import { pool, Source } from "./db";

export type FeeRule = { channel: string; fixedVnd: number; percent: number };

let cached: { at: number; fees: Map<string, FeeRule> } | undefined;

export async function currentFees(): Promise<Map<string, FeeRule>> {
  if (cached && Date.now() - cached.at < config.cacheTtlSeconds * 1000) {
    return cached.fees;
  }
  const { rows } = await pool(config.feeTableSource as Source).query(
    "SELECT channel, fixed_vnd, percent FROM fee_table WHERE active ORDER BY channel",
  );
  const fees = new Map<string, FeeRule>(
    rows.map((r) => [r.channel, { channel: r.channel, fixedVnd: Number(r.fixed_vnd), percent: Number(r.percent) }]),
  );
  cached = { at: Date.now(), fees };
  return fees;
}


// == ghi chú thay đổi ==
// - Chuẩn hoá kiểu số của cột percent
