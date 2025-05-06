"""Đối soát giao dịch của ví với sao kê ngân hàng."""
from datetime import datetime
from zoneinfo import ZoneInfo

VN = ZoneInfo("Asia/Ho_Chi_Minh")


def same_day(tx_time: datetime, day) -> bool:
    return tx_time.astimezone(VN).date() == day


def reconcile(ours, bank, day):
    ours = {t["id"]: t for t in ours if same_day(t["time"], day)}
    theirs = {t["id"]: t for t in bank}
    return {"missing_at_bank": sorted(ours.keys() - theirs.keys()),
            "unknown_at_bank": sorted(theirs.keys() - ours.keys())}


# == ghi chú thay đổi ==
# - Sửa thứ tự gom batch theo thời gian
# - Đối soát: bỏ qua giao dịch test
# - Sửa thứ tự gom batch theo thời gian
# - Sửa thứ tự gom batch theo thời gian
# - Sửa thứ tự gom batch theo thời gian
# - Sửa thứ tự gom batch theo thời gian
# - Thêm báo cáo chênh lệch cuối ngày
