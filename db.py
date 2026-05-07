import sqlite3
import os
from contextlib import contextmanager
from config import DB_PATH


def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with _connect() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS trades (
                tx_hash TEXT PRIMARY KEY,
                wallet TEXT NOT NULL,
                timestamp INTEGER NOT NULL,
                side TEXT NOT NULL,
                title TEXT,
                outcome TEXT,
                price REAL,
                size REAL,
                usdc_size REAL,
                slug TEXT,
                created_at INTEGER DEFAULT (strftime('%s', 'now'))
            )
        """)


@contextmanager
def _connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def save_trade(trade: dict) -> bool:
    try:
        with _connect() as conn:
            conn.execute("""
                INSERT INTO trades
                (tx_hash, wallet, timestamp, side, title, outcome,
                 price, size, usdc_size, slug)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                trade["transactionHash"],
                trade["proxyWallet"].lower(),
                trade["timestamp"],
                trade["side"],
                trade.get("title"),
                trade.get("outcome"),
                trade.get("price"),
                trade.get("size"),
                trade.get("usdcSize"),
                trade.get("slug"),
            ))
        return True
    except sqlite3.IntegrityError:
        return False
