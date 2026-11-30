"""Monthly baseline loop: production, consumption, trade and accounting."""
from __future__ import annotations

from typing import Any

from .model import Community


def _produce(community: Community, available_hours: float) -> dict[str, float]:
    requests = {e.id: max(0.0, e.capacity * e.labour_per_unit) for e in community.enterprises}
    total_request = sum(requests.values())
    scale = 1.0 if total_request <= 0 else min(1.0, available_hours / total_request)

    produced = {"food": 0.0, "water": 0.0, "energy": 0.0}
    for enterprise in community.enterprises:
        requested = requests[enterprise.id]
        hours = requested * scale
        enterprise.hours_worked = hours
        enterprise.produced = min(enterprise.capacity, hours / enterprise.labour_per_unit)
        produced[enterprise.sector] = produced.get(enterprise.sector, 0.0) + enterprise.produced
    return produced


def _apply_household_delta(community: Community, delta: float) -> None:
    """Keep per-household cash consistent with the aggregate ledger balance."""
    if not community.households:
        return
    share = delta / len(community.households)
    for household in community.households:
        household.cash += share


def step(community: Community, employment_rate: float, hours_per_month: float) -> dict[str, Any]:
    demand = community.demand()
    available = community.available_hours(employment_rate, hours_per_month)
    produced = _produce(community, available)

    consumed: dict[str, float] = {}
    imported: dict[str, float] = {}
    exported: dict[str, float] = {}

    for sector in ("food", "water", "energy"):
        stock = community.stocks.get(sector, 0.0)
        supply = stock + produced.get(sector, 0.0)
        need = demand.get(sector, 0.0)
        take = min(need, supply)
        consumed[sector] = take
        deficit = max(0.0, need - take)
        imported[sector] = deficit
        # Surplus stays in store; no export in the baseline.
        exported[sector] = 0.0
        community.stocks[sector] = supply + deficit - take - exported[sector]

    payment = sum(consumed[s] * community.prices[s] for s in consumed)
    wages = sum(e.hours_worked for e in community.enterprises) * community.wage
    import_cost = sum(imported[s] * community.external_prices[s] for s in imported)
    export_revenue = sum(
        exported[s] * community.external_prices[s] * community.export_discount for s in exported
    )

    community.ledger.transfer("households", "pool", payment, "household consumption")
    community.ledger.transfer("pool", "households", wages, "wages")
    community.ledger.transfer("pool", "external", import_cost, "imports")
    if export_revenue:
        community.ledger.transfer("external", "pool", export_revenue, "exports")
    community.ledger.check()

    _apply_household_delta(community, -payment + wages)

    coverage = {
        s: (consumed[s] / demand[s]) if demand[s] else 1.0 for s in demand
    }
    self_sufficiency = {
        s: (produced.get(s, 0.0) / demand[s]) if demand[s] else 1.0 for s in demand
    }

    row = {
        "month": community.month,
        "population": community.population,
        "available_hours": available,
        "hours_worked": sum(e.hours_worked for e in community.enterprises),
        "demand": demand,
        "produced": produced,
        "consumed": consumed,
        "imported": imported,
        "coverage": coverage,
        "self_sufficiency": self_sufficiency,
        "household_payment": payment,
        "wages": wages,
        "import_cost": import_cost,
        "pool_balance": community.ledger.balances["pool"],
        "household_cash": community.household_cash(),
        "stocks": dict(community.stocks),
    }
    community.month += 1
    community.history.append(row)
    return row


def run(community: Community, months: int, employment_rate: float, hours_per_month: float) -> list[dict[str, Any]]:
    rows = []
    for _ in range(months):
        rows.append(step(community, employment_rate, hours_per_month))
    return rows
