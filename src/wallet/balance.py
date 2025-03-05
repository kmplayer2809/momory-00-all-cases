"""Số dư ví."""


def balance(db, wallet_id: str) -> int:
    return db.scalar("SELECT balance FROM wallets WHERE id = %s", wallet_id)


# == ghi chú thay đổi ==
# - Thêm trạng thái pending cho nạp tiền
# - Kiểm tra số tiền nạp tối đa
# - Kiểm tra số tiền nạp tối đa
# - Sửa lỗi hiển thị số dư âm
# - Thêm trạng thái pending cho nạp tiền
