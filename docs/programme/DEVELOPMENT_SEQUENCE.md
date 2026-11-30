# Development Sequence — Blueprint §38 Reconciliation

| Field | Value |
|---|---|
| Status | **Accepted — D-026, 2026-11-30** |
| Owner | DeepSeek V4 Pro (synthesis), Claude Sonnet 4.6 (review) |
| Date | 2026-11-30 |
| Authority | Blueprint §38, §38.1, §74; ADR-015; D-021; D-022; D-025 |
| Rule | Capability order, not a calendar. No dates or staffing claims. |

## 1. Why this document exists

Blueprint §38 prescribes a ten-phase sequence starting with the ontology. The repository already contains an MVP (problem and project workflows, web interface) built before that sequence was adopted. §74 says to audit and extract, not rewrite.

This document reconciles the two: it places the MVP under §74, states where the programme actually is on the §38 ladder, and sets the order for new work.

## 2. Current position

| Phase | State | Evidence | Next step |
|---|---|---|---|
| 0 — Ontology | **Complete (schemas)** | All 22 ontology entities plus Asset, Location, Process and Metric have v1 JSON Schemas in `packages/contracts/ontology/` | Runtime enforcement in services; additional operating-picture entities only when needed |
| 1 — Institution registry | **Scaffold + audited ingestion + verified persistence** | `services/institution-api/`: token-gated ingestion, runtime contract validation, provenance rule, dry-run, audit; Prisma adapter and migration; CI applies schema and runs a live PostgreSQL round-trip; synthetic placeholder fixtures enable local dev | Populate through B-06 sources with human verification; replace placeholder when U-01 is decided |
| 2 — Process registry | **Scaffold + shared definitions** | `services/process-api/` serves versioned definitions from `packages/process-definitions`; `problem-api` uses the shared transition map, option and frozen state sets; `project-api` uses `canTransition`/`isTerminal`; one milestone precondition remains inline | Replace the milestone precondition or document it as a state rule; add authorized write path only if needed |
| 3 — Public transparency | **Not started** | No budget/procurement/KPI/audit dashboards | Transparency views backed by audit events |
| 4 — Citizen interface | **Partial** | `apps/web` exposes problem and project flows | Extend only as Phase 1–3 data becomes real |
| 5 — Economic graph | **Not started** | No companies/ownership/employment graph; the simulation is an aggregate model | Graph schema and ingestion |
| 6 — Measurement | **Not started** | No indicator service or metric registry | Indicator definitions with uncertainty |
| 7 — AI | **Not started** | The "debate AI" panel is a static rubric; agents are external | Only after Phase 1–2 data exists |
| 8 — Simulation | **Partial** | D-02–D-04 model food/water/energy with synthetic parameters | Calibrate with B-06 data before policy use (D-021) |
| 9 — Digital twin | **Not started** | No integrated domain twin | Defer until Phases 1–6 exist |
| 10 — Real-world pilots | **Blocked** | No pilot; D-021 forbids feasibility claims on synthetic output | Requires calibration and invariants 4–6 implemented |

## 3. Rules

1. **New domain work starts at Phase 0 for that domain.** Define the entities before the service.
2. **Do not build Phase 7–8 features before Phase 1–2 data exists.** AI on absent data is decoration; simulation on synthetic data is not evidence.
3. **The MVP is grandfathered under §74.** It may be fixed, audited and aligned, but it is not held to have followed §38 retroactively.
4. **New capabilities must declare their phase** in the PR description (DoD item 1/2).
5. **Phase 10 requires three things:** calibrated data (D-021 satisfied), invariants 4–6 implemented, and explicit owner authorisation.
6. **Skipping a phase requires a decision-register entry**, not a silent exception.

## 4. Relationship to §74

| Existing artefact | Treatment |
|---|---|
| `apps/web` problem/project flows | Audit-and-extract; fix defects; do not rewrite |
| `problem-api`, `project-api` | Keep as Phase 2 evidence; generalise, do not duplicate |
| `packages/contracts` | Extend with versioned schemas; no breaking changes without migration |
| `simulation/` | Research model, not a Phase 8 policy sandbox until calibrated |

§74 does **not** license new features outside the sequence. It only protects existing work from retroactive rejection.

## 5. Next three software packages

1. **Phase 0 completion:** machine-readable ontology schemas for the six core entities, validated against the current Markdown definitions.
2. **Phase 1 start:** institution and mandate registry, read-only, with provenance fields.
3. **Phase 2 generalisation:** move from hard-coded problem/project workflows to a process registry with versioned definitions.

Task B data acquisition runs in parallel; it does not skip these phases for software.

## 6. What this does not decide

- Calendar, budget, staffing or procurement.
- Which Phase 5–6 features matter most; that needs user research.
- Whether the MVP should be replaced; D-025 keeps the current layout and §74 keeps the code.

**Status: Draft.** Adoption of §38 as reconciled here is proposed as D-026.
