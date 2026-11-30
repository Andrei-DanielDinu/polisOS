"""Seasonality, storage, elasticity, compliance and shock tests."""
from __future__ import annotations

import unittest

from polisos_sim.engine import MODES, run
from polisos_sim.scenario import load_scenario

SCENARIO = "scenarios/drought_year.json"


class SeasonalityTests(unittest.TestCase):
    def _load(self):
        return load_scenario(SCENARIO)

    def test_production_varies_with_season(self) -> None:
        community, config = self._load()
        rows = run(community, 12, 0.62, 160.0, "baseline")
        food = [round(row["produced"]["food"], 3) for row in rows]
        self.assertGreater(len(set(food)), 3, food)

    def test_storage_capacity_respected(self) -> None:
        community, config = self._load()
        rows = run(community, 24, 0.62, 160.0, "baseline")
        caps = community.storage_capacity
        for row in rows:
            for sector, value in row["stocks"].items():
                self.assertLessEqual(value, caps[sector] + 1e-6, sector)

    def test_price_elasticity_reduces_demand(self) -> None:
        community, _ = self._load()
        base_demand = community.demand()["food"]
        community.prices["food"] = community.base_prices["food"] * 1.5
        self.assertLess(community.demand()["food"], base_demand)

    def test_binding_compliance_reduces_available_hours(self) -> None:
        community, _ = self._load()
        rows = run(community, 1, 0.62, 160.0, "binding")
        base = community.working_age_people() * 0.62 * 160.0
        self.assertAlmostEqual(rows[0]["available_hours"], base * 0.92, places=6)

    def test_shock_reduces_production(self) -> None:
        with_shock, _ = self._load()
        without, _ = self._load()
        without.shocks = []
        rows_with = run(with_shock, 6, 0.62, 160.0, "baseline")
        rows_without = run(without, 6, 0.62, 160.0, "baseline")
        self.assertLess(rows_with[5]["produced"]["food"], rows_without[5]["produced"]["food"])

    def test_all_modes_balance_under_seasonality(self) -> None:
        for mode in MODES:
            with self.subTest(mode=mode):
                community, _ = self._load()
                run(community, 12, 0.62, 160.0, mode)
                community.ledger.check()


if __name__ == "__main__":
    unittest.main()
