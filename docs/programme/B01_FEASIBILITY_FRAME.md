# B-01 — 150-Person Feasibility Frame and Parameter Map

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek V4 Pro |
| Date | 2026-11-30 |
| Depends on | D-020 (rural setting), SRC-01 (source ledger), A-005/A-006 (scale and setting assumptions) |
| Rule | This document defines **what must be measured**, not the values. No numeric estimate appears here unless it is a structural count from the directive (150 residents) or an explicit design assumption. |

## 1. Purpose

Task B asks what a community of ~150 people could realistically produce, provide, import, maintain and finance. B-01 builds the measurement frame: two rural candidate settings, the parameter families that decide feasibility, the unit and method for each, the source status, and the gaps that must be closed before any number is credible.

B-02 (population), B-03 (land/food/water) and B-04 (energy/housing) fill the frame. B-05 covers labour, services and economics.

## 2. Candidate settings (D-020)

| Candidate | Qualitative profile (hypotheses to test, not facts) | Main risks to test | Why it is a candidate |
|---|---|---|---|
| **Alba** | Hilly/mountain-adjacent rural; mixed farming, livestock, orchards, forestry; dispersed villages; tourism potential; colder winters | Slope and soil erosion; heating demand; service remoteness; seasonal access | Land cost lower than peri-urban; diversified production; a real Romanian rural profile |
| **Ialomița** | Bărăgan plain; arable grain and vegetable production; flat terrain; irrigation-dependent; hotter, drier summers | Water scarcity and drought; soil degradation; depopulation; single-crop dependence | Cheap land; strong arable potential; transport access; tests food/water trade-offs sharply |

The two are deliberately different: one tests slope/heat/services, the other tests water/drought/monoculture. B-02 selects the working setting and keeps the other as a comparator.

Peri-urban Ilfov is excluded as the initial setting by D-020 because of land cost, but remains a documented comparator for later stages.

## 3. Structural frame

| Item | Value | Label | Note |
|---|---|---|---|
| Residents | 150 | Directive target | Not a measurement |
| Households | 50–60 | Design assumption | Derived from an assumed 2.5–3.0 persons/household; must be validated in B-02 |
| Settlement form | One village or two hamlets | Design assumption | Affects infrastructure cost; decide in B-02 |
| External trade | Allowed and expected | Design assumption | Full autarky is not a goal (A-017) |

## 4. Parameter map

Each parameter must end B-02/B-03/B-04 with a value, a source ID or an assumption ID, a unit, and a stated uncertainty.

### 4.1 Population and households (B-02)

| Parameter | Unit | Method | Source status | Owner | Gap |
|---|---|---|---|---|---|
| Total population, age bands, sex | persons, % | Census/register extraction | S-001 candidate; 403 automated | V4 Pro | Commune-level access |
| Household size and structure | persons/household | Register + survey | S-001; local survey | V4 Pro | No public microdata |
| Dependency ratio | ratio | Derived | Census | V4 Pro | Age-band granularity |
| Skills and education | % by level | Census + local survey | S-001, S-002 | Sonnet | Occupational detail |
| In/out migration | persons/year | Register | S-001 | V4 Pro | Small-area suppression |

### 4.2 Land, food and water (B-03)

| Parameter | Unit | Method | Source status | Owner | Gap |
|---|---|---|---|---|---|
| Total and usable land | ha | Cadastre/orthophoto | Local cadastre; INS | V4 Pro | Parcel data |
| Soil class and erosion risk | class, t/ha/yr | Soil survey | ANAR/ICPA; local | V4 Pro | Site-specific survey |
| Crop yields | t/ha | Local yields, not national averages | INS/FAOSTAT | V4 Pro | Farm-level data |
| Food demand | kcal/cap/day; kg/cap/yr | Dietary reference × population | WHO/FAO | V4 Pro | Romanian consumption pattern |
| Livestock capacity | head; feed demand | Feed-balance equation | FAOSTAT/INS | V4 Pro | Local feed data |
| Water source yield | m³/day, m³/yr | Well/spring/network measurement | ANAR/local operator | V4 Pro | Source tests |
| Water demand | l/cap/day | Household + agriculture + livestock | WHO minimums; local | V4 Pro | Irrigation demand |
| Storage and processing | m³, t, kWh | Capacity inventory | Local | Sonnet | Asset inventory |

### 4.3 Energy and housing (B-04)

| Parameter | Unit | Method | Source status | Owner | Gap |
|---|---|---|---|---|---|
| Electricity demand | kWh/yr; kW peak | Bottom-up appliance + productive use | ANRE; local | V4 Pro | Community load profile |
| Heating demand | kWh/yr | Degree-day method | ANRE/Eurostat | V4 Pro | Building stock |
| Local generation potential | kWh/yr | Solar/wind/biomass resource | ANRE; maps | V4 Pro | Site measurement |
| Storage and backup | kWh, hours | Autonomy requirement | Design choice | V4 Pro | Reliability target |
| Grid connection | kVA; outage hours | Operator data | Distributor | Sonnet | Contract terms |
| Housing units and condition | units; m²; condition class | Register + inspection | INS/Eurostat | Sonnet | Condition survey |
| Housing cost | EUR/m²; EUR/unit | Local market + build cost | Local agents | Sonnet | Small-sample bias |

### 4.4 Labour, services and economy (B-05)

| Parameter | Unit | Method | Source status | Owner | Gap |
|---|---|---|---|---|---|
| Available labour | hours/week; FTE | Population × participation × hours | Survey | Flash | Participation assumptions |
| Skills supply | persons by trade | Survey + census | S-001 | Flash | Recognition of informal skills |
| Seasonal labour | peak FTE | Production calendar | Modelling | Flash | Crop/livestock calendars |
| Essential services | access minutes; staff FTE | Service mapping | Local authority | Sonnet | Travel times |
| Health and care demand | visits/yr; FTE | Utilisation rates | WHO/INS | Sonnet | Local utilisation |
| Enterprise mix | count by sector/ownership | Register + survey | Local | Flash | Informal activity |
| Household income and spending | RON/household/month | Survey; national benchmarks | INS/EU-SILC | V4 Pro | Small-sample privacy |
| Taxes and transfers | RON/yr | Legal + local rates | EUR-Lex/ANAF | Sonnet | Legal review |
| Imports/exports | RON/yr; physical units | Trade balance model | BNR/INS | V4 Pro | Local flows unrecorded |
| Capital and operating cost | EUR capex; EUR/yr opex | Engineering estimates | Design + quotes | Opus | No site design yet |

## 5. Self-sufficiency classification

Every activity ends B-03/B-04 in one of three classes:

| Class | Definition | Evidence required |
|---|---|---|
| **Local** | The need is met locally without chronic external inputs, with a stated buffer. | Production/demand balance + seasonal storage |
| **Resilient-dependent** | Core need is met locally, but critical inputs are imported with a buffer and a substitution plan. | Import list, lead times, buffer size, alternatives |
| **Uneconomic-local** | Local production is technically possible but materially worse on cost, labour or ecology than trade. | Cost/labour comparison and an explicit reason |

No activity is labelled "self-sufficient" without a seasonal balance, not just an annual average.

## 6. What B-01 does not decide

- The final county (B-02 decides after data access is tested).
- Crop mix, building design, energy system sizing, or governance model.
- Any threshold for success (Task G / evaluation framework).
- Legal feasibility of land use, construction or service delivery (legal review, U-03).

## 7. Acceptance for B-01

- Both candidate settings are described with testable hypotheses, not stereotypes.
- Every Task B parameter has a unit, method, source status, owner and gap.
- No numeric estimate appears without a source or assumption label.
- The three self-sufficiency classes are defined and usable in B-03/B-04.
- B-02 can start without reopening the frame.
