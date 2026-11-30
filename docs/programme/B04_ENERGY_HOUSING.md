# B-04 — Energy and Housing Baseline

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | Claude Sonnet 4.6 |
| Date | 2026-11-30 |
| Depends on | B-01, B-02, SRC-01 |
| Sources | Eurostat S-002: `nrg_chddr2_a`, `nrg_pc_204`, `cens_11dwob_r3` (retrieved 2026-11-30) |
| Rule | National prices and 2011 housing counts are context, not local values. Equations are stated; envelopes are unfilled until local data exists. |

## 1. Climate demand (NUTS-3, 2024)

| Indicator | Alba (RO121) | Ialomița (RO315) | Difference |
|---|---|---|---|
| Heating degree days (HDD) | 2,700.44 | 2,144.36 | Alba +25.9% |
| Cooling degree days (CDD) | 132.38 | 453.02 | Ialomița 3.42× |

Source: `nrg_chddr2_a`, reference year 2024.

Reading: Alba is a heating-dominated setting; Ialomița has materially more cooling demand. This changes the energy strategy, not just the size of the bill: Alba needs insulation, efficient heating and a winter fuel plan; Ialomița needs shading, efficient cooling and summer peak management.

## 2. Electricity price context

| Item | Value | Source |
|---|---|---|
| Romania household electricity price, band 2,500–4,999 kWh, all taxes included | **0.2836 EUR/kWh** (2026-S1) | `nrg_pc_204` |

This is a **national** price, not a local tariff. It is a cost-envelope input, not a prediction of what a community would pay. Distribution tariffs, taxes, supplier margins and local network costs may differ.

## 3. Housing stock context (2011 census)

| Indicator | Alba | Ialomița |
|---|---|---|
| Conventional dwellings, total | 150,568 | 113,150 |
| Occupied dwellings | 123,655 | 96,515 |
| Unoccupied dwellings | 26,913 | 16,635 |
| Unoccupied share (derived) | 17.9% | 14.7% |

Source: `cens_11dwob_r3`, 2011. **Thirteen years old**; use only as a structural hint, not a current count.

Reading: both counties carry a significant unoccupied stock, which raises a real option — reuse existing buildings instead of new construction — but the data cannot tell us whether those dwellings are habitable, legally available, or seasonal/second homes. Condition and ownership are the binding unknowns.

## 4. Equations and envelopes

**Heating demand**

- `Q_heat = HDD × UA × 24 / 1000` (kWh/yr), where `UA` is the building heat-loss coefficient in W/K.
- Equivalent form: `Q_heat = HDD × q_specific × floor_area`, with `q_specific` in Wh/m²·K·day (from an energy audit).
- Sanity check: a well-insulated dwelling should land far below a pre-1990 uninsulated one; if the model does not separate them, the building model is wrong.

**Cooling demand**

- `Q_cool = CDD × UA_cool × 24 / 1000`, with solar gains and internal gains added explicitly.
- Ialomița's 3.42× CDD means cooling cannot be treated as a rounding error.

**Electricity and peak**

- `E_total = E_base + E_heat + E_cool + E_productive + E_water`.
- `P_peak = (E_total / 8760) × peak_factor`; peak factor must be measured or assumed explicitly, never defaulted silently.
- Productive demand (workshops, cold storage, irrigation pumping) must be modelled separately from households.

**Local generation and storage**

- `E_generation = kWp × specific_yield × performance_ratio`.
- `storage = max(0, winter_deficit)` for a solar-heavy system; biomass or grid backup covers the rest.
- No generation mix is selected in B-04.

**Housing**

- `dwellings_required = households` (50–60 from B-01).
- `floor_area = dwellings × m² per dwelling`; m² is a design assumption, not a sourced value.
- `retrofit_cost = floor_area × cost per m²`; costs are unfilled until quotes exist.

## 5. Parameter envelope (no values until sourced)

| Parameter | Unit | Method | Source status | Owner | Gap |
|---|---|---|---|---|---|
| Household electricity demand | kWh/yr | Bottom-up appliance inventory | None | Sonnet | Load survey |
| Heating demand | kWh/yr | HDD × UA or audit | HDD sourced; UA not | Sonnet | Building audit |
| Cooling demand | kWh/yr | CDD × UA_cool | CDD sourced; UA not | Sonnet | Building audit |
| Productive electricity | kWh/yr | Enterprise inventory | None | Sonnet | Enterprise survey |
| Peak demand | kW | Load profile | None | Sonnet | Metering |
| Local generation yield | kWh/kWp/yr | Solar/wind resource | None local | Sonnet | Site measurement |
| Storage requirement | kWh | Winter deficit | None | Sonnet | Demand model |
| Dwelling count | units | Households | 50–60 (assumption) | Sonnet | Housing plan |
| Floor area per dwelling | m² | Design standard | None | Sonnet | Design decision |
| Retrofit cost | EUR/m² | Local quotes | None | Sonnet | Contractor quotes |
| Local electricity tariff | EUR/kWh | Supplier/ANRE | National only | Sonnet | Local offer |
| Biomass availability | t/yr | Sustainable yield | Forest share sourced; yield not | V4 Pro | Forestry data |

## 6. Gaps

| Gap | Impact | Next step |
|---|---|---|
| Building condition and floor areas | Demand and retrofit cost unknown | Local survey |
| Community load profile | Peak and storage cannot be sized | Metering or appliance survey |
| Local tariffs and network capacity | Cost envelope unreliable | Distributor/ANRE |
| ANRE datasets | Automated access blocked (403) | Browser retrieval |
| 2011 housing data | Outdated | INS/census 2021 or local register |
| Biomass sustainable yield | Fuel plan unverifiable | Forestry office |
| Cooling load in Ialomița | Summer peak underestimated | Site data |

## 7. Setting implication

The climate data sharpens the Alba–Ialomița trade-off:

- **Alba:** higher heating demand, low cooling, forest resource nearby. A biomass-plus-insulation strategy is plausible, but only if sustainable yield and air quality are verified.
- **Ialomița:** lower heating, high cooling, and irrigation pumping adds a summer electricity load on top of crop water demand. The energy system is more summer-peaked and more exposed to water–energy coupling.

Neither setting is decided by this document. B-04 confirms that the energy strategy must be designed per setting, not copied.

**B-04 status: Draft.** Climate and price context sourced; no community energy or housing envelope is filled. B-04b requires building, metering and local tariff data.
