"""API thanh toán của ví."""
import uuid

from src.payment.bank import client
from src.payment.retry.policy import with_retry


def pay(order_id: str, amount: int) -> dict:
    key = str(uuid.uuid4())  # cùng một key cho mọi lần retry của một giao dịch
    return with_retry(client.charge, order_id, amount, key)


# == ghi chú thay đổi ==
# - Refactor client dùng chung httpx
# - Thêm log request id khi gọi ngân hàng X
# - Chuẩn hoá mã lỗi từ ngân hàng X
# - Sửa typo trong thông báo lỗi thanh toán
# - Refactor client dùng chung httpx
# - Thêm metric thời gian phản hồi ngân hàng X
# - Chuẩn hoá mã lỗi từ ngân hàng X
# - Refactor client dùng chung httpx
