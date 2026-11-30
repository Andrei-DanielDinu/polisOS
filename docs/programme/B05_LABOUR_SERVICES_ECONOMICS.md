# B-05 — Labour, Services and Economics Schema

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek Flash (schema), Claude Sonnet 4.6 (review) |
| Date | 2026-11-30 |
| Depends on | B-01, B-02, B-03, B-04, SRC-01 |
| Sources | Eurostat S-002: `tgs00026`, `lfst_r_lfe2emprt`, `lfst_r_lfu3rt`, `edat_lfse_04` (retrieved 2026-11-30) |
| Rule | Regional aggregates are context. Community labour and enterprise data do not exist yet; the schema and survey stub are the deliverable, not numbers. |

## 1. Regional labour context (NUTS-2, latest)

| Indicator | Centru (RO12, includes Alba) | Sud-Muntenia (RO31, includes Ialomița) | Year | Source |
|---|---|---|---|---|
| Employment rate, 15–64 | 62.6% | 63.5% | 2024 | `lfst_r_lfe2emprt` |
| Unemployment rate, 15–74 | 4.3% | 7.3% | 2024 | `lfst_r_lfu3rt` |
| Education, 25–64: less than upper secondary | 20.5% | 21.7% | 2024 | `edat_lfse_04` |
| Education: upper secondary / post-secondary | 61.3% | 64.9% | 2024 | same |
| Education: tertiary | 18.2% | 13.4% | 2024 | same |
| Net household disposable income, total | 34,041 million PPS | 34,148 million PPS | 2023 | `tgs00026` |

Limitations: NUTS-2 regions contain several counties, so these figures are **not Alba or Ialomița alone**. Income is a regional total in PPS, not per household; 2024 income was not published at retrieval time. The labour force survey excludes subsistence and informal work, which matter in rural settings.

Reading: Centru has a larger tertiary-educated share and lower unemployment; Sud-Muntenia has a slightly higher employment rate but weaker education profile and higher unemployment. The two regions have similar total disposable income despite different population sizes — do not read that as equal household income.

## 2. Labour taxonomy

Use **ISCO-08 major groups** as the top level, with **COR** (Romanian occupational classification) codes for national reporting:

| ISCO | Group | Rural relevance |
|---|---|---|
| 1 | Managers | Farm/enterprise management, cooperative leads |
| 2 | Professionals | Health, education, engineering, finance |
| 3 | Technicians | Veterinary, agronomy, maintenance, IT support |
| 4 | Clerical support | Administration, procurement, bookkeeping |
| 5 | Services and sales | Care, retail, hospitality, tourism |
| 6 | Skilled agriculture | Crop, livestock, forestry, horticulture |
| 7 | Craft and trades | Construction, electrical, mechanical, food processing |
| 8 | Plant/machine operators | Machinery, transport, energy systems |
| 9 | Elementary occupations | Labouring, cleaning, harvesting |

Every person in the model is recorded with: ISCO/COR code, skill level, certification, years of experience, availability (full/part/seasonal), physical constraints, care responsibilities, and whether the skill is currently used, dormant, or desired. **A skill is not a job**; the model must not turn a capability inventory into an allocation of people.

## 3. Working-time template

| Parameter | Unit | Definition | Status |
|---|---|---|---|
| FTE | hours/week | To be set by the survey; no national default imposed | Gap |
| Paid hours | h/week | Declared work | Gap |
| Unpaid care | h/week | Child/elder care, household | Gap |
| Subsistence work | h/week | Food, fuel, repairs | Gap |
| Seasonal peak | multiplier | Harvest/livestock peak vs annual average | Gap |
| Commuting | h/week; km | Time and cost | Gap |
| Overtime / second job | h/week | Informal and formal | Gap |

The model must count unpaid care and subsistence work, or it will systematically overstate available paid labour.

## 4. Services schema

| Service | Access criterion (method) | Capacity unit | Source status |
|---|---|---|---|
| Primary healthcare | Travel time to nearest practice; appointment wait | visits/yr; FTE | WHO/INS; local gap |
| Emergency care | Response time; distance to nearest unit | minutes; availability | Local authority; gap |
| Schooling | Travel time; class size; teacher availability | pupils; FTE | Ministry of Education; gap |
| Elderly/child care | Places; travel time; cost | places; FTE | Local authority; gap |
| Veterinary | Response time; herd coverage | visits/yr; FTE | Local; gap |
| Administration | Service point; digital access | transactions/yr | Primărie; gap |
| Utilities | Outage frequency/duration | hours/yr | Distributor; gap |

Thresholds are deliberately unset. They must come from law, national standards or a stated design choice — not from intuition.

## 5. Economics schema

| Entity | Accounts / fields | Flow type |
|---|---|---|
| Household | Income, transfers, taxes, consumption, savings, debt, housing cost | Monthly/annual |
| Enterprise | Revenue, costs, payroll, investment, debt, ownership | Annual |
| Cooperative | Member capital, surplus distribution, governance | Annual |
| Public | Budget, transfers, procurement, debt | Annual |
| External | Imports, exports, remittances, aid | Annual |

Every flow records: amount, unit (RON/EUR/PPS; physical where relevant), period, source or assumption, counterparty, and confidence. Stocks and flows are kept separate. Transfers are not production. Debt is not income.

## 6. Survey stub (not yet administered)

Household module: household size and age bands; housing type/tenure/condition; income bands; paid and unpaid work hours; skills and certifications; health and care needs; travel to services; food and energy spending; participation willingness and consent.

Enterprise module: activity, ownership, employees, seasonal labour, revenue/cost bands, inputs and suppliers, sales markets, investment needs, regulatory blockers.

Rules for administration: voluntary, purpose-limited, aggregated before publication, no individual records in the repository, no linkage to government records without a separate legal basis. Minimum aggregation cell size is a design decision to be set before any survey (privacy threshold), not a number to improvise in the field.

## 7. Gaps

| Gap | Impact | Next step |
|---|---|---|
| Local employment and commuting | Regional rates hide village reality | Primărie/INS; survey |
| Skills inventory and certification | Labour model uncalibrated | Survey; local employers |
| Informal and subsistence work | Labour supply overstated | Survey; time-use module |
| Service access times and capacity | Service thresholds unsupported | Mapping; provider interviews |
| Household income distribution | Only regional totals exist | Survey; EU-SILC access (S-003) |
| Tax and transfer rules | Economics schema incomplete | ANAF/EUR-Lex; legal review |
| Enterprise cost structure | Opex/capex unverified | Local quotes; survey |

## 8. Setting implication

Neither region's labour profile is decisive. Alba's better education profile and lower unemployment favour a skills-based, diversified strategy; Ialomița's larger agricultural labour pool favours scale production but carries higher unemployment and a thinner professional base. The community model cannot assume it can recruit a full professional team locally in either setting — that is a **service-design constraint**, not a footnote.

**B-05 status: Draft.** Taxonomy, templates and schema exist; no community data has been collected. Survey administration requires consent, a privacy threshold and a legal basis (U-03).
