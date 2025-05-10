"""Bảng phí: đọc trực tiếp từ DB (replica) mỗi lần, KHÔNG cache trong service."""


def current_fees(db) -> dict:
    return {r["channel"]: r["fee"] for r in db.query("SELECT channel, fee FROM fee_table WHERE active")}


# == ghi chú thay đổi ==
# - Ghi chú: phí đổi theo chiến dịch
# - Làm tròn phí theo quy định mới
# - Làm tròn phí theo quy định mới
