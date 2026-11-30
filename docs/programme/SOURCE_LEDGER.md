# PolisOS Source Ledger

| Field | Value |
|---|---|
| Status | **Draft — sources used in B-02c shortlist; primary verification still pending** |
| Owner | DeepSeek V4 Pro (maintenance), project owner (acceptance) |
| Date | 2026-11-30 |
| Rule | Every number in Task B must cite an `S-xxx` entry here or carry an explicit assumption label. No source, no number. |

## 1. How to read this ledger

Each entry records what the source is, what it covers, when it was accessed, what was actually verified, and its limitations. **"Access checked" means an HTTP request was made on 2026-11-30 — it does not mean the dataset was downloaded or the content validated.** Several official sites block automated clients (403); those require a browser check before use.

| Field | Meaning |
|---|---|
| Access | HTTP status observed on 2026-11-30, or "manual" where automation is blocked |
| Label | Fact · Strong evidence · Candidate (not yet verified) |
| Use | Which Task B parameter family it can support |

## 2. Ledger

| ID | Source | Publisher | URL | Access 2026-11-30 | Coverage / period | Use | Limitations | Label |
|---|---|---|---|---|---|---|---|---|
| S-001 | Institutul Național de Statistică (INS) — TEMPO online | Romanian government | https://insse.ro | 403 to automated client; browser check required | Romania; national, regional, county; annual/quarterly/small-area where published | Population, households, labour, earnings, housing, prices, agriculture | County-level detail varies by table; revisions; some commune data unavailable or suppressed | Candidate |
| S-002 | Eurostat database (used in B-02: `demo_r_pjanaggr3`, `demo_r_d3dens`, `demo_r_pjanind3`; B-03: `lan_use_ovw`, `lan_lcv_ovw`, `apro_cpshr`, `env_watabs_rb`, `aei_pr_soiler`; B-04: `nrg_chddr2_a`, `nrg_pc_204`, `cens_11dwob_r3`; B-05: `tgs00026`, `lfst_r_lfe2emprt`, `lfst_r_lfu3rt`, `edat_lfse_04`) | European Commission | https://ec.europa.eu/eurostat | 200; API retrieved 2026-11-30 | EU/RO; NUTS 3 and NUTS 2; 2011–2026 reference years | Population, land use, crop output, water, energy, housing, income, employment, education | NUTS 2/3 only; some series old (housing 2011, income 2023); prices national | **Strong evidence (used)** |
| S-003 | EU-SILC microdata | Eurostat | https://ec.europa.eu/eurostat/web/microdata | 404 on tested path; use Eurostat microdata access procedure | EU/RO; annual | Income distribution, deprivation, housing costs | Access agreement required; microdata not public by default; disclosure control | Candidate |
| S-004 | ANRE reports and data | Romanian energy regulator | https://www.anre.ro | 403 to automated client; browser check required | Romania; annual/quarterly | Electricity/gas demand, prices, tariffs, generation mix | PDF-heavy; definitions differ from Eurostat; small-area demand not published | Candidate |
| S-005 | Banca Națională a României | Romanian central bank | https://www.bnr.ro | 200 | Romania; monthly/quarterly/annual | Interest rates, credit, inflation, external accounts | National aggregates only; no community-level data | Candidate |
| S-006 | WHO Europe / Health for All | WHO | https://www.who.int/europe | 200 | Europe/RO; annual | Life expectancy, mortality, health-system indicators | Lag; definitions vary; not service-level | Candidate |
| S-007 | EUR-Lex | European Union | https://eur-lex.europa.eu | 202 | EU law, current | Legal basis for data, procurement, state aid, environment | Requires legal interpretation; not a data source by itself | Candidate |
| S-008 | FAOSTAT food balances | FAO | https://www.fao.org/faostat | 200 | Global/RO; annual | Food supply, production, trade, dietary energy | National-level; commodity aggregation; import/export attribution coarse | Candidate |
| S-009 | World Bank Open Data | World Bank | https://data.worldbank.org | 403 to automated client; API may work | Global/RO; annual | Cross-checks: population, energy, agriculture | Aggregated; licensing attribution required; not primary for Romania | Candidate |
| S-010 | OECD Data | OECD | https://data.oecd.org | 403 to automated client | OECD/RO; annual/quarterly | Cross-checks: productivity, inequality, health | Romania coverage varies; definitions differ from INS | Candidate |
| S-011 | City Population — Alba communes and localities | City Population (secondary, INS-derived) | https://www.citypopulation.de/en/romania/localities/alba/ | 200; retrieved 2026-11-30 | Alba; census 2011 and 2021 | Commune and village population | Secondary; no area; village figures may lag boundary changes | **Strong evidence (secondary, used in B-02c)** |
| S-012 | Wikipedia commune pages (Ohaba, Râmeț, Ponor, Întregalde, Ceru-Băcăinți) | Wikimedia | https://en.wikipedia.org | 200; retrieved 2026-11-30 | Alba; area, villages, rivers, roads | Area, village composition, watercourses, road references | Secondary and editable; figures cross-checked against infoboxes, not cadastre | **Secondary evidence (used in B-02c)** |
| S-013 | OSRM / Nominatim routing | OpenStreetMap contributors | https://router.project-osrm.org; https://nominatim.openstreetmap.org | 200; retrieved 2026-11-30 | Romania road network snapshot | Road distance and duration to Alba Iulia | No traffic, seasonal closure or road-condition model; geocoding may resolve commune centre | **Computed evidence (used in B-02c)** |
| S-014 | Primăria Comunei Ohaba — official site | Comuna Ohaba | https://comunaohaba.ro/ | 200; retrieved 2026-11-30 | Ohaba; current contact page | Official address, phone, fax, email, public hours | Contact data can change; verify before sending | **Fact (used in B-06/Ohaba)** |
| S-015 | Primăria Comunei Râmeț — contact page | Comuna Râmeț | https://comunarimet.ro/contact | 200; retrieved 2026-11-30 | Râmeț; current contact page | Official address, phone, fax, email, postal code | Contact data can change; verify before sending | **Fact (used in B-06/Râmeț)** |
| S-016 | Primăria Comunei Ponor — contact page | Comuna Ponor | https://comunaponor.ro/contact | 200; retrieved 2026-11-30 | Ponor; current contact page | Official address, phones, fax, emails, SIRUTA | Contact data can change; verify before sending | **Fact (used in B-06/Ponor)** |

## 3. Source rules

1. **Access date and data period are mandatory.** A source without a period cannot support a Task B number.
2. **Downloaded data gets a hash and a local copy.** Record SHA-256 and the retrieval URL; do not let a number depend on a page that can change silently.
3. **Blocked automation is recorded, not bypassed.** A 403 means "manual verification required", not "verified".
4. **Licensing and privacy are checked before publication.** No personal or confidential commercial data; attribution terms recorded.
5. **Primary beats secondary.** INS/ANRE/EUR-Lex outrank World Bank/OECD summaries for Romanian parameters.
6. **Conflicting sources are listed, not averaged silently.** Record both and explain the choice.

## 4. Known gaps (before Task B can cite numbers)

- **Small-area population and households** (commune level) — INS may not publish at the needed granularity; a local register or survey may be required.
- **Local food prices and availability** — no single official source at community scale; INS price statistics are national/regional.
- **Community-level energy demand** — ANRE publishes national/regional, not per-community; distribution-operator data may be needed.
- **Housing quality and stock** — Eurostat/INS cover aggregates; condition data may require local inspection.
- **Legal feasibility** — EUR-Lex and Romanian legislation exist, but a qualified legal review is still required (U-03, NFR-06).

## 5. Next actions

| # | Action | Owner | Target |
|---|---|---|---|
| 1 | Browser-verify S-001, S-004, S-009, S-010; correct S-003's path | DeepSeek V4 Pro | Before B-02 |
| 2 | Download three core INS tables (population, households, labour) and record hashes | DeepSeek V4 Pro | B-02 |
| 3 | Add ANRE annual report and BNR inflation series as text-sourced entries | DeepSeek V4 Pro | B-04 |
| 4 | Record licensing/attribution terms for every source actually used | Claude Sonnet 4.6 | B-02 |
