# B-02 — Working Setting and Population Profile

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek V4 Pro |
| Date | 2026-11-30 |
| Depends on | B-01 frame, D-020, SRC-01 |
| Sources | Eurostat S-002: `demo_r_pjanaggr3`, `demo_r_d3dens`, `demo_r_pjanind3` (retrieved 2026-11-30, reference year 2024) |
| Rule | County data is context, not a claim about the future community. Every number below is cited; gaps are named. |

## 1. Setting decision

**Working setting: Alba (provisional). Ialomița remains the comparator and stress case.**

Commune-level candidates are shortlisted in [B-02c](B02C_COMMUNE_SHORTLIST.md); no commune is selected yet. Those figures are commune/village census data, not a community measurement.

| Criterion | Alba | Ialomița | Assessment |
|---|---|---|---|
| Land cost | Lower than peri-urban; not yet quantified | Lowest of the three candidates | Ialomița wins on price; must be tested in B-03 |
| Water resilience | Hilly terrain, springs and small rivers; local storage feasible | Irrigation-dependent; drought and heat risk | Alba wins on resilience hypothesis |
| Production diversity | Livestock, orchards, forestry, arable, tourism | Arable grain/vegetables, monoculture risk | Alba wins on diversity |
| Services and access | Dispersed villages, mountain-adjacent remoteness | Flat, road access, closer to Bucharest | Ialomița wins on access |
| Data availability | Eurostat NUTS-3 complete | Eurostat NUTS-3 complete | Tie |
| Risk profile | Heating demand, slope, erosion | Water scarcity, soil degradation, depopulation | Different risks; Alba chosen for resilience |

The choice is **provisional** and must be re-tested in B-03 (land, water, food). If Alba's land or water balance fails, Ialomița becomes the working setting without reopening D-020.

## 2. Population profile (county context)

| Indicator | Alba (RO121) | Ialomița (RO315) | Source |
|---|---|---|---|
| Population, 1 Jan 2024 | 325,697 | 249,364 | Eurostat `demo_r_pjanaggr3` |
| Share under 15 | 14.60% (47,563) | 17.46% (43,536) | same |
| Share 15–64 | 63.81% (207,813) | 62.08% (154,806) | same |
| Share 65+ | 21.59% (70,321) | 20.46% (51,022) | same |
| Young-age dependency (<15 / 15–64) | 22.9% | 28.1% | derived |
| Old-age dependency (65+ / 15–64) | 33.8% | 33.0% | derived |
| Total dependency | 56.7% | 61.1% | derived |
| Median age | 45.6 years | 44.6 years | Eurostat `demo_r_pjanind3`, `MEDAGEPOP` |
| Population density | 52.3 / km² | 57.3 / km² | Eurostat `demo_r_d3dens` |

Retrieval pattern (reproducible):
`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<dataset>?format=JSON&lang=EN&geo=RO121&geo=RO315&time=2024`

Dataset labels and update stamps:
- `demo_r_pjanaggr3` — Population on 1 January by broad age group, sex and NUTS 3 region; updated 2026-11-19.
- `demo_r_d3dens` — Population density by NUTS 3 region; updated 2026-11-19.
- `demo_r_pjanind3` — Population structure indicators by NUTS 3 region; updated 2026-11-19.

## 3. County trend, 2014–2024

| Year | Alba (RO121) | Ialomița (RO315) |
|---|---|---|
| 2014 | 337,658 | 269,251 |
| 2016 | 333,488 | 264,733 |
| 2018 | 328,264 | 259,143 |
| 2020 | 323,879 | 254,405 |
| 2022 | 325,715 | 250,451 |
| 2024 | 325,697 | 249,364 |
| **Change 2014→2024** | **−3.5%** | **−7.4%** |

Source: Eurostat `demo_r_pjangrp3`, retrieved 2026-11-30.

Reading: Ialomița is shrinking roughly twice as fast as Alba. Alba is broadly stable, with an unexplained uptick between 2021 and 2022 (+4,798) that may reflect a register or methodology change; the cause must be checked against Eurostat metadata before the trend is treated as migration. A shrinking county weakens the service and labour base a 150-person community would depend on, which reinforces the provisional choice of Alba — but does not settle it until land and water are tested in B-03.

## 4. What this means for a 150-person community

The county profile is **reference context**, not a recruitment plan. Two separate things must not be conflated:

1. **County reality:** ageing, low density, high dependency. Alba and Ialomița both have total dependency near 57–61%, with old-age dependency around 33%.
2. **Community design:** who the 150 residents actually are. A community that simply mirrors the county age mix would carry ~33 older residents and ~22 children, leaving ~95 working-age people before accounting for care and service work.

**Baseline assumption for modelling (labelled, reversible):** the community mirrors the working county's age structure unless a deliberate recruitment or migration policy is adopted. This is A-029 (new). It is a modelling baseline, not a prediction.

**Household assumption:** 50–60 households, derived from 150 residents and 2.5–3.0 persons/household (B-01). County household counts were not retrieved: Eurostat NUTS-3 household data was not available through the tested route, and INS blocks automated access (S-001, 403). This is a **gap**, not a number.

## 5. Data gaps

| Gap | Impact | Next step |
|---|---|---|
| Commune-level population and households | Cannot site the community or size housing precisely | INS TEMPO via browser, or local register; B-02b |
| Household size distribution | 50–60 range is coarse | Census 2021 tables or local survey |
| Skills and education by locality | Labour model cannot be calibrated | Census + local survey (B-05) |
| Employment and commuting | County employment data only; local flows missing | INS/LFS; local employers |
| Migration and ageing trend | Static 2024 snapshot; community viability over time unknown | Time series 2014–2024 from Eurostat/INS |
| Land and water data | Setting choice remains provisional | B-03 |

## 6. Acceptance status

| Criterion | Status |
|---|---|
| Working setting chosen with rationale | Done (provisional) |
| Population and age structure sourced | Done (Eurostat, 2024) |
| Dependency ratios computed | Done |
| Household count sourced | **Gap** |
| Trend data included | Done (2014–2024; 2021–22 Alba discontinuity unresolved) |
| Skills/education profile | **Gap** |
| Setting choice confirmed against land/water | Pending B-03 |

**B-02 status: Draft, incomplete.** Household and skills data are still missing, and the Alba 2021–22 uptick needs a metadata check. It cannot be marked Validated until those are closed.
