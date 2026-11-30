"""Command-line entry point for the PolisOS baseline simulation."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from .engine import MODES, run
from .scenario import load_scenario


def _fmt(value: float, digits: int = 2) -> str:
    return f"{value:,.{digits}f}"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run the PolisOS baseline simulation")
    parser.add_argument("--scenario", default=None, help="path to a scenario JSON file")
    parser.add_argument("--months", type=int, default=None, help="override scenario months")
    parser.add_argument("--mode", choices=MODES, default="baseline", help="coordination mechanism")
    parser.add_argument("--json", action="store_true", help="print full JSON output")
    args = parser.parse_args(argv)

    community, config = load_scenario(args.scenario)
    months = args.months if args.months is not None else int(config.get("months", 12))
    rows = run(
        community,
        months,
        employment_rate=float(config["population"]["employment_rate"]),
        hours_per_month=float(config["population"]["hours_per_month"]),
        mode=args.mode,
    )

    if args.json:
        print(json.dumps(rows, indent=2))
        return 0

    print(f"scenario: {config.get('name', Path(args.scenario or 'baseline').stem)}")
    print(f"population: {community.population} | households: {len(community.households)} | months: {months} | mode: {args.mode}")
    print("month  coverage(food/water/energy)  self-suff(food/water/energy)  pool  household cash")
    for row in rows:
        cov = "/".join(f"{row['coverage'][s]:.2f}" for s in ("food", "water", "energy"))
        ss = "/".join(f"{row['self_sufficiency'][s]:.2f}" for s in ("food", "water", "energy"))
        print(
            f"{row['month']:>5}  {cov:>24}  {ss:>28}  {_fmt(row['pool_balance']):>10}  {_fmt(row['household_cash']):>14}"
        )
    community.ledger.check()
    print(f"ledger total (must be 0): {community.ledger.total():.6f}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
