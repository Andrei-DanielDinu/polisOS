# D-05 — Simulation Decision Report

| Field | Value |
|---|---|
| Status | **Accepted — owner decision 2026-11-30** |
| Owner | Claude Opus 4.6 (review), DeepSeek V4 Pro (synthesis) |
| Date | 2026-11-30 |
| Evidence | D-01 spec, D-02 baseline, D-03 modes, D-04 seasonality/shocks, 20 passing tests |
| Decision | **D-021: no pilot or investment decision on model output alone** |

## 1. The question

Can the simulation tell us whether a ~150-person rural community in Romania is feasible?

**Short answer: no — not yet.** It can tell us which mechanisms behave how under stated assumptions, and it can expose structural fragilities. It cannot produce a feasibility verdict, because the parameters are synthetic and the financing rule is missing.

## 2. Claim ledger

Confidence grades:
- **A — structurally supported:** follows from the model's accounting, not from the parameter values.
- **B — conditional:** true under stated assumptions; changes with calibration.
- **C — unsupported:** cannot be claimed from this model.

| # | Claim | Grade | Basis |
|---|---|---|---|
| C1 | Coordination mechanisms do not create physical output; they allocate it. | **A** | D-03: six modes, identical physical output when capacity binds. |
| C2 | Under scarcity, mechanism choice is a distributional choice (proportional vs priority vs price). | **A** | D-03 labour-scarce run: food 73% vs 59%, water/energy 0% local production. |
| C3 | Planned modes carry administrative compliance costs that reduce productive labour. | **B** | D-04: 2–8% assumed hours; energy output falls to 0.765 average. |
| C4 | Seasonal production requires storage sized to the winter gap, not to average demand. | **B** | D-04: 4,000 kg store fails against 0.2–1.3× seasonal swing. |
| C5 | The baseline community runs a persistent external deficit. | **C** | D-02/D-04 pool negative — but this is an artefact of having no financing rule, not a finding. |
| C6 | Market pricing improves resilience. | **C** | D-04: imports fall only because demand is suppressed; household cash collapses; price caps bind. |
| C7 | A 150-person community in Alba is feasible. | **C** | No calibrated land, water, labour, capital or price data. |
| C8 | Specific self-sufficiency percentages (e.g. 0.909 food) are meaningful. | **C** | Synthetic parameters; do not quote outside the model. |
| C9 | Adaptive governance is superior to fixed modes. | **C** | D-04: best aggregate, worst household cash. Aggregate metrics hide incidence. |

## 3. Decision

**D-021 — Model outputs are structural, not predictive. No pilot, land purchase, investment or public feasibility claim is authorised on D-02–D-04 results. Proceed to data acquisition and calibration (B-06) and to the architecture/decision packages that do not depend on calibration.**

Rationale:
1. Every numeric result depends on assumptions that have not been measured.
2. The most important real constraint — external financing — is absent, so pool balances are accounting exposures, not solvency.
3. Compliance, elasticity and seasonality are coarse placeholders, not estimates.
4. The model is nonetheless useful: it has already reversed one conclusion (binding looked free until compliance was added) and exposed one bug (imports accumulating as stock).

## 4. What would change the answer

| Gap | Package | Effect on confidence |
|---|---|---|
| Land, water, food yields for the candidate setting | B-03, B-06 | Turns C4 and C8 from conditional to measured |
| Household counts, incomes, skills, employment | B-02, B-05, B-06 | Calibrates demand, labour and wages |
| Energy and housing stock | B-04 | Calibrates seasonal demand and investment need |
| External financing / credit rule | D-05 follow-up | Makes pool solvency meaningful |
| Compliance cost measurement | B-05 / pilot | Validates C3 |
| Price elasticity estimates | B-06 | Validates or removes C6 |

## 5. Recommendations

1. **Do not pilot yet.** The next gate is a calibrated model with sourced parameters, not a field experiment.
2. **Add a financing rule before any sustainability claim.** Without it, the pool is an unbounded lender.
3. **Size storage against the worst seasonal gap**, not average demand; test 2× and 3× current capacity.
4. **Measure compliance costs** before comparing planned and market modes; the current comparison is biased toward planning.
5. **Report incidence, not just aggregates.** Household cash and pool balance must appear beside coverage in every future report.
6. **Keep the claim ledger current.** Any new numeric claim needs a grade; C-grade claims may not appear in public materials.

## 6. Residual risks

- Synthetic results could be mistaken for evidence by readers who skip the status line.
- The model's accounting is simple enough to be right and too simple to be sufficient.
- Data acquisition (B-06) may fail or be slow; the programme must not substitute assumptions silently.
- Mechanism comparisons remain politically loaded even when mathematically clean.

## 7. Sign-off

| Role | Name | Status |
|---|---|---|
| Simulation owner | Claude Sonnet 4.6 | Implemented D-02–D-04 |
| Reviewer | DeepSeek V4 Pro | Synthesis reviewed |
| Decision owner | Andrei-Daniel Dinu | **Accepted 2026-11-30** |

**D-05 status: Accepted 2026-11-30.** The recommendation is to continue research and calibration, not to pilot.
