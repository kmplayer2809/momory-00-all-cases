"""Bảng phí: đọc trực tiếp từ DB (replica) mỗi lần, KHÔNG cache trong service."""


import time

_cache = {"at": 0, "fees": None}
TTL = 15 * 60


def current_fees(db) -> dict:
    if _cache["fees"] is not None and time.time() - _cache["at"] < TTL:
        return _cache["fees"]
    return {r["channel"]: r["fee"] for r in db.query("SELECT channel, fee FROM fee_table WHERE active")}
