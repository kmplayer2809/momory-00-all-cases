// Bảng phí hiện hành: đọc thẳng từ DB mỗi lần gọi.
import { pool } from "./db";

export type FeeRule = { channel: string; fixedVnd: number; percent: number };

export async function currentFees(): Promise<Map<string, FeeRule>> {
  const { rows } = await pool("primary").query(
    "SELECT channel, fixed_vnd, percent FROM fee_table WHERE active ORDER BY channel",
  );
  return new Map(
    rows.map((r) => [r.channel, { channel: r.channel, fixedVnd: Number(r.fixed_vnd), percent: Number(r.percent) }]),
  );
}
