# D-04 — Seasonality, Storage and Shock Report

| Field | Value |
|---|---|
| Status | **Draft — stress implementation, not validation** |
| Owner | Claude Sonnet 4.6 (implementation), DeepSeek V4 Pro (review) |
| Date | 2026-11-30 |
| Code | `simulation/polisos_sim/`; scenario `scenarios/drought_year.json` |
| Tests | **20/20 passing** |

## 1. What was added

- **Seasonality:** monthly production multipliers for food, water and energy; monthly demand multipliers for heating/cooling.
- **Storage:** capacity limits per sector, food spoilage (3%/month in the scenario), surplus exported at a discount.
- **Price elasticity:** demand responds to price relative to base (food −0.15, water −0.10, energy −0.10).
- **Compliance cost:** planned modes lose labour hours to administration (negotiated 2%, indicative 5%, binding 8%, adaptive 4%).
- **Shock schedule:** timed production, demand and import-price shocks by sector.
- **Bug fix:** imported deficits were accumulating as stock instead of being consumed in the same month. Corrected; the stock-balance test now asserts `stock_end = stock_start + produced − consumed`.

## 2. Normal baseline (12 months, capacity-bound)

| Metric | Result |
|---|---|
| Average coverage | food 0.922 · water 0.895 · energy 0.915 |
| Minimum coverage | 0.909 · 0.889 · 0.909 |
| Imports (units) | 10,650 |
| Final pool | −10,750 RON |
| Final household cash | positive |
| Final prices | 12.00 / 8.00 / 1.20 |

Reading: without seasonality, the community runs a modest structural deficit; imports cover it and the pool drifts negative.

## 3. Drought-year scenario (24 months)

| Mode | Avg food | Avg water | Avg energy | Imports (units) | Months <0.9 | Final pool | Final household cash | Final food price |
|---|---|---|---|---|---|---|---|---|
| baseline | 0.560 | 0.798 | 0.790 | 78,802 | 24 | −961,492 | 596,132 | 12.00 |
| market | 0.603 | 0.817 | 0.806 | 69,498 | 23 | −449,237 | 167,414 | 24.00 (cap) |
| negotiated | 0.560 | 0.798 | 0.765 | 83,350 | 24 | −955,440 | positive | 12.00 |
| indicative | 0.560 | 0.798 | 0.787 | 79,294 | 24 | −944,417 | positive | 12.00 |
| binding | 0.560 | 0.798 | 0.765 | 83,350 | 24 | −955,440 | positive | 12.00 |
| adaptive | 0.601 | 0.817 | 0.790 | 72,180 | 23 | −433,766 | 146,220 | 24.00 (cap) |

Minimum coverage in the drought year falls to **0.18 food, 0.43 water, 0.42 energy** in the worst month — a genuine shortfall, not a modelling artefact.

## 4. Findings

1. **Seasonality overwhelms storage at these capacities.** Food production ranges from 0.2 to 1.3 of monthly capacity; a 4,000 kg store cannot bridge the winter. Every month in the drought run falls below 0.9 coverage on at least one essential.
2. **The baseline is financed by an implicit external creditor.** Households end with +596k RON while the pool ends at −961k. Wages accrue to households; import costs sit in the pool. That is not a viable steady state; it is a transfer from an unmodelled lender.
3. **Market pricing reduces imports and the pool deficit — by suppressing demand and shifting cost to households.** Imports fall to 69,498 and the pool to −449k, but household cash falls to 167k and food prices hit the 2× cap. Coverage “improves” partly because demand is lower, not because supply is higher.
4. **Compliance is not free.** Binding and negotiated modes lose 2–8% of labour to administration; energy output falls to 0.765 average and imports rise to 83,350. The D-03 comparison that ignored compliance flattered binding.
5. **Adaptive looks best on aggregate but concentrates the pain.** It matches market on prices and coverage while leaving households with the least cash (146k). Aggregate metrics hide this.

## 5. Limitations

- Synthetic seasonality, storage and shock values; no calibration.
- Price caps bind (food at 24.00), so elasticity results are truncated.
- No credit, savings behaviour, or external financing rule; the negative pool is an accounting exposure, not a modelled loan.
- No storage investment, no degradation, no strategic behaviour.
- Single sector per enterprise; no supply chains.
- Twenty months is not a validation; it is a stress illustration.

## 6. Next

- **D-05:** decision report — what the model can and cannot support, and which conclusions survive the limitations.
- Replace synthetic seasonality and shocks with sourced data (B-06).
- Add an explicit financing rule before any sustainability claim.

**D-04 status: Draft.** The model now exposes seasonal and financial fragility; it does not prove the community would fail or succeed.
