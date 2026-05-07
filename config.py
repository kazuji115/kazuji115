import os
from dotenv import load_dotenv

load_dotenv()

WATCH_WALLETS = [
    w.strip().lower()
    for w in os.getenv("WATCH_WALLETS", "").split(",")
    if w.strip()
]
POLL_INTERVAL = int(os.getenv("POLL_INTERVAL", "30"))
ACTIVITY_LIMIT = int(os.getenv("ACTIVITY_LIMIT", "20"))
DATA_API_BASE = "https://data-api.polymarket.com"
DB_PATH = "data/watcher.db"


def validate():
    if not WATCH_WALLETS:
        raise ValueError("WATCH_WALLETSが空です")
    for w in WATCH_WALLETS:
        if not w.startswith("0x") or len(w) != 42:
            raise ValueError(f"不正なアドレス: {w}")
