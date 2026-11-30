# D-03 — Coordination Modes Report

| Field | Value |
|---|---|
| Status | **Draft — synthetic scenarios, not calibrated** |
| Owner | Claude Sonnet 4.6 (implementation), Claude Opus 4.6 (review) |
| Date | 2026-11-30 |
| Code | `simulation/polisos_sim/engine.py`; modes selected with `--mode` |
| Tests | **14/14 passing**, including scarcity and price-response cases |

## 1. Modes implemented

| Mode | Production target | Labour allocation | Prices | Output cap |
|---|---|---|---|---|
| `baseline` | capacity | proportional | fixed | capacity |
| `market` | capacity | proportional | rises with scarcity | capacity |
| `negotiated` | demand | proportional | fixed | demand |
| `indicative` | demand | priority: food → water → energy | fixed | capacity |
| `binding` | demand (quota) | priority | fixed | demand |
| `adaptive` | demand | priority for sectors below 0.95 coverage, then proportional | market pricing | demand for bound sectors |

All modes run the same accounting loop and the same ledger assertions. Only the allocation, target and price rules change.

## 2. Normal scenario (synthetic baseline)

With abundant labour, **all six modes produce identical physical outcomes**:

| Metric | All modes |
|---|---|
| Food coverage (avg) | 0.960 |
| Water coverage (avg) | 0.944 |
| Energy coverage (avg) | 0.955 |
| Food / water / energy self-sufficiency | 0.909 / 0.889 / 0.909 |
| Hours used | 3,900 / 9,523 available |

The only differences are financial:

| Mode | Final food price | Final water price | Final pool |
|---|---|---|---|
| baseline / negotiated / indicative / binding | 12.00 | 8.00 | 43,820 |
| **market / adaptive** | **12.59** | **8.55** | **57,126** |

**Finding 1:** when capacity, not labour, is the binding constraint, coordination cannot create physical output. It only changes who pays. Market pricing shifted ~13k RON to the community pool via higher household payments; it did not improve coverage.

## 3. Labour-scarce scenario (employment 10%, 80 h/month)

| Mode | Food coverage | Water coverage | Energy coverage | Food produced | Water produced | Energy produced | Pool |
|---|---|---|---|---|---|---|---|
| baseline | 0.590 | 0.588 | 0.590 | 591 kg | 118 m³ | 1,182 kWh | 40,066 |
| market | 0.590 | 0.588 | 0.590 | 591 | 118 | 1,182 | 150,346 |
| negotiated | 0.590 | 0.588 | 0.590 | 591 | 118 | 1,182 | 40,066 |
| **indicative** | **0.733** | 0.500 | 0.500 | **1,536** | 0 | 0 | 155,620 |
| **binding** | **0.733** | 0.500 | 0.500 | **1,536** | 0 | 0 | 155,620 |
| **adaptive** | **0.733** | 0.500 | 0.500 | **1,536** | 0 | 0 | 246,868 |

**Finding 2:** scarcity forces a distributional choice, not a technical one.

- Proportional modes spread the shortfall: every sector gets ~59% of demand.
- Priority modes protect food (73%) and abandon local water and energy production entirely; those needs are met only through imports and stocks (coverage 50% because imports are capped by what is available in the model).
- Neither is "better" without a value judgment about which need is protected. That judgment belongs to democratic authorization, not to the model.

**Finding 3:** market pricing did not improve quantities (no demand elasticity, no supply response) but moved ~110k RON into the pool by raising prices. In a real market, that would also suppress demand and hurt poorer households — the model does not yet represent either.

## 4. What the modes actually demonstrate

1. **Coordination is not production.** No allocation rule creates food, water or energy that capacity and labour do not produce.
2. **Mechanism choice is a distributional choice** under scarcity: proportional sharing vs priority protection vs price rationing.
3. **Binding quotas are mechanically reliable in the model but politically expensive in reality.** The simulation enforces them without compliance costs, resistance or information distortion — all of which exist in the real world.
4. **Adaptive behaves like binding under scarcity and like market in normal conditions.** That is by design, but it inherits both the benefits and the failure modes.

## 5. Limitations

- No demand elasticity: prices change revenue, not consumption.
- No strategic behaviour, rent-seeking, corruption or compliance costs.
- No investment, storage sizing, seasonality or degradation.
- Binding quotas are assumed enforced; real enforcement is a political and legal problem.
- Single sector per enterprise; no supply chains or intermediate goods.
- Results depend entirely on synthetic parameters.

## 6. Next

- **D-04:** add seasonality, storage and demand elasticity; run the ten scenario shocks.
- Add compliance cost and information distortion to binding allocation, or the comparison flatters it.
- Replace synthetic parameters with B-06 data as it arrives.

**D-03 status: Draft.** The modes are implemented and tested; the findings are about model structure, not about the real Alba community.
