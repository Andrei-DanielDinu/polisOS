# B-06 Send Pack — Wave 1

| Field | Value |
|---|---|
| Status | **Draft — prepared for owner signature; nothing sent** |
| Owner | Project owner (signature, sending, legal basis) |
| Date | 2026-11-30 |
| Parent | `B06_DATA_REQUEST_PACK.md` |
| Rule | No invented contact addresses. Verify each recipient on the official website before sending. |

## 1. What is ready

- Request register DR-01…DR-12 with purpose, format and priority.
- Romanian request letter template.
- Data-protection note.
- One-page project summary: `B06_ONEPAGE_RO.md`.
- This send pack: recipient matrix, subjects, bodies and tracking.

## 2. Blocked before local requests

**U-01 — commune selection.** DR-01, DR-03, DR-06, DR-07, DR-09 need a named commune and primărie. Alba is the working county; the commune is not selected. See [B-02c](B02C_COMMUNE_SHORTLIST.md) for sourced candidates. Do **not** send local requests to a guessed primărie, and do **not** use the synthetic `Comuna-model Alba-00` from `PLACEHOLDER_SETTING.md` — it is a software fixture, not a place.

County-level and basin-level requests (INS, ABA, DEER, APIA, OCPI, Romsilva, AJOFM, DSP, ISJ) can be prepared now; they still need the owner’s signature and verified contacts.

Candidate 1 field pack: [`B06_OHABA_FIELD_PACK.md`](B06_OHABA_FIELD_PACK.md) — Ohaba/Secășel, not selected.

## 3. Recipient matrix — Wave 1

| DR | Institution | Why them | Channel | Contact verified? | Status |
|---|---|---|---|---|---|
| DR-06 | Direcția Județeană de Statistică Alba (INS) | Population, households, age structure at commune level | Official contact page / registry | ☐ | Drafted |
| DR-03 | Direcția Județeană de Statistică Alba (INS) | Building stock aggregates; census vintage | Official contact page / registry | ☐ | Drafted |
| DR-02 | Administrația Bazinală de Apă Mureș (ANAR) | Water source yield, permits, dry-year reliability | Official contact page / registry | ☐ | Drafted |
| DR-04 | Distribuție Energie Electrică România — Alba | Network capacity, outages, local tariffs | Official contact page / registry | ☐ | Drafted |
| DR-01 | OCPI Alba + primăria commune | Agricultural parcels, use, tenure, soil class | Official contact page / registry | ☐ | Blocked by U-01 for primăria |
| DR-10 | APIA Alba / DAJ Alba | Agricultural support and crop/livestock aggregates | Official contact page / registry | ☐ | Drafted |
| DR-05 | Romsilva — ocol silvic Alba | Forest cover, sustainable yield, fuelwood | Official contact page / registry | ☐ | Drafted |

Wave 2 recipients (AJOFM Alba, DSP Alba, ISJ Alba, transport/broadband operators) are prepared only after Wave 1 replies show the setting remains viable.

## 4. Email subject lines (Romanian)

- DR-06 / DR-03: `Solicitare date statistice agregate — populație și fond locativ, județul Alba`
- DR-02: `Solicitare date agregate — resurse de apă și fiabilitatea în anii secetoși`
- DR-04: `Solicitare date agregate — capacitate rețea, întreruperi și tarife locale`
- DR-01: `Solicitare date agregate — parcele agricole și categorie de folosință`
- DR-10: `Solicitare date agregate — sprijin agricol și registre de culturi/animale`
- DR-05: `Solicitare date agregate — fond forestier și disponibilitate lemn de foc`

## 5. Email body (Romanian, generic)

> **Subiect:** [subiectul din secțiunea 4]
>
> Stimată doamnă / Stimate domnule,
>
> Mă numesc [nume complet] și coordonez un studiu de fezabilitate independent pentru o comunitate rurală de aproximativ 150 de persoane din județul Alba. Studiul evaluează ce poate produce, întreține și importa o comunitate la această scară, cu date publice și agregate.
>
> Vă solicit, dacă este posibil, următoarele date **agregate**: [lista DR-xx din documentul atașat]. Nu solicit date cu caracter personal, nu solicit liste de persoane sau gospodării și nu voi publica informații care ar putea identifica o persoană.
>
> Scopul este documentarea unei analize de fezabilitate. Datele vor fi folosite agregat, cu citarea sursei și a datei. În repository-ul public al proiectului vor intra doar tabele agregate ori date deja publice; originalele primite vor fi păstrate doar cât este necesar pentru verificare.
>
> Atașez: (1) lista de date solicitate, (2) rezumatul proiectului pe o pagină, (3) nota de protecție a datelor.
>
> Vă mulțumesc pentru timp și pentru orice îndrumare privind procedura corectă.
>
> Cu stimă,
> [nume complet]
> [adresă de email] · [telefon]
> [opțional: adresa poștală]

## 6. Attachments

1. `B06_ONEPAGE_RO.md` printed to PDF.
2. This request's DR row(s), copied into a one-page table.
3. `B06_DATA_PROTECTION_NOTE_RO.md` printed to PDF.

Do not attach the full repository or internal registers.

## 7. Owner checklist

1. ☐ Resolve U-01: name the commune or explicitly keep county-level requests only.
2. ☐ Open each recipient's official website and copy the official contact address/form.
3. ☐ Fill `[nume]`, `[email]`, `[telefon]`, date and reference number.
4. ☐ Send from the owner's address, not an agent identity.
5. ☐ Record sent date, recipient, channel and reference in the tracker below.
6. ☐ Follow up after 10 working days.
7. ☐ On reply: record source, date, format, hash; add to `SOURCE_LEDGER.md`; never interpolate missing cells.

## 8. Tracking

| DR | Sent date | Recipient / reference | Reply date | Status | Source ID | Notes |
|---|---|---|---|---|---|---|
| DR-01 | | | | Drafted | | Blocked by U-01 for primăria |
| DR-02 | | | | Drafted | | |
| DR-03 | | | | Drafted | | |
| DR-04 | | | | Drafted | | |
| DR-05 | | | | Drafted | | Wave 2 |
| DR-06 | | | | Drafted | | |
| DR-10 | | | | Drafted | | |

## 9. What not to do

- Do not invent an email address, a contact person or an institution's endorsement.
- Do not send personal-data requests under this pack.
- Do not publish raw replies that contain identifiable information.
- Do not treat a non-reply as consent or as zero.

**B-06 status: send pack prepared. Nothing has been sent.**
