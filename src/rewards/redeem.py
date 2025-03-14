"""Đổi điểm lấy quà."""
import yaml

from src.rewards.catalog import get_reward

CONFIG = yaml.safe_load(open("src/rewards/config.yaml"))["rewards"]


def redeem(ledger, wallet_id: str, reward_id: str, request_id: str) -> dict:
    reward = get_reward(reward_id)
    spendable = ledger.balance(wallet_id, older_than_hours=CONFIG["redeem_hold_hours"])
    if spendable < reward["points"]:
        raise ValueError("không đủ điểm (điểm mới cộng có thể đang tạm giữ)")
    ledger.add(wallet_id, f"redeem:{request_id}", -reward["points"])
    return {"wallet_id": wallet_id, "reward": reward["name"], "status": "issued"}


# == ghi chú thay đổi ==
# - Thêm test đổi quà khi thiếu điểm
# - Thêm test đổi quà khi thiếu điểm
# - Log mỗi lần đổi quà
# - Thêm test đổi quà khi thiếu điểm
