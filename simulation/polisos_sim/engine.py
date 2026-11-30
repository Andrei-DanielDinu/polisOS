"""Monthly loop with selectable coordination mechanisms.

Modes:
  baseline    fixed prices, capacity-driven production (D-02 reference)
  market      capacity-driven production, prices respond to scarcity
  negotiated  production targets equal demand, labour shared proportionally
  indicative  demand targets, labour allocated by essential priority
  binding     demand quotas, priority allocation, output capped at quota
  adaptive    per-sector: binding for sectors below the coverage threshold,
              market pricing elsewhere
"""
from __future__ import annotations

from typing import Any

from .model import Community

MODES = ("baseline", "market", "negotiated", "indicative", "binding", "adaptive")
PRIORITY = ("food", "water", "energy")
ADAPTIVE_THRESHOLD = 0.95
PRICE_STEP = 0.10


def _active_shocks(community: Community):
    for shock in community.shocks:
        start = int(shock.get("month", 0))
        duration = int(shock.get("duration", 1))
        if start <= community.month < start + duration:
            yield shock


def _shock_mult(community: Community, sector: str, key: str) -> float:
    value = 1.0
    for shock in _active_shocks(community):
        if shock.get("sector") in (sector, "*"):
            value *= float(shock.get(key, 1.0))
    return value


def _season_mult(community: Community, sector: str, kind: str) -> float:
    series = community.seasonality.get(f"{sector}_{kind}", [1.0] * 12)
    return float(series[community.month % 12])


def _sector_enterprises(community: Community, sector: str):
    return [e for e in community.enterprises if e.sector == sector]


def _sector_capacity(community: Community, sector: str) -> float:
    return sum(e.capacity for e in _sector_enterprises(community, sector))


def _targets(community: Community, demand: dict[str, float], mode: str) -> dict[str, float]:
    if mode in ("baseline", "market"):
        return {s: _sector_capacity(community, s) for s in PRIORITY}
    return {s: demand.get(s, 0.0) for s in PRIORITY}


def _binding_sectors(community: Community, mode: str) -> set[str]:
    if mode == "binding":
        return set(PRIORITY)
    if mode == "adaptive":
        return {s for s in PRIORITY if community.last_coverage.get(s, 1.0) < ADAPTIVE_THRESHOLD}
    return set()


def _allocate_hours(
    community: Community,
    targets: dict[str, float],
    available: float,
    mode: str,
) -> dict[str, float]:
    """Return enterprise id -> allocated hours."""
    requests: dict[str, float] = {}
    for sector in PRIORITY:
        enterprises = _sector_enterprises(community, sector)
        sector_capacity = sum(e.capacity for e in enterprises) or 1.0
        for e in enterprises:
            share = e.capacity / sector_capacity
            enterprise_target = min(targets[sector] * share, e.capacity)
            requests[e.id] = enterprise_target * e.labour_per_unit

    hours: dict[str, float] = {e.id: 0.0 for e in community.enterprises}

    if mode in ("indicative", "binding", "adaptive"):
        ordered = list(PRIORITY)
        if mode == "adaptive":
            binding = _binding_sectors(community, mode)
            ordered = [s for s in PRIORITY if s in binding] + [s for s in PRIORITY if s not in binding]
        remaining = available
        for sector in ordered:
            for e in _sector_enterprises(community, sector):
                take = min(requests[e.id], remaining)
                hours[e.id] = take
                remaining -= take
        return hours

    total_request = sum(requests.values())
    scale = 1.0 if total_request <= 0 else min(1.0, available / total_request)
    for e in community.enterprises:
        hours[e.id] = requests[e.id] * scale
    return hours


def _produce(
    community: Community,
    targets: dict[str, float],
    available: float,
    mode: str,
) -> dict[str, float]:
    hours = _allocate_hours(community, targets, available, mode)
    binding = _binding_sectors(community, mode)
    produced = {s: 0.0 for s in PRIORITY}

    for enterprise in community.enterprises:
        allocated = hours[enterprise.id]
        enterprise.hours_worked = allocated
        output = min(enterprise.capacity, allocated / enterprise.labour_per_unit)
        output *= _season_mult(community, enterprise.sector, "production")
        output *= _shock_mult(community, enterprise.sector, "production_mult")
        if mode == "negotiated" or enterprise.sector in binding:
            output = min(output, targets[enterprise.sector])
        enterprise.produced = max(0.0, min(enterprise.capacity, output))
        produced[enterprise.sector] = produced.get(enterprise.sector, 0.0) + enterprise.produced
    return produced


def _apply_household_delta(community: Community, delta: float) -> None:
    """Keep per-household cash consistent with the aggregate ledger balance."""
    if not community.households:
        return
    share = delta / len(community.households)
    for household in community.households:
        household.cash += share


def _update_prices(
    community: Community,
    demand: dict[str, float],
    consumed: dict[str, float],
    mode: str,
) -> None:
    if mode not in ("market", "adaptive"):
        return
    for sector in PRIORITY:
        need = demand.get(sector, 0.0)
        if need <= 0:
            continue
        scarcity = max(0.0, (need - consumed.get(sector, 0.0)) / need)
        price = community.prices[sector] * (1.0 + PRICE_STEP * scarcity)
        low = community.base_prices[sector] * 0.5
        high = community.base_prices[sector] * 2.0
        community.prices[sector] = min(high, max(low, price))


def step(
    community: Community,
    employment_rate: float,
    hours_per_month: float,
    mode: str = "baseline",
) -> dict[str, Any]:
    if mode not in MODES:
        raise ValueError(f"unknown mode: {mode}")

    demand = community.demand()
    for sector in PRIORITY:
        demand[sector] = demand.get(sector, 0.0) * _shock_mult(community, sector, "demand_mult")
    available = community.available_hours(employment_rate, hours_per_month)
    available *= max(0.0, 1.0 - community.compliance_fraction.get(mode, 0.0))
    for sector in PRIORITY:
        community.stocks[sector] = community.stocks.get(sector, 0.0) * (1.0 - community.spoilage.get(sector, 0.0))
    targets = _targets(community, demand, mode)
    produced = _produce(community, targets, available, mode)

    consumed: dict[str, float] = {}
    imported: dict[str, float] = {}
    exported: dict[str, float] = {}

    for sector in PRIORITY:
        stock = community.stocks.get(sector, 0.0)
        supply = stock + produced.get(sector, 0.0)
        need = demand.get(sector, 0.0)
        take = min(need, supply)
        consumed[sector] = take
        deficit = max(0.0, need - take)
        imported[sector] = deficit
        exported[sector] = 0.0
        # Imports are consumed in the same month; they must not accumulate as stock.
        stock_after = supply - take
        cap = community.storage_capacity.get(sector, float("inf"))
        if stock_after > cap:
            exported[sector] = stock_after - cap
            stock_after = cap
        community.stocks[sector] = stock_after

    payment = sum(consumed[s] * community.prices[s] for s in consumed)
    wages = sum(e.hours_worked for e in community.enterprises) * community.wage
    import_cost = sum(
        imported[s] * community.external_prices[s] * _shock_mult(community, s, "import_price_mult")
        for s in imported
    )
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

    coverage = {s: (consumed[s] / demand[s]) if demand[s] else 1.0 for s in demand}
    self_sufficiency = {s: (produced.get(s, 0.0) / demand[s]) if demand[s] else 1.0 for s in demand}
    community.last_coverage = coverage
    _update_prices(community, demand, consumed, mode)

    row = {
        "month": community.month,
        "mode": mode,
        "season_month": community.month % 12,
        "compliance_fraction": community.compliance_fraction.get(mode, 0.0),
        "population": community.population,
        "available_hours": available,
        "hours_worked": sum(e.hours_worked for e in community.enterprises),
        "demand": demand,
        "produced": produced,
        "consumed": consumed,
        "imported": imported,
        "coverage": coverage,
        "self_sufficiency": self_sufficiency,
        "prices": dict(community.prices),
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


def run(
    community: Community,
    months: int,
    employment_rate: float,
    hours_per_month: float,
    mode: str = "baseline",
) -> list[dict[str, Any]]:
    return [step(community, employment_rate, hours_per_month, mode) for _ in range(months)]
