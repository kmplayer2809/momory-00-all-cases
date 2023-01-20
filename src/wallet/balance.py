"""Số dư ví."""


def balance(db, wallet_id: str) -> int:
    return db.scalar("SELECT balance FROM wallets WHERE id = %s", wallet_id)
