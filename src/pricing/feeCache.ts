// Cache bảng phí dùng chung qua Redis; xoá key khi đổi chiến dịch.
import Redis from "ioredis";
import config from "./config.json";

const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379");
const KEY = "fee-table";

export async function getCached<T>(load: () => Promise<T>): Promise<T> {
  const hit = await redis.get(KEY);
  if (hit) {
    return JSON.parse(hit) as T;
  }
  const value = await load();
  await redis.set(KEY, JSON.stringify(value), "EX", config.cacheTtlSeconds);
  return value;
}

export async function invalidate(): Promise<void> {
  await redis.del(KEY);
}
