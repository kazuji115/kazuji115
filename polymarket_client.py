import requests
from config import DATA_API_BASE, ACTIVITY_LIMIT


def get_recent_trades(wallet: str, limit: int = ACTIVITY_LIMIT) -> list:
    url = f"{DATA_API_BASE}/activity"
    params = {
        "user": wallet,
        "type": "TRADE",
        "limit": limit,
        "sortBy": "TIMESTAMP",
        "sortDirection": "DESC",
    }
    try:
        resp = requests.get(url, params=params, timeout=10)
        resp.raise_for_status()
        data = resp.json()
        return data if isinstance(data, list) else []
    except requests.exceptions.RequestException as e:
        print(f"  ⚠️  API失敗 ({wallet[:10]}...): {e}")
        return []
