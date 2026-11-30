# B-02c — Alba Commune Shortlist

| Field | Value |
|---|---|
| Status | **Research shortlist — no commune selected** |
| Owner | DeepSeek V4 Pro (research), project owner (decision) |
| Date | 2026-11-30 |
| Sources | S-011 (census population, commune and village), S-012 (area, villages, rivers, roads), S-013 (road distance/time) |
| Rule | Every figure is cited. Absent data is named, not estimated. |

## 1. Filter used

The target is a **150-person settlement**, not a 150-person commune. Most Alba communes have 1,000–5,000 residents, so the shortlist looks for a commune containing a village of roughly 120–200 people, with:

1. documented watercourse;
2. road access to Alba Iulia within ~75 minutes;
3. population decline 2011–2021 (a proxy for available housing, not proof of it);
4. low density and multiple small villages (room to expand without displacing people).

**Not used as a filter:** land price, vacant-house count, soil quality, water yield. Those are not available at commune level from the sources checked and require field verification.

## 2. Shortlist

| Commune | Population 2011 → 2021 | Change | Area | Density | Largest village (2021) | Road to Alba Iulia | Watercourse | Fit |
|---|---|---|---|---|---|---|---|---|
| **Ohaba** | 757 → 538 | **−28.9%** | 40.52 km² | 13.3/km² | Ohaba 359; **Secășel 147** | 26.6 km · **38 min** | Secaș + Ohaba | Strongest access; village almost exactly 150 |
| **Râmeț** | 574 → 426 | **−25.8%** | 79.44 km² | 5.4/km² | **Valea Mănăstirii 168** | 45.2 km · 52 min | Gârbova + Geoagiu | Stable 168-person village; water and road documented |
| **Ponor** | 540 → 475 | **−12.0%** | 62.16 km² | 7.6/km² | **Ponor 143**; Vale în Jos 129 | 58.1 km · 73 min | Cheia | Village ~150; farthest of the three |
| Întregalde | 577 → 459 | −20.5% | 82.86 km² | 5.5/km² | Necrilești 109; Modolești 77 | 43.9 km · 59 min | Galda, Găldița, Ghilcer | Strong water; no single 150-person village — would need a two-village cluster |
| Ceru-Băcăinți | 269 → 227 | −15.6% | 49.50 km² | 4.6/km² | Ceru-Băcăinți 53 | 42.3 km · 61 min | **Not documented in source** | Wildcard: smallest commune, ten hamlets, but water and 150-person settlement unproven |

Sources: population S-011; area/villages/rivers S-012; distance/time S-013. Percentages and density calculated from those figures.

## 3. What each candidate means

**Ohaba (best access).** Secășel had 147 residents in 2021, down from 221 in 2011. The commune lost 28.9% of its population, the steepest decline in the shortlist. It sits on the Secaș and Ohaba rivers, and is 38 minutes from Alba Iulia. The trade-off: the commune still has 538 residents and 13.3/km² density, so land is less abandoned than in the mountain communes.

**Râmeț (best single-village fit).** Valea Mănăstirii had 168 residents in 2021, essentially unchanged from 166 in 2011, while the commune as a whole lost 25.8%. Two rivers and a county road cross the commune. It is 52 minutes from Alba Iulia. The trade-off: the village is not depopulating, so vacant housing may be scarce.

**Ponor (mountain option).** Ponor village had 143 residents in 2021, down from 157; the commune lost 12.0%. The Cheia river runs through it, and it is 73 minutes from Alba Iulia. The trade-off: distance and altitude; winter access is a field question.

**Întregalde (water-rich, settlement mismatch).** The commune has three documented rivers and lost 20.5% of its population, but its largest village is 109. A 150-person community would be a cluster of Necrilești + Modolești (186 combined in 2021), not one village.

**Ceru-Băcăinți (wildcard).** The smallest commune in Alba (227), ten hamlets, 4.6/km², and a 15.6% decline. But its largest village is 53 people, the source does not document a watercourse, and a 150-person settlement would mean aggregating several hamlets. Do not shortlist it without a water source.

## 4. Excluded

- **Ocoliș** and **Poșaga** are small and declining but 89 and 121 minutes from Alba Iulia by road, beyond the access filter.
- **Ciuruleasa, Bucium, Avram Iancu** are larger and less declined; they remain comparators, not first-round candidates.
- Communes with growth (Cenade, Doștat) are excluded because the housing-availability proxy fails.

## 5. Recommendation

Investigate **Ohaba, Râmeț and Ponor** in that order. They meet the settlement-size, water and access filters with sourced data. Întregalde is the fallback if a two-village cluster is acceptable. Ceru-Băcăinți stays a wildcard until a water source is confirmed.

This is not a selection. Land price, ownership, vacant housing, water yield, soil and local willingness are unverified and can reverse the order.

First field pack: [B-06/Ohaba](B06_OHABA_FIELD_PACK.md), targeting Secășel (147 residents). Fallback packs: [Râmeț](B06_RAMET_FIELD_PACK.md), [Ponor](B06_PONOR_FIELD_PACK.md).

## 6. Field verification checklist

For each of the top three:

1. **Land:** 5–15 ha contiguous or near-contiguous; ownership; asking price; cadastre; slope; access.
2. **Water:** source yield in a dry year; quality test; existing permits; who owns the network.
3. **Housing:** vacant houses, condition, ownership, winter habitability.
4. **Access:** road condition in winter; distance to nearest hospital, school, market.
5. **Institutions:** primăria willingness; local council position; existing associations.
6. **Environment:** flood risk, protected areas, forest/agriculture boundaries.
7. **People:** absentee owners, current residents’ attitude, risk of displacement or gentrification.

## 7. Sources and limits

- **S-011** — City Population, Alba commune and locality tables, 2011 and 2021 census figures (INS-derived; secondary).
- **S-012** — Wikipedia commune pages for area, village composition, rivers and roads (secondary; verified against infobox data, not primary cadastre).
- **S-013** — OSRM/Nominatim route distance and duration, retrieved 2026-11-30 (road-network snapshot; traffic and winter conditions not modelled).

No land price, vacant-house, water-yield or soil data was found at this granularity. Those gaps are the reason this is a shortlist, not a decision.
