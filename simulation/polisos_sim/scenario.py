"""Scenario loading and synthetic population construction."""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from .model import Community, Enterprise, Household, Ledger, Person

DEFAULT_SCENARIO = Path(__file__).resolve().parent.parent / "scenarios" / "baseline.json"


def _age_counts(total: int, shares: dict[str, float]) -> tuple[int, int, int]:
    under = int(round(total * shares["under15"]))
    over = int(round(total * shares["over65"]))
    working = total - under - over
    if working < 0:
        raise ValueError("age shares exceed population")
    return under, working, over


def load_scenario(path: str | Path | None = None) -> tuple[Community, dict[str, Any]]:
    scenario_path = Path(path) if path else DEFAULT_SCENARIO
    config = json.loads(scenario_path.read_text(encoding="utf-8"))

    total = int(config["population"]["persons"])
    under, working, over = _age_counts(total, config["population"]["age_shares"])
    persons = [Person(age=10)] * under + [Person(age=40)] * working + [Person(age=72)] * over
    if len(persons) != total:
        raise AssertionError("population construction mismatch")

    households_count = int(config["households"]["count"])
    households = [Household(id=i, members=[]) for i in range(households_count)]
    for index, person in enumerate(persons):
        households[index % households_count].members.append(person)

    initial_household_cash = float(config["initial_cash"]["households"])
    per_household = initial_household_cash / households_count
    for household in households:
        household.cash = per_household

    enterprises = [
        Enterprise(
            id=item["id"],
            sector=item["sector"],
            capacity=float(item["capacity"]),
            labour_per_unit=float(item["labour_per_unit"]),
        )
        for item in config["enterprises"]
    ]

    stocks = {
        "food": float(config["initial_stocks"]["food_kg"]),
        "water": float(config["initial_stocks"]["water_m3"]),
        "energy": float(config["initial_stocks"]["energy_kwh"]),
    }
    prices = {
        "food": float(config["prices"]["food_per_kg"]),
        "water": float(config["prices"]["water_per_m3"]),
        "energy": float(config["prices"]["energy_per_kwh"]),
    }
    external_prices = {
        "food": float(config["external"]["food_per_kg"]),
        "water": float(config["external"]["water_per_m3"]),
        "energy": float(config["external"]["energy_per_kwh"]),
    }

    pool_cash = float(config["initial_cash"]["pool"])
    ledger = Ledger(
        {
            "households": initial_household_cash,
            "pool": pool_cash,
            "external": -(initial_household_cash + pool_cash),
        }
    )

    community = Community(
        persons=persons,
        households=households,
        enterprises=enterprises,
        stocks=stocks,
        prices=prices,
        external_prices=external_prices,
        wage=float(config["prices"]["wage_per_hour"]),
        export_discount=float(config["external"]["export_discount"]),
        kcal_per_kg=float(config["demand"]["food_kcal_per_kg"]),
        demand_config={
            "kcal_per_person_day": float(config["demand"]["kcal_per_person_day"]),
            "water_litres_per_person_day": float(config["demand"]["water_litres_per_person_day"]),
            "energy_kwh_per_household_month": float(config["demand"]["energy_kwh_per_household_month"]),
        },
        ledger=ledger,
        seasonality=config.get("seasonality", {}),
        storage_capacity={
            "food": float(config.get("storage_capacity", {}).get("food", float("inf"))),
            "water": float(config.get("storage_capacity", {}).get("water", float("inf"))),
            "energy": float(config.get("storage_capacity", {}).get("energy", float("inf"))),
        },
        spoilage={
            "food": float(config.get("spoilage", {}).get("food", 0.0)),
            "water": float(config.get("spoilage", {}).get("water", 0.0)),
            "energy": float(config.get("spoilage", {}).get("energy", 0.0)),
        },
        elasticity={
            "food": float(config.get("elasticity", {}).get("food", 0.0)),
            "water": float(config.get("elasticity", {}).get("water", 0.0)),
            "energy": float(config.get("elasticity", {}).get("energy", 0.0)),
        },
        compliance_fraction={
            "baseline": 0.0,
            "market": 0.0,
            "negotiated": float(config.get("compliance_fraction", {}).get("negotiated", 0.0)),
            "indicative": float(config.get("compliance_fraction", {}).get("indicative", 0.0)),
            "binding": float(config.get("compliance_fraction", {}).get("binding", 0.0)),
            "adaptive": float(config.get("compliance_fraction", {}).get("adaptive", 0.0)),
        },
        shocks=list(config.get("shocks", [])),
    )
    return community, config
