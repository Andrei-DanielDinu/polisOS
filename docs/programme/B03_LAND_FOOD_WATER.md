# B-03 — Land, Food and Water Baseline

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek V4 Pro |
| Date | 2026-11-30 |
| Depends on | B-01 frame, B-02 setting, SRC-01 |
| Sources | Eurostat S-002: `lan_use_ovw`, `lan_lcv_ovw`, `apro_cpshr`, `env_watabs_rb` (retrieved 2026-11-30) |
| Rule | Regional data describes the setting; it does not size the community. Equations are shown so every later number is checkable. |

## 1. Land context (NUTS-2, 2022)

| Indicator | Alba region (RO12, Centru) | Ialomița region (RO31, Sud-Muntenia) | Source |
|---|---|---|---|
| Agricultural land share | 44.6% | 62.8% | `lan_use_ovw`, unit PC |
| Forestry share | 49.0% | 27.5% | same |
| Artificial land share | 2.6% | 3.4% | `lan_lcv_ovw`, A00 |
| Cropland share | 13.5% | 48.9% | `lan_lcv_ovw`, B00 |

Reading: the two regions are structurally different. Alba is forest-and-pasture dominated with a modest cropland share; Ialomița is a cropland region. A 150-person community in Alba would rely more on livestock, orchards, pasture and forestry, and would need to prove it can secure enough arable land locally — the regional share says nothing about parcel availability.

## 2. Crop context (NUTS-2, 2024)

| Crop | Alba region area (k ha) | Alba production (k t) | Derived yield (t/ha) | Ialomița area (k ha) | Ialomița production (k t) | Derived yield (t/ha) |
|---|---|---|---|---|---|---|
| Cereals (grain) | 296.23 | 1,367.89 | 4.62 | 1,245.63 | 4,428.05 | 3.55 |
| Barley | 20.07 | 66.13 | 3.29 | 160.58 | 759.59 | 4.73 |
| Rye / maslin | 1.45 | 4.09 | 2.82 | 0.24 | 0.66 | 2.75 |

Source: `apro_cpshr`, reference year 2024; yields derived as production ÷ area and labelled as derived, not reported.

Reading: Ialomița plants roughly four times the cereal area and produces roughly three times the cereal tonnage, at a lower average yield. Alba's smaller cereal area yields more per hectare, consistent with higher-rainfall, cooler conditions; Ialomița's advantage is scale, not yield.

## 3. Water context (river basin, 2022)

| Indicator (million m³) | Mureș basin (Alba) | Buzău–Ialomița basin |
|---|---|---|
| Surface water abstraction, total | 353.30 | 1,287.01 |
| Surface water for irrigation | 17.44 | 1,072.55 |
| Surface water for public supply | 61.70 | 81.42 |
| Groundwater abstraction, total | 46.52 | 121.49 |
| Groundwater for irrigation | 1.45 | 12.86 |
| Groundwater for public supply | 25.40 | 69.13 |
| Irrigation share of surface abstraction | 4.9% | 83.3% |

Source: `env_watabs_rb`, 2022; basin codes `RO_MRS` (Mureș) and `RO_IAL` (Buzău–Ialomița). Shares derived.

Reading: Ialomița agriculture is structurally irrigation-dependent; Alba's is not. That cuts both ways: irrigation supports Ialomița's crop output, but it also makes the system exposed to water scarcity and energy cost. For a small community, a low-irrigation setting is easier to make resilient; a high-irrigation setting can produce more but must secure water rights, infrastructure and pumping energy.

## 4. Equations to be filled in B-03b

**Land balance**

- `cropland_required = Σ_c (food_demand_c / yield_c)` where demand is in kg/yr and yield in kg/ha/yr.
- `pasture_required = livestock_feed_demand / pasture_yield` (with a grazing-season correction).
- `forest_required = fuelwood_and_timber_demand / sustainable_yield`.
- `land_feasible = cropland_required + pasture_required + forest_required + infrastructure_land ≤ available_agricultural_land`.

**Food balance**

- `kcal_demand = population × kcal_per_capita_day × 365`.
- `kcal_supply = Σ_c (area_c × yield_c × kcal_per_kg_c) + livestock_products`.
- `protein_supply` computed separately; calorie sufficiency alone is not food security.
- Seasonal check: monthly supply vs demand, with storage losses.

**Water balance**

- `water_demand = domestic (l/cap/day × 365) + livestock + irrigation + processing`.
- `water_supply = source_yield × reliability_factor` (dry-year, not average year).
- `storage_required = max(0, cumulative deficit over the dry season)`.
- `water_feasible = supply + storage ≥ demand` in the dry year, not the average year.

All equations remain unfilled: no community-level parcel, yield, water-right or source-yield data exists yet.

## 5. Self-sufficiency classification (provisional)

| Activity | Alba | Ialomița | Basis |
|---|---|---|---|
| Cereals | Resilient-dependent | Local / export-oriented | Alba has lower cropland share; Ialomița has scale and irrigation |
| Vegetables | Resilient-dependent | Local | Both can produce; Alba needs polytunnels/season extension |
| Livestock / dairy | Local candidate | Resilient-dependent | Alba has pasture and forestry; Ialomița is crop-oriented |
| Drinking water | Local candidate | Local candidate | Both need source tests, not regional averages |
| Irrigation water | Low need | Critical dependency | Basin data shows the difference |
| Fuelwood / timber | Local candidate | Import | Forest share 49.0% vs 27.5% |

These are **provisional classifications**, not measured balances. B-03b must confirm or overturn each with local data.

## 6. Gaps

| Gap | Impact | Next step |
|---|---|---|
| Local parcel availability and tenure | Regional shares cannot site a community | Cadastre/primărie; land agent |
| Local soil class and erosion | Yield and sustainability unknown | Soil survey; `aei_pr_soiler` has only 2000/2010/2016 for RO, no 2023 |
| Local water source yield and rights | Water balance cannot be closed | ANAR/ABA, well tests, permits |
| Local yields | Regional averages mislead at farm scale | Farm records or agronomist estimates |
| Food consumption pattern | kcal/capita assumption needs a source | INS/FAO food balance, Romanian diet study |
| Storage and processing capacity | Seasonal deficit unknown | Asset inventory |

## 7. Setting implication

The data does **not** overturn D-020. Alba remains the provisional working setting: lower irrigation dependence, forest and pasture resources, and a stable population trend. But B-03 exposes the trade-off: Alba has much less cropland, so its food strategy must lean on livestock, orchards, pasture and trade rather than grain self-sufficiency. Ialomița remains the production-heavy comparator and the stress case for water.

**B-03 status: Draft.** Context sourced; community-level balances not yet computed. B-03b (local parcel, soil, water and yield data) is required before any self-sufficiency claim.
