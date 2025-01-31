"""Cộng điểm thưởng cho giao dịch thanh toán / chuyển tiền của ví."""
import yaml

CONFIG = yaml.safe_load(open("src/points/config.yaml"))["points"]


def points_for(amount_vnd: int) -> int:
    if amount_vnd < CONFIG["min_txn_vnd_for_points"]:
        return 0
    return round(amount_vnd * CONFIG["earn_rate_per_10000_vnd"] / 10_000)


def earn(ledger, wallet_id: str, txn_id: str, amount_vnd: int) -> int:
    """Cộng điểm cho một giao dịch, không vượt trần điểm mỗi ngày của ví."""
    room = CONFIG["daily_cap_points"] - ledger.earned_today(wallet_id)
    pts = max(0, min(points_for(amount_vnd), room))
    if pts:
        ledger.add(wallet_id, f"earn:{txn_id}", pts)
    return pts


# == ghi chú thay đổi ==
# - Sửa typo trong docstring sổ điểm
# - Sửa typo trong docstring sổ điểm
# - Sửa typo trong docstring sổ điểm
# - Sửa typo trong docstring sổ điểm
# - Thêm test làm tròn điểm
# - Thêm test làm tròn điểm
