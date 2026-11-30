# D-02 — Baseline Model Report

| Field | Value |
|---|---|
| Status | **Draft — synthetic baseline, not calibrated** |
| Owner | Claude Sonnet 4.6 (implementation), DeepSeek V4 Pro (review) |
| Date | 2026-11-30 |
| Code | `simulation/` (`polisos_sim` package, scenario `scenarios/baseline.json`) |
| Tests | 8/8 passing (`python -m unittest discover -s tests -v`) |

## 1. What was built

A deterministic, dependency-free Python model of the 150-person community:

- Persons built from explicit age shares (A-029 baseline: 14.6% under 15, 63.8% working age, 21.6% over 65).
- 55 households, aggregate cash, community pool.
- Three sectors: food (kg), water (m³), energy (kWh).
- Monthly production from capacity and labour, demand, stocks, imports for deficits.
- Double-entry ledger across households, pool and external sector; asserted to sum to zero every step.
- CLI output and JSON export; scenario parameters in JSON.

**Verification run:** `python -m polisos_sim --months 12` and the test suite both completed. Ledger total: `0.000000`.

## 2. Synthetic parameters (all assumptions)

| Parameter | Value | Label |
|---|---|---|
| Population / households | 150 / 55 | Directive target + design assumption |
| Food demand | 2,200 kcal/person/day; 3,000 kcal/kg | Assumption |
| Water demand | 150 L/person/day | Assumption |
| Energy demand | 120 kWh/household/month | Assumption |
| Food capacity | 3,000 kg/month | Assumption |
| Water capacity | 600 m³/month | Assumption |
| Energy capacity | 6,000 kWh/month | Assumption |
| Employment rate / hours | 62% / 160 h/month | B-05 context, applied as assumption |
| Prices | 12 RON/kg food; 8 RON/m³ water; 1.2 RON/kWh; 13.5 RON/h wage | Assumption |
| External prices | 14 / 10 / 1.5 | Assumption |

No value is a measurement. Replacing them is the purpose of B-06.

## 3. Baseline results (12 months)

| Metric | Result |
|---|---|
| Food coverage (consumed ÷ demand) | 0.939 – 1.000 |
| Water coverage | 0.926 – 0.963 |
| Energy coverage | 0.924 – 0.985 |
| Food self-sufficiency | 0.909 |
| Water self-sufficiency | 0.889 |
| Energy self-sufficiency | 0.909 |
| Available labour | 9,523 h/month |
| Labour used | 3,900 h/month (**41%**) |
| Community pool | 99,550 → 43,820 RON (**−55,730**) |
| Household cash | 120,050 → 143,880 RON (**+23,830**) |

## 4. Findings

1. **Imports fill 9–11% of demand.** Coverage never reaches 1.0 because local capacity is below demand by design. This is the gap the model is meant to expose, not a bug.
2. **The community pool runs a structural deficit.** Import costs are paid by the pool while wages accrue to households; the pool loses ~55.7k RON over 12 months and households gain ~23.8k. That is a **distributional finding**: import costs are socialised, wage income privatised. A real community would need a levy, a price adjustment or a different wage rule.
3. **Labour is slack, not binding.** Only 41% of available hours are used at the modelled capacities. Doubling production capacity would not require full employment; it would require capital and demand, not more people.
4. **Self-sufficiency is flat while coverage fluctuates.** Stocks buffer month-to-month variation; the annual ratio hides seasonal stress. Seasonality is not yet modelled.
5. **Fixed prices hide scarcity.** The model cannot show price spikes or rationing yet; those are D-03 mechanisms.

## 5. Limitations

- Synthetic parameters, uncalibrated; no claim about the real Alba community.
- No seasonality, weather, storage sizing, spoilage or degradation.
- No investment, depreciation, ageing, migration or health shocks.
- No taxes, transfers, credit or ownership; the pool is a simplification.
- No coordination modules (market/negotiated/binding) — fixed prices only.
- Household cash changes are distributed equally; real incidence differs.

## 6. Next

- **D-03:** add coordination modules and price/scarcity responses; hold the baseline fixed while changing only the mechanism.
- Replace synthetic parameters with B-06 responses, recording source IDs per field.
- Add seasonality and storage before any resilience claim.

**D-02 status: Draft.** The model runs, accounts balance, tests pass; it is not evidence about the real world.
