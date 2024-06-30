"""Chính sách retry khi ngân hàng X lỗi hoặc timeout."""
import time

import yaml

CONFIG = yaml.safe_load(open("src/payment/retry/config.yaml"))["retry"]


def with_retry(fn, *args, **kw):
    last = None
    for attempt in range(CONFIG["max_retries"]):
        try:
            return fn(*args, **kw)
        except Exception as e:  # timeout hoặc 5xx
            last = e
            time.sleep(CONFIG["backoff_seconds"])
    raise last


# == ghi chú thay đổi ==
# - Refactor client dùng chung httpx
# - Thêm metric thời gian phản hồi ngân hàng X
# - Thêm metric thời gian phản hồi ngân hàng X
# - Ghi chú cửa sổ idempotency của ngân hàng X
# - Refactor client dùng chung httpx
