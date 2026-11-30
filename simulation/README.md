# PolisOS Baseline Simulation (D-02)

Deterministic, dependency-free Python model of a ~150-person rural community. **Every value in `scenarios/baseline.json` is a synthetic assumption, not a measurement.** It exists to make the accounting and resource balances executable before real data arrives.

## What is modelled

- 150 people constructed from explicit age shares (A-029 baseline).
- 55 households, aggregate cash and a community pool.
- Three sectors: food (kg), water (m³), energy (kWh).
- Monthly production from capacity and labour, household demand, imports for deficits, stocks.
- Double-entry ledger across households, community pool and the external sector; must sum to zero.
- Outputs: coverage, self-sufficiency, imports, pool balance, household cash, stocks.

## What is not modelled yet

- Prices that respond to scarcity (prices are fixed in the scenario).
- Multiple enterprises per sector, cooperatives, ownership, taxes.
- Investment, depreciation, maintenance, ageing, migration.
- Energy/water seasonality and storage sizing.
- Governance and coordination mechanisms are simplified: market, negotiated, indicative, binding and adaptive modes exist, but without strategic behaviour, compliance costs or demand elasticity.

## Run

```bash
cd simulation
python -m polisos_sim
python -m polisos_sim --months 24 --json
```

## Test

```bash
cd simulation
python -m unittest discover -s tests -v
```

## Interpreting output

`coverage` is consumed ÷ demand; `self_sufficiency` is local production ÷ demand. Values below 1.0 mean imports are filling the gap, not that the need disappeared. A negative pool balance means the community is running a deficit — the model reports it rather than hiding it.

## Next

- D-03: coordination modules (market, negotiated, indicative, binding, adaptive).
- Replace synthetic parameters with B-06 responses; record source IDs in the scenario file.
