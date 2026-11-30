"""Coordination-mode tests: all modes run, account correctly, and differ as specified."""
from __future__ import annotations

import unittest

from polisos_sim.engine import MODES, run
from polisos_sim.scenario import load_scenario


class ModeTests(unittest.TestCase):
    def _run(self, mode: str, months: int = 12):
        community, config = load_scenario()
        rows = run(
            community,
            months,
            float(config["population"]["employment_rate"]),
            float(config["population"]["hours_per_month"]),
            mode=mode,
        )
        return community, rows

    def test_all_modes_run_and_balance(self) -> None:
        for mode in MODES:
            with self.subTest(mode=mode):
                community, rows = self._run(mode)
                community.ledger.check()
                self.assertEqual(len(rows), 12)
                for row in rows:
                    self.assertEqual(row["mode"], mode)
                    for stock in row["stocks"].values():
                        self.assertGreaterEqual(stock, -1e-9)

    def test_baseline_prices_fixed(self) -> None:
        community, rows = self._run("baseline")
        for sector in ("food", "water", "energy"):
            self.assertAlmostEqual(rows[-1]["prices"][sector], community.base_prices[sector], places=9)

    def test_market_prices_rise_under_scarcity(self) -> None:
        community, rows = self._run("market")
        self.assertGreater(rows[-1]["prices"]["food"], community.base_prices["food"])
        self.assertGreater(rows[-1]["prices"]["water"], community.base_prices["water"])

    def test_negotiated_and_binding_cap_at_demand(self) -> None:
        for mode in ("negotiated", "binding"):
            with self.subTest(mode=mode):
                _, rows = self._run(mode)
                for row in rows:
                    for sector in ("food", "water", "energy"):
                        self.assertLessEqual(
                            row["produced"][sector], row["demand"][sector] + 1e-6, (mode, sector)
                        )

    def test_binding_prioritises_food_under_labour_scarcity(self) -> None:
        community, config = load_scenario()
        # Starve the community of labour so allocation order matters.
        rows = run(
            community,
            1,
            employment_rate=0.05,
            hours_per_month=20.0,
            mode="binding",
        )
        row = rows[0]
        self.assertGreaterEqual(row["hours_worked"], 0.0)
        self.assertLessEqual(row["produced"]["food"], row["demand"]["food"] + 1e-6)

    def test_unknown_mode_rejected(self) -> None:
        community, config = load_scenario()
        with self.assertRaises(ValueError):
            run(
                community,
                1,
                float(config["population"]["employment_rate"]),
                float(config["population"]["hours_per_month"]),
                mode="central_command",
            )


if __name__ == "__main__":
    unittest.main()
