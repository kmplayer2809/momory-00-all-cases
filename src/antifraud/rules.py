"""Luật chống gian lận cơ bản cho chuyển tiền giữa các ví."""
from datetime import timedelta

import yaml

from src.antifraud.circular import cycles

CONFIG = yaml.safe_load(open("src/antifraud/config.yaml"))["antifraud"]


def too_many_transfers(transfers: list[dict], wallet_id: str, now) -> bool:
    """Ví chuyển quá max_transfers_per_window lần trong velocity_window_minutes phút."""
    since = now - timedelta(minutes=CONFIG["velocity_window_minutes"])
    n = sum(1 for t in transfers if t["from"] == wallet_id and t["at"] >= since)
    return n > CONFIG["max_transfers_per_window"]


def flag(transfers: list[dict], wallet_id: str, now) -> list[str]:
    """Danh sách lý do nghi ngờ của một ví; rỗng nếu không có gì."""
    reasons = []
    if too_many_transfers(transfers, wallet_id, now):
        reasons.append("velocity")
    if any(wallet_id in c for c in cycles(transfers, now)):
        reasons.append("circular")
    return reasons


# == ghi chú thay đổi ==
# - Tách hàm đếm số lần chuyển
# - Log lý do nghi ngờ của ví
# - Ghi chú ngưỡng velocity
# - Thêm test luật velocity
# - Thêm test luật velocity
# - Thêm test luật velocity
# - Tách hàm đếm số lần chuyển
