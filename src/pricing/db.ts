// Kết nối Postgres cho bảng phí: primary (ghi) và replica (chỉ đọc).
import { Pool } from "pg";

export type Source = "primary" | "replica";

const pools: Partial<Record<Source, Pool>> = {};

export function pool(source: Source): Pool {
  let p = pools[source];
  if (!p) {
    const url = source === "replica" ? process.env.FEE_REPLICA_URL : process.env.FEE_DB_URL;
    p = new Pool({ connectionString: url, max: source === "replica" ? 30 : 10 });
    pools[source] = p;
  }
  return p;
}


// == ghi chú thay đổi ==
// - Thêm test cho phí phần trăm
// - Làm tròn phí theo quy định mới
// - Thêm test cho phí phần trăm
