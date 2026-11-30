"""Core entities and double-entry ledger for the PolisOS baseline simulation.

All values are synthetic unless a scenario explicitly cites a source.
The ledger keeps a zero-sum balance across households, the community pool and
the external sector, so accounting errors are visible immediately.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True)
class Person:
    age: int


@dataclass
class Household:
    id: int
    members: list[Person]
    cash: float = 0.0


@dataclass
class Enterprise:
    id: str
    sector: str
    capacity: float
    labour_per_unit: float
    hours_worked: float = 0.0
    produced: float = 0.0


class Ledger:
    """Zero-sum ledger. Every transfer debits one account and credits another."""

    def __init__(self, balances: dict[str, float]):
        self.balances = {k: float(v) for k, v in balances.items()}
        self.entries: list[dict[str, Any]] = []

    def transfer(self, source: str, target: str, amount: float, memo: str) -> None:
        if amount < 0:
            raise ValueError(f"negative transfer: {amount}")
        if source not in self.balances or target not in self.balances:
            raise KeyError(f"unknown account in {source} -> {target}")
        self.balances[source] -= amount
        self.balances[target] += amount
        self.entries.append(
            {"memo": memo, "source": source, "target": target, "amount": amount}
        )

    def total(self) -> float:
        return sum(self.balances.values())

    def check(self, tolerance: float = 1e-6) -> None:
        if abs(self.total()) > tolerance:
            raise AssertionError(f"ledger out of balance: {self.total()}")


@dataclass
class Community:
    persons: list[Person]
    households: list[Household]
    enterprises: list[Enterprise]
    stocks: dict[str, float]
    prices: dict[str, float]
    external_prices: dict[str, float]
    wage: float
    export_discount: float
    kcal_per_kg: float
    demand_config: dict[str, float]
    ledger: Ledger
    base_prices: dict[str, float] = field(default_factory=dict)
    last_coverage: dict[str, float] = field(default_factory=dict)
    seasonality: dict[str, list[float]] = field(default_factory=dict)
    storage_capacity: dict[str, float] = field(default_factory=dict)
    spoilage: dict[str, float] = field(default_factory=dict)
    elasticity: dict[str, float] = field(default_factory=dict)
    compliance_fraction: dict[str, float] = field(default_factory=dict)
    shocks: list[dict[str, Any]] = field(default_factory=list)
    month: int = 0
    history: list[dict[str, Any]] = field(default_factory=list)

    def __post_init__(self) -> None:
        if not self.base_prices:
            self.base_prices = dict(self.prices)
        if not self.storage_capacity:
            self.storage_capacity = {s: float("inf") for s in ("food", "water", "energy")}
        if not self.spoilage:
            self.spoilage = {s: 0.0 for s in ("food", "water", "energy")}
        if not self.elasticity:
            self.elasticity = {s: 0.0 for s in ("food", "water", "energy")}
        if not self.compliance_fraction:
            self.compliance_fraction = {m: 0.0 for m in ("baseline", "market", "negotiated", "indicative", "binding", "adaptive")}

    # ---- derived quantities -------------------------------------------------

    @property
    def population(self) -> int:
        return len(self.persons)

    def working_age_people(self) -> int:
        return sum(1 for p in self.persons if 15 <= p.age < 65)

    def available_hours(self, employment_rate: float, hours_per_month: float) -> float:
        return self.working_age_people() * employment_rate * hours_per_month

    def demand(self) -> dict[str, float]:
        persons = self.population
        households = len(self.households)
        kcal = persons * self.demand_config["kcal_per_person_day"] * 30.0
        base = {
            "food": kcal / self.kcal_per_kg,
            "water": persons * self.demand_config["water_litres_per_person_day"] * 30.0 / 1000.0,
            "energy": households * self.demand_config["energy_kwh_per_household_month"],
        }
        month = self.month % 12
        out: dict[str, float] = {}
        for sector, value in base.items():
            seasonal = self.seasonality.get(f"{sector}_demand", [1.0] * 12)[month]
            price = self.prices.get(sector, 0.0)
            base_price = self.base_prices.get(sector, price) or price
            elasticity = self.elasticity.get(sector, 0.0)
            price_factor = (price / base_price) ** elasticity if elasticity and base_price else 1.0
            out[sector] = value * seasonal * price_factor
        return out

    def household_cash(self) -> float:
        return sum(h.cash for h in self.households)
