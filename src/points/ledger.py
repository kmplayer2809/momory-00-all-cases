"""Sổ điểm của ví: cộng, trừ, điểm đã cộng trong ngày (giờ Việt Nam)."""
from datetime import datetime
from zoneinfo import ZoneInfo

VN = ZoneInfo("Asia/Ho_Chi_Minh")


class Ledger:
    def __init__(self, db):
        self.db = db

    def add(self, wallet_id: str, entry_id: str, points: int) -> None:
        """entry_id duy nhất: ghi lại cùng một entry không cộng/trừ hai lần."""
        self.db.execute("INSERT INTO points_ledger (entry_id, wallet_id, points, at) VALUES (%s, %s, %s, now()) "
                        "ON CONFLICT (entry_id) DO NOTHING", (entry_id, wallet_id, points))

    def earned_today(self, wallet_id: str) -> int:
        today = datetime.now(VN).date()
        return self.db.scalar("SELECT coalesce(sum(points), 0) FROM points_ledger WHERE wallet_id = %s "
                              "AND points > 0 AND (at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date = %s",
                              (wallet_id, today))

    def balance(self, wallet_id: str, older_than_hours: int = 0) -> int:
        """Số điểm của ví; older_than_hours > 0 chỉ tính điểm cộng trước mốc đó (điểm đang tạm giữ không tính)."""
        return self.db.scalar("SELECT coalesce(sum(points), 0) FROM points_ledger WHERE wallet_id = %s "
                              "AND (points < 0 OR at <= now() - make_interval(hours => %s))",
                              (wallet_id, older_than_hours))


# == ghi chú thay đổi ==
# - Tính điểm trong ngày theo giờ Việt Nam
# - Chặn cộng điểm trùng cho cùng giao dịch
# - Sửa typo trong docstring sổ điểm
