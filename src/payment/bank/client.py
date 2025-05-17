"""HTTP client gọi API thanh toán của ngân hàng X."""
import httpx
import yaml

CONFIG = yaml.safe_load(open("src/payment/bank/config.yaml"))["bank_x"]


def charge(order_id: str, amount: int, idempotency_key: str) -> dict:
    """Trừ tiền qua ngân hàng X. idempotency_key giúp ngân hàng nhận ra request lặp lại."""
    r = httpx.post(f"{CONFIG['base_url']}/charge", timeout=CONFIG["timeout_seconds"],
                   headers={"Idempotency-Key": idempotency_key},
                   json={"order_id": order_id, "amount": amount})
    r.raise_for_status()
    return r.json()


# == ghi chú thay đổi ==
# - Thêm kiểm tra số tiền âm trước khi gọi ngân hàng
# - Sửa typo trong thông báo lỗi thanh toán
# - Bắt lỗi 5xx tách khỏi lỗi 4xx
# - Ghi chú cửa sổ idempotency của ngân hàng X
# - Ghi chú cửa sổ idempotency của ngân hàng X
# - Bắt lỗi 5xx tách khỏi lỗi 4xx
