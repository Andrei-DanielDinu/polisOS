# Placeholder Setting — Comuna-model Alba-00 (SYNTHETIC)

| Field | Value |
|---|---|
| Status | **Synthetic development placeholder — not evidence** |
| Name | `Comuna-model Alba-00` / `Satul-model` (fictional) |
| Date | 2026-11-30 |
| Decision | D-027: placeholder permitted for development only |
| Replaces | Nothing. Alba county remains the working setting; U-01 (real commune) remains open. |
| Rule | Never cite these numbers as evidence. Never send a B-06 request to this place. |

## 1. Why this exists

Software work was blocked on naming a real commune. A placeholder unblocks schemas, API tests, seed fixtures, the process registry and UI development without pretending the feasibility question is answered.

**Every number below is invented.** The name is deliberately artificial. If any document cites it as a fact, that document is wrong.

## 2. Settlement profile (all synthetic)

| Parameter | Value | Status |
|---|---|---|
| Commune population | 1,650 | Synthetic assumption |
| Households in commune | 720 | Synthetic assumption |
| Villages in commune | 3 | Synthetic assumption |
| Target settlement population | 150 | Project target, not measured |
| Target settlement households | 55 | D-02 assumption |
| Commune area | 4,250 ha | Synthetic assumption |
| Agricultural land | 1,900 ha | Synthetic assumption |
| Forest | 1,100 ha | Synthetic assumption |
| Built-up area | 180 ha | Synthetic assumption |
| Vacant/abandoned land | 95 ha | Synthetic assumption |
| Vacant houses | 38 | Synthetic assumption |
| Distance to Alba Iulia | 22 km | Synthetic assumption |
| Distance to DN1 | 7 km | Synthetic assumption |
| Local spring yield | 9 L/s | Synthetic assumption |
| Well field yield | 4 L/s | Synthetic assumption |
| Water storage | 300 m³ | Synthetic assumption |
| Electricity transformer | 400 kVA | Synthetic assumption |
| Average outages | 4/year | Synthetic assumption |
| Local employers | 6 | Synthetic assumption |
| Local jobs | 210 | Synthetic assumption |
| Commuting share | 35% | Synthetic assumption |

These are plausible magnitudes, not measurements. They exist to exercise code paths and UI states, not to support a feasibility conclusion.

## 3. Institutions in the fixture

| Fixture ID | Name | Type | Verified |
|---|---|---|---|
| `00000000-0000-4000-8000-000000000001` | Primăria Comuna-model Alba-00 (SINTETIC) | public body | false |
| `00000000-0000-4000-8000-000000000002` | Asociația de apă Apa Model (SINTETIC) | cooperative | false |
| `00000000-0000-4000-8000-000000000003` | Cooperativa energetică Energie Model (SINTETIC) | cooperative | false |

Fixtures: `services/institution-api/fixtures/placeholder-institutions.json`.
Seed: `ALLOW_SYNTHETIC_SEED=1 SEED_PLACEHOLDER=1` with in-memory persistence only.

## 4. What may proceed

- Schema and API tests.
- Institution registry dev seeding.
- Process registry design and implementation.
- UI states with obviously synthetic labels.
- Simulation scenario parameter plumbing (already synthetic).

## 5. What may not proceed

- B-06 requests to this commune; it does not exist.
- Source-ledger entries citing these numbers.
- Any feasibility, investment or policy claim.
- Public materials that omit the word **synthetic**.
- Persisting placeholder records to a production database.

## 6. Replacement protocol

When U-01 is decided:

1. Record the real commune and its official codes (SIRUTA, NUTS) in a decision.
2. Replace this file with `B02C_SETTING_<commune>.md`, sourced.
3. Replace fixtures with real records ingested through B-06 with provenance.
4. Keep this file in `archive/` as a development artefact, not a source.
5. Re-run the registry tests; synthetic IDs must not survive.

**Status: synthetic placeholder.** It is a scaffold, not a setting.
