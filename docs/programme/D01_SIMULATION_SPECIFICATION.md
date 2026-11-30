# D-01 — Simulation Specification

| Field | Value |
|---|---|
| Status | **Draft — specification only, no model implemented** |
| Owner | Claude Opus 4.6 (design), DeepSeek V4 Pro (review) |
| Date | 2026-11-30 |
| Depends on | B-01…B-06, C-01, SRC-01 |
| Rule | Every equation is dimensional; every parameter is sourced or labelled as an assumption. No numerical output is claimed before calibration. |

## 1. Purpose

Define a reproducible simulation of a ~150-person rural community that can test the coordination hypotheses from C-01 before any real-world pilot. The simulation is a decision aid, not evidence of what would happen in reality.

**Questions the model must answer:**

1. Can the community meet essential needs (food, water, energy, housing, care) under normal conditions and under shocks?
2. Does negotiated coordination fail through free-riding, elite capture or information asymmetry at this scale?
3. Does the adaptive hybrid's administrative burden exceed the community's available labour?
4. Which sectors genuinely need binding allocation, and which function better with markets or negotiation?
5. How are costs and risks distributed across households, and who is made worse off?
6. What are the ecological consequences (land, water, emissions, waste) of each arrangement?

## 2. Scope and boundaries

**In scope:** one community of ~150 residents; local production, trade, infrastructure, households, enterprises, public services, governance decisions; monthly core loop with daily sub-steps for energy/water; shocks.

**Out of scope:** national macroeconomics, monetary policy, international finance, legal adjudication, individual behavioural prediction, AI agents making binding decisions.

## 3. Entities and state

| Entity | State variables | Key processes |
|---|---|---|
| **Person** | age, health status, skills (ISCO/COR), employment status, hours (paid/unpaid/care), income | ageing, illness, learning, work, care |
| **Household** | members, dwelling, income, spending, savings, debt, assets | consumption, housing, care, investment |
| **Enterprise** | sector, ownership, capital, labour, inventories, costs, prices, debt | production, hiring, pricing, investment, trade |
| **Cooperative** | members, capital, surplus, governance rules | production, surplus distribution, membership |
| **Public authority** | budget, mandates, staff, rules, reserves | taxation, procurement, services, transfers |
| **External market** | import/export prices, availability, credit conditions | trade, price shocks, supply disruption |
| **Infrastructure** | energy capacity, water yield, storage, housing stock, roads | maintenance, degradation, outage |
| **Resource stocks** | soil, water, forest, minerals, waste | extraction, regeneration, pollution |
| **Governance** | decision rules, authorization level, participation | agenda-setting, voting/negotiation, implementation |

## 4. Time and accounting

- **Core loop:** monthly (production, consumption, trade, investment, governance).
- **Sub-loops:** daily for energy, water and storage; annual for investment, demographics and land use.
- **Accounting:** double-entry for financial stocks/flows; physical balances for energy, water, food, materials. Stocks and flows never mixed.
- **Uncertainty:** each parameter carries a distribution or a range; single-point outputs are reported with intervals.

## 5. Core equations (generic forms)

**Production**

- `Q_s = min(K_s / a_s, L_s / b_s, M_s / c_s)` for Leontief sectors; or `Q_s = A_s × K_s^α × L_s^β × M_s^γ` where substitution is plausible.
- `a_s, b_s, c_s` are input requirements per unit output; `A_s` is total factor productivity.
- Capacity constraint: `Q_s ≤ capacity_s`.

**Consumption and demand**

- `D_h = f(household size, income, prices, needs)`; essential needs have priority weights.
- Food: `kcal_h = Σ_f consumption_f × kcal_per_kg_f`; compare with requirement.
- Water: `W_h = l_per_capita_day × members × days`.
- Energy: `E_h = E_base + E_heat + E_cool + E_productive`.

**Stocks and flows**

- `S_{t+1} = S_t + inflows_t − outflows_t − depreciation_t`.
- Inventory policy: `order = max(0, target − S_t)` with lead time and spoilage.

**Trade**

- `imports = max(0, demand − local_supply)` subject to foreign exchange and transport capacity.
- `exports = max(0, local_supply − local_demand − reserves)`.
- Price transmission: `p_local = p_world × (1 + transport + tariff) × exchange_rate`.

**Labour**

- `hours_available = Σ persons (paid + unpaid_care + subsistence)`.
- `labour_demand = Σ_s Q_s × b_s`; mismatch is unemployment or unmet demand, not an automatic equilibrium.

**Prices and negotiation**

- Market module: `p_t` adjusts with excess demand, bounded by competition assumptions.
- Negotiated module: targets `T_s` agreed; shortfall triggers renegotiation, not automatic coercion.
- Binding module: quotas `Q_s = T_s`, with enforcement cost and compliance rate.

**Wellbeing**

- Multidimensional index with explicit weights and distribution: income, food security, housing, health, education, work hours, safety, environment, autonomy.
- Report median and bottom-quintile outcomes, not only averages.

## 6. Coordination modules

| Module | Decision rule | Required data | Failure mode to test |
|---|---|---|---|
| Market | prices clear ordinary goods | local prices, competition | monopoly, missing markets |
| Negotiated | targets by agreement | shared dashboards, contracts | free-riding, hold-up |
| Indicative | priorities and envelopes | central priorities | unrealistic targets |
| Binding | quotas and allocations | authoritative data | information distortion, coercion |
| Adaptive selector | chooses mechanism per sector by rule | evidence + legal authority | rule capture, complexity |

The adaptive selector is a **policy rule**, not an AI. It must be explicit, auditable and changeable by authorization.

## 7. Scenario library

| ID | Scenario | Key shocks | Duration |
|---|---|---|---|
| S-00 | Baseline | normal weather, stable prices | 10 years |
| S-01 | Recession | demand ↓, credit tight | 2 years |
| S-02 | Inflation / energy shock | energy price ↑, real income ↓ | 2 years |
| S-03 | Drought | water yield ↓, crop yield ↓ | 1 season |
| S-04 | Supply disruption | imports ↓, lead times ↑ | 6–12 months |
| S-05 | Natural disaster | infrastructure damage, housing loss | event + 2 years |
| S-06 | Epidemic | labour ↓, care demand ↑ | 6 months |
| S-07 | Technological disruption | automation ↑, labour demand shift | 5 years |
| S-08 | Demographic change | ageing, out-migration | 10 years |
| S-09 | Financial crisis | credit freeze, asset prices ↓ | 2 years |

Each scenario records starting conditions, shock magnitude and timing, policy response, and observed outcomes. Historical scenarios are reconstructions, not counterfactual proofs.

## 8. Validation plan

| Test | Method | Pass condition |
|---|---|---|
| Dimensional consistency | unit checks on every equation | no mixed units |
| Accounting identities | stocks/flows reconcile | zero residual |
| Face validity | domain review | experts accept behaviour |
| Historical backtest | Romania 2008–2010, 2020–2022 | qualitative direction matches, with documented deviations |
| Sensitivity | parameter ranges, Monte Carlo | conclusions stable under plausible ranges |
| Out-of-sample | hold out a period/scenario | no calibration leakage |
| Stress tests | S-01…S-09 | no silent collapse; failure is visible |
| Reproducibility | fixed seeds, configs, versions | identical outputs on rerun |

Failed predictions are published, not hidden.

## 9. Metrics

- **Wellbeing:** composite and distributional (median, bottom quintile).
- **Resilience:** time to recover essential services; depth of shortfall.
- **Ecological:** land, water, emissions, waste per capita.
- **Administrative burden:** staff-hours per decision and per report.
- **Power:** concentration indices, number of veto players, capture tests.
- **Cost:** capex, opex, household affordability.

## 10. Architecture

- **Language:** Python, deterministic core; no LLM in the numerical loop.
- **Structure:** `entities/`, `modules/`, `scenarios/`, `validation/`, `outputs/`.
- **Configuration:** YAML per scenario; seeds, versions, parameter ranges.
- **Logging:** event log for every decision and shock; replayable.
- **Tests:** unit, accounting, scenario regression.
- **Compute:** laptop-scale for 150 agents; no cluster requirement.

AI may help design scenarios, interpret results and draft code, but every numerical result must come from the deterministic model.

## 11. Milestones

| Milestone | Deliverable | Gate |
|---|---|---|
| D-01 | This specification | Accepted criteria and equations |
| D-02 | Baseline model with synthetic parameters | Accounting identities pass |
| D-03 | Alternative coordination scenarios | Same baseline, only mechanism changed |
| D-04 | Validation and stress tests | Reproducible; limitations published |
| D-05 | Decision report | Policy implications and unknowns |

## 12. Risks

- **False precision:** intervals and labels must accompany every output.
- **Parameter uncertainty:** synthetic values must be flagged; sensitivity required.
- **Complexity creep:** start with essential sectors; add only when justified.
- **Model capture:** assumptions and code public; independent review.
- **Data gaps:** B-06 requests may not return; the model must show which conclusions are data-dependent.

## 13. Acceptance for D-01

- Every entity and equation is defined and dimensional.
- Every parameter has a source or an assumption ID.
- Scenarios are versioned with explicit shocks.
- Validation and reproducibility are specified before coding.
- No numerical result is claimed.

**D-01 status: Draft.** Ready for D-02 implementation once the owner accepts the scope.
