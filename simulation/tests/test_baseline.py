"""Baseline tests: population construction, accounting, stock balance, determinism."""
from __future__ import annotations

import unittest

from polisos_sim.engine import run, step
from polisos_sim.scenario import load_scenario


class BaselineTests(unittest.TestCase):
    def setUp(self) -> None:
        self.community, self.config = load_scenario()
        self.employment = float(self.config["population"]["employment_rate"])
        self.hours = float(self.config["population"]["hours_per_month"])

    def test_population_and_households(self) -> None:
        self.assertEqual(self.community.population, 150)
        self.assertEqual(len(self.community.households), 55)
        self.assertEqual(sum(len(h.members) for h in self.community.households), 150)

    def test_ledger_starts_balanced(self) -> None:
        self.community.ledger.check()

    def test_ledger_stays_balanced(self) -> None:
        run(self.community, 12, self.employment, self.hours)
        self.community.ledger.check()

    def test_household_cash_matches_ledger(self) -> None:
        run(self.community, 3, self.employment, self.hours)
        self.assertAlmostEqual(
            self.community.household_cash(),
            self.community.ledger.balances["households"],
            places=6,
        )

    def test_stock_balance_first_month(self) -> None:
        initial = dict(self.community.stocks)
        row = step(self.community, self.employment, self.hours)
        for sector in ("food", "water", "energy"):
            expected = (
                initial[sector]
                + row["produced"][sector]
                + row["imported"][sector]
                - row["consumed"][sector]
            )
            self.assertAlmostEqual(row["stocks"][sector], expected, places=6)

    def test_no_negative_stocks(self) -> None:
        run(self.community, 12, self.employment, self.hours)
        for sector, value in self.community.stocks.items():
            self.assertGreaterEqual(value, -1e-9, sector)

    def test_coverage_bounds(self) -> None:
        rows = run(self.community, 12, self.employment, self.hours)
        for row in rows:
            for sector, value in row["coverage"].items():
                self.assertGreaterEqual(value, 0.0, sector)
                self.assertLessEqual(value, 1.0 + 1e-9, sector)

    def test_determinism(self) -> None:
        first, _ = load_scenario()
        second, _ = load_scenario()
        run(first, 12, self.employment, self.hours)
        run(second, 12, self.employment, self.hours)
        self.assertEqual(first.stocks, second.stocks)
        self.assertEqual(first.ledger.balances, second.ledger.balances)


if __name__ == "__main__":
    unittest.main()
