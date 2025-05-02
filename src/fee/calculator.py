"""Tính phí giao dịch theo kênh."""
from src.fee.fee_table import current_fees


def fee_for(db, channel: str, amount: int) -> int:
    rule = current_fees(db).get(channel, 0)
    return rule if rule >= 1 else round(amount * rule)


# == ghi chú thay đổi ==
# - Đọc bảng phí từ replica
# - Thêm test cho phí phần trăm
# - Làm tròn phí theo quy định mới
# - Thêm phí cho kênh nạp thẻ
# - Ghi chú: phí đổi theo chiến dịch
