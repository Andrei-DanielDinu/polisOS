# PolisOS Decisions Register

| Field | Value |
|---|---|
| Status | **Draft** (accepted decisions recorded; provisional ones marked) |
| Owner | Claude Sonnet 4.6 (maintenance), project owner (authority) |
| Date | 2026-11-30 |
| Rule | A decision is recorded only when it changes what work may proceed. Alternatives are preserved even when rejected. |

| ID | Date | Decision | Alternatives considered | Owner | Reversibility | Status | Evidence |
|---|---|---|---|---|---|---|---|
| D-001 | 2026-11-02 | National audience from day one; participation voluntary. | Small-jurisdiction pilot first | Project owner | Medium | Accepted | README decisions; `docs/roadmap/README.md` |
| D-002 | 2026-11-02 | First capability is the citizen problem → project workflow. | Domain dashboards first; voting first | Project owner | Medium | Accepted | README; `docs/first-workflow/README.md` |
| D-003 | 2026-11-02 | Project authority is explicit, time-bounded, scoped roles with review and appeal. | Open-ended contributor roles; reputation scores | Project owner | Low | Accepted | README; `services/project-api/README.md` |
| D-004 | 2026-11-02 | Future governance proposals (e.g. vetted executive candidates) require separate constitutional/legal work; not implemented now. | Implement governance features directly | Project owner | Low | Accepted | README; `docs/governance/README.md` |
| D-005 | 2026-11-02 | Citizen data is opt-in, purpose-limited; account security separate from civic data. | Mandatory profile; unified citizen record | Project owner | Low | Accepted | README; data-governance chapter |
| D-006 | 2026-11-02 | Prefer public/aggregate observation sources; no default linkage of individual government records. | National person-record integration | Project owner | Low | Accepted | README; system boundary |
| D-007 | 2026-11-02 | Independently deployable domain services with versioned contracts. | Modular monolith with shared DB | Technical owner | Low | Accepted | `docs/architecture/README.md` |
| D-008 | 2026-11-02 | Kafka is the event backbone from the first workflow. | REST-only choreography; database outbox only | Technical owner | Medium | Accepted (revisit before pilot) | README; `compose.yaml` |
| D-009 | 2026-11-02 | Service languages are polyglot within shared contracts. | Single-language platform | Technical owner | Medium | Accepted | README |
| D-010 | 2026-11-02 | Containers first; Kubernetes only when operating needs justify it. | Kubernetes from day one | Technical owner | Medium | Accepted | README; `compose.yaml` |
| D-011 | 2026-11-02 | Prefer FOSS, while budgeting hosting, staffing, backups and incident response. | Proprietary stack; zero-cost assumption | Project owner | Medium | Accepted | README |
| D-012 | 2026-11-02 | First workflow stack: React/Vite, Fastify/Prisma, PostgreSQL, Keycloak, Kafka. | Next.js; Django; serverless-first | Technical owner | Medium | Accepted | README; ADR-012/ADR-013 |
| D-013 | 2026-11-30 | Blueprint v0.7 governs new Task A/B work; v0.1 is historical; Section 74 governs the MVP via audit-and-extract. | Keep v0.1; dual authority; rewrite MVP | Project owner, agent council | Low | Accepted | ADR-015 |
| D-014 | 2026-11-30 | Task A produces documents and registers, not software; Task B is a separate feasibility package. | Combine Task A/B into one push | Project owner | Medium | Accepted | Task A charter |
| D-015 | 2026-11-30 | The ~150-person community is the first validation scale, not a metaphor. | Start at city or national scale | Project owner | Low | Accepted | Master directive; A-005 |
| D-016 | 2026-11-30 | Work proceeds in atomic commits, one distinct capability per commit, with acceptance and rollback. | Large bulk changes per milestone | Agent council | Medium | Accepted | Coordination plan |
| D-017 | 2026-11-30 | Model routing is cheapest-first: Flash → V4 Pro → Sonnet → Opus, with Opus capped at two calls per workstream. | Frontier model for all work | Agent council | High | Provisional | Coordination plan |
| D-018 | 2026-11-30 | Unknown section applicability defaults to "unresolved"; unresolved sections cannot govern work. | Assume blueprint sections apply by default | Project owner | Low | Accepted | ADR-015 |
| D-019 | 2026-11-30 | Trunk-based development with short-lived package branches: `main` is the integration branch; Task A finishes on the current branch, merges via PR, then each atomic package gets `programme/<id>-<slug>` with its own PR. No long-lived parallel branch. | Long-lived programme branch; direct commits to main; per-domain branches | Project owner | Medium | Accepted | U-05; coordination plan |
| D-020 | 2026-11-30 | The 150-person reference community is **rural**. B-01 evaluates two candidates — Alba and Ialomița — and selects the working setting for B-02 based on land, water, food and data feasibility. Peri-urban Ilfov is not the initial MVP setting (land cost), but remains a documented comparator. | Peri-urban Ilfov; single rural county without comparison | Project owner | Medium | Accepted | U-01; owner decision 2026-11-30 |
| D-021 | 2026-11-30 | Simulation outputs (D-02–D-04) are **structural, not predictive**. No pilot, land purchase, investment or public feasibility claim is authorised on them; proceed to B-06 calibration and non-calibration-dependent architecture. | Treat model output as feasibility evidence | Project owner | High | Accepted 2026-11-30 | D-05 decision report; claim ledger C1–C9 |
| D-022 | 2026-11-30 | Adjudicate §§31–43: adopt §31, §32, §33, §34, §39, §41, §42; leave §35, §36, §37, §38, §40, §43 unresolved. Adopted sections govern implementation; unresolved sections cannot govern until their stated artefact exists. | Treat every blueprint section as equally applicable | Project owner | Medium | Accepted 2026-11-30 | `docs/blueprint/ADJUDICATION_31_43.md`; section register |
| D-023 | 2026-11-30 | Adopt §36 and §37: `AGENTS.md` encodes the 21 agent rules; `DEFINITION_OF_DONE.md` plus `.github/workflows/ci.yml` provide the completion checklist and automation floor. Enforcement remains review-led for service tests and contracts. | Leave agent rules and DoD as prose in the blueprint | Project owner | Medium | Accepted 2026-11-30 | `AGENTS.md`; `DEFINITION_OF_DONE.md`; CI workflow |
| D-024 | 2026-11-30 | Adopt §43 with `docs/blueprint/INVARIANTS_REGISTER.md`: all 15 invariants have an owner and enforcement point, and DoD item 16 requires an impact statement. Adoption is governance, not proof: 0 enforced, 12 partial, 3 not implemented. | Treat invariants as satisfied by prose | Project owner | High | Accepted 2026-11-30 | `INVARIANTS_REGISTER.md`; DoD item 16 |
| D-025 | 2026-11-30 | Accept ADR-016: the current repository layout is canonical; §35 is adopted with named deviations (no root `specs/`, `agents/`, `tests/`; no `CLAUDE.md`; `infra/`; three deployable units). No mass rename or empty scaffolding. | Conform the tree literally to §35; leave §35 unresolved | Project owner | Medium | Accepted 2026-11-30 | ADR-016; section register |
| D-026 | 2026-11-30 | Adopt §38 as reconciled in `DEVELOPMENT_SEQUENCE.md` (capability order; MVP grandfathered under §74; Phase 10 blocked by D-021 and invariants 4–6) and §40 as the loop in `DEVELOPMENT_LOOP.md`. All §§31–43 are now adopted. | Treat the MVP as proof the sequence was followed; skip phases silently | Project owner | High | Accepted 2026-11-30 | `DEVELOPMENT_SEQUENCE.md`; `DEVELOPMENT_LOOP.md` |
| D-027 | 2026-11-30 | Permit the synthetic placeholder `Comuna-model Alba-00` for development and testing only. All values are labelled synthetic; fixtures are memory-only, refuse production, and cannot be used in B-06 requests or feasibility claims. U-01 (real commune) remains open. | Treat placeholder values as evidence; persist them to production; send requests to the fictional commune | Project owner | Medium | Accepted 2026-11-30 | `docs/programme/PLACEHOLDER_SETTING.md`; fixtures |

## Superseded or replaced

None yet. D-017 is explicitly provisional and should be revisited after the first Task B research cycle.

## Decisions pending (not yet taken)

- Geographic/environmental setting for the 150-person reference community (blocks B-01).
- Whether the blueprint is copied into `docs/blueprint/` or vendored externally (ADR-015 follow-up 1).
- Production migration policy for Prisma (development currently applies schema on startup).

## Change control

Reversing a Low-reversibility decision (D-003, D-004, D-005, D-006, D-013, D-015, D-018) requires a new decision record that names the superseded ID. Provisional decisions may be revised by their owner with a dated commit message.
