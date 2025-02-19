"""Phát hiện chuyển tiền vòng giữa các ví (INC-2025-008)."""
from collections import defaultdict
from datetime import timedelta

import yaml

CONFIG = yaml.safe_load(open("src/antifraud/config.yaml"))["antifraud"]


def cycles(transfers: list[dict], now) -> list[list[str]]:
    """Các vòng ví A -> B -> ... -> A trong circular_window_hours giờ, dài từ circular_min_wallets ví trở lên."""
    since = now - timedelta(hours=CONFIG["circular_window_hours"])
    nxt = defaultdict(set)
    for t in transfers:
        if t["at"] >= since:
            nxt[t["from"]].add(t["to"])
    found, seen = [], set()
    for start in list(nxt):
        stack = [(start, [start])]
        while stack:
            node, path = stack.pop()
            for to in nxt.get(node, ()):
                if to == start and len(path) >= CONFIG["circular_min_wallets"]:
                    if frozenset(path) not in seen:
                        seen.add(frozenset(path))
                        found.append(path)
                elif to not in path:
                    stack.append((to, path + [to]))
    return found
