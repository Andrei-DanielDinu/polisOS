# B-06 — Local Data Request Pack

| Field | Value |
|---|---|
| Status | **Draft — send pack prepared; nothing sent** |
| Owner | Hermes (coordination), project owner (signature and legal basis) |
| Date | 2026-11-30 |
| Purpose | Turn every Task B gap into a specific, owned request to the institution that actually holds the data |
| Rule | No personal data is requested. Aggregates only, or a documented legal basis plus consent. |
| Send pack | [`B06_SEND_PACK.md`](B06_SEND_PACK.md) — recipients, subjects, Romanian body, tracking |
| Attachments | [`B06_ONEPAGE_RO.md`](B06_ONEPAGE_RO.md), [`B06_DATA_PROTECTION_NOTE_RO.md`](B06_DATA_PROTECTION_NOTE_RO.md) |

## 1. Principles

1. **Ask for the smallest dataset that closes the gap.** A table, not a database export.
2. **State the purpose and the document it feeds** (B-03b, B-04b, B-05).
3. **Prefer published sources**; use a formal request only where publication does not exist.
4. **No individual records in the repository.** Aggregated cells only; small cells suppressed.
5. **Every request gets an ID and a status.** A refusal is a finding, not a failure.
6. **The project owner signs.** Agents draft; they do not represent the project to authorities.

## 2. Request register

| ID | Data requested | Institution | Format | Feeds | Priority | Owner | Status |
|---|---|---|---|---|---|---|---|
| DR-01 | Agricultural parcels: area, use, tenure, soil class, irrigation | Primăria comunei; OCPI | Table/PDF per parcel aggregate | B-03b | P1 | Hermes | Not requested |
| DR-02 | Water source yield, permits, quality, dry-year reliability | ANAR / ABA Mureș or Buzău–Ialomița | Table + permit copies | B-03b | P1 | Hermes | Not requested |
| DR-03 | Building stock: count, occupancy, floor area, condition, heating | Primăria; INS county | Aggregate table | B-04b | P1 | Hermes | Not requested |
| DR-04 | Electricity/gas network capacity, outages, local tariffs | Distribution operator (DEER) | Letter + table | B-04b | P1 | Hermes | Not requested |
| DR-05 | Forest cover, sustainable yield, fuelwood availability | Romsilva / ocol silvic | Table | B-04b | P2 | Hermes | Not requested |
| DR-06 | Commune population, households, age structure | Primăria; INS county | Aggregate table | B-02b | P1 | Hermes | Not requested |
| DR-07 | Local employment, commuting, main employers | Primăria; AJOFM | Aggregate table | B-05 | P2 | Hermes | Not requested |
| DR-08 | Health, school, care and emergency service capacity | DSP; ISJ; primăria | Table | B-05 | P2 | Hermes | Not requested |
| DR-09 | Waste, transport and broadband infrastructure | Primăria; operatori | Table | B-01/B-05 | P3 | Hermes | Not requested |
| DR-10 | Agricultural support, crop and livestock registers (aggregate) | APIA; DAJ | Aggregate table | B-03b | P2 | Hermes | Not requested |
| DR-11 | Household skills, income and time-use (survey) | Residents, via community meeting | Survey instrument | B-05 | P3 | Project owner | Not designed for field |
| DR-12 | Enterprise costs, suppliers, markets (survey) | Local enterprises | Survey instrument | B-05 | P3 | Project owner | Not designed for field |

## 3. Request letter template (Romanian)

> **Subiect: Solicitare de date statistice agregat pentru un studiu de fezabilitate comunitar**
>
> Stimată doamnă / Stimate domnule,
>
> Mă numesc [nume] și coordonez un studiu de fezabilitate pentru o comunitate rurală de aproximativ 150 de persoane, în județul [Alba / Ialomița]. Studiul evaluează ce poate produce, întreține și importa o comunitate la această scară.
>
> Vă solicit, dacă este posibil, următoarele date **agregate**: [lista din cererea DR-xx]. Nu solicit date cu caracter personal și nu voi publica informații care ar putea identifica persoane sau gospodării.
>
> Scopul este documentarea unei analize de fezabilitate; datele vor fi folosite agregat, cu citarea sursei, și păstrate în repository-ul public al proiectului doar dacă sunt deja publice sau dacă sunteți de acord.
>
> Vă mulțumesc pentru timp și pentru orice îndrumare privind procedura corectă.
>
> Cu stimă,
> [nume, date de contact]

Attach: the specific DR table, the project one-page summary, and the data-protection note.

## 4. Data-protection note (attach to every request)

- Purpose: feasibility study, not enforcement, not eligibility, not scoring.
- No personal data requested; aggregates only.
- Small cells suppressed before publication.
- No linkage to government person-records.
- Retention: working copy deleted after aggregation; published tables only.
- Contact for correction and deletion requests.

## 5. Sequencing

**Wave 1 (P1, blocks the model):** DR-01, DR-02, DR-03, DR-04, DR-06. Send in parallel; these determine whether Alba remains the working setting.

**Wave 2 (P2):** DR-05, DR-07, DR-08, DR-10. Fills the labour, service and forestry envelopes.

**Wave 3 (P3):** DR-09, DR-11, DR-12. Surveys require a consent protocol, a privacy threshold and, if personal data is involved, a DPIA and legal basis before any field work.

## 6. Response handling

| Status | Meaning | Next action |
|---|---|---|
| Requested | Sent, awaiting reply | Follow up after 10 working days |
| Received | Data in hand | Record source, date, format, hash; add to SRC-01 |
| Partial | Some fields missing | Record the gap; do not interpolate silently |
| Refused | No legal basis or unavailable | Record reason; find alternative or mark unresolved |
| Paid | Fee required | Decide with project owner before paying |

## 7. Risks

- **Refusal or delay** — public institutions may not hold commune-level aggregates; plan alternatives.
- **Outdated records** — cadastre and census data may lag reality; label vintage.
- **Confidentiality** — small villages make aggregation difficult; suppress rather than publish.
- **Representation** — an agent must not imply institutional endorsement. The owner signs.
- **Survey bias** — self-selected respondents; record response rate and non-response.

## 8. Acceptance

- Every Task B gap maps to a DR ID.
- Every DR has an institution, format, purpose, owner and priority.
- The letter and data-protection note are ready to send.
- No request asks for personal data.

**B-06 status: Draft, ready to send.** Nothing has been requested yet; the register is empty of responses by design.
