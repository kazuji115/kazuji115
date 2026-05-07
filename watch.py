import time
from datetime import datetime
from rich.console import Console

import config
from db import init_db, save_trade
from polymarket_client import get_recent_trades
from notifier import notify

console = Console()


def format_trade(trade: dict) -> str:
    side = trade["side"]
    side_emoji = "🟢" if side == "BUY" else "🔴"
    title = (trade.get("title") or "?")[:40]
    outcome = trade.get("outcome", "?")
    price = trade.get("price", 0) or 0
    usdc = trade.get("usdcSize", 0) or 0
    return f"{side_emoji} {side} {outcome} @ {price:.2f} (${usdc:.0f}) — {title}"


def check_wallet(wallet: str) -> int:
    trades = get_recent_trades(wallet)
    new_count = 0
    for trade in reversed(trades):
        if save_trade(trade):
            new_count += 1
            line = format_trade(trade)
            console.print(f"  [bold cyan]NEW[/bold cyan] {wallet[:10]}... {line}")
            notify(
                title=f"Polymarket: {trade['side']} {trade.get('outcome', '?')}",
                message=(
                    f"${(trade.get('usdcSize') or 0):.0f} "
                    f"@ {(trade.get('price') or 0):.2f} — "
                    f"{(trade.get('title') or '')[:60]}"
                ),
            )
    return new_count


def main():
    config.validate()
    init_db()
    console.print("[bold green]Polymarket Watcher 起動[/bold green]")
    console.print(f"  ウォレット数: {len(config.WATCH_WALLETS)}")
    console.print(f"  間隔: {config.POLL_INTERVAL}秒")
    console.print("  Ctrl+Cで停止\n")

    iteration = 0
    while True:
        iteration += 1
        ts = datetime.now().strftime("%H:%M:%S")
        total_new = 0
        for wallet in config.WATCH_WALLETS:
            total_new += check_wallet(wallet)
        if total_new == 0:
            console.print(f"[dim]{ts} #{iteration} 新規なし[/dim]")
        else:
            console.print(f"[bold]{ts} #{iteration} 新規{total_new}件[/bold]")
        time.sleep(config.POLL_INTERVAL)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        console.print("\n[yellow]停止しました[/yellow]")
