"""Batch quyết toán: gom giao dịch trong ngày gửi ngân hàng."""
import yaml

CONFIG = yaml.safe_load(open("src/settlement/config.yaml"))["settlement"]


def run(transactions):
    batch = []
    for tx in transactions:
        batch.append(tx)
        if len(batch) == CONFIG["batch_size"]:
            yield batch
            batch = []
    if batch:
        yield batch


# == ghi chú thay đổi ==
# - Thêm báo cáo chênh lệch cuối ngày
