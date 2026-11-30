# Adjudication — Blueprint §§31–43

| Field | Value |
|---|---|
| Status | **Accepted — 2026-11-30** |
| Owner | DeepSeek V4 Pro (adjudication), Claude Opus 4.6 (review) |
| Date | 2026-11-30 |
| Scope | Software architecture, events, data, repository, agents, development discipline |
| Authority | ADR-015 and `SECTION_REGISTER.md` |
| Outcome | **7 adopted, 6 unresolved** |

## 1. Method

For each section: read the governing text, locate a matching repository artefact, and check whether the section actively governs that artefact. A section is adopted only when the artefact exists **and** the section's rule is what the artefact follows. Adjacent documents, intentions, and plans do not count.

## 2. Results

| § | Section | Bucket | Evidence | Gap |
|---|---|---|---|---|
| 31 | Software Architecture Principle | **Adopted** | `docs/architecture/README.md`: independently deployable domain services, domain-owned data | 2 of 20 domains built; §54 reconciliation pending |
| 32 | Domain Communication | **Adopted** | Architecture boundary rules; versioned contracts; no cross-service DB writes | Commands/queries not formalised; events only |
| 33 | Event Model | **Adopted** | `packages/contracts/src/*.schema.json`; problem-api outbox dispatcher; ADR-005 | Two event types; no schema registry or retention policy |
| 34 | Data Architecture | **Adopted** | `docs/ontology/README.md`: 22 entities with owner, meaning, privacy invariant | Blueprint's full entity list not covered; code conformity unaudited |
| 35 | Repository Structure | **Unresolved** | Repo differs: no `specs/`, `agents/`, root `tests/`, `CLAUDE.md` | No decision accepting the deviation |
| 36 | Agent Development Rules | **Unresolved** | No `AGENTS.md` or repo `CLAUDE.md`; rules live in external skills | 21 rules not encoded in the repo |
| 37 | Definition of Done | **Unresolved** | No DoD file, no CI; simulation has tests, services do not | Checklist and enforcement absent |
| 38 | Development Sequence | **Unresolved** | MVP predates ontology; D-02–D-04 are non-blueprint research | Sequence conflicts with §74 audit-and-extract |
| 39 | Atomic Decomposition Rule | **Adopted** | `COORDINATION_PLAN.md` atomic backlog; D-019 package branches | Applies to programme packages, not yet to service features |
| 40 | System Development Algorithm | **Unresolved** | No artefact implements the loop | Coordination plan is adjacent, not adopted as the algorithm |
| 41 | Technology Selection Rule | **Adopted** | ADR-001…ADR-014 record requirement, options, tradeoffs | Some ADRs leave the choice open (e.g. runtime, registry) |
| 42 | Microservice Rule | **Adopted** | `docs/architecture/README.md`, two Fastify/Prisma services, shared contracts | Split rationale implicit; not recorded per service |
| 43 | Non-Negotiable Invariants | **Unresolved** | No invariant register; requirements traceability carries NFRs only | 15 invariants lack owner, test or enforcement link |

## 3. Adopted sections — what now governs

- **§31:** new services must respect domain boundaries and own their data; do not add shared tables or CRUD-shaped services.
- **§32:** cross-domain communication uses versioned contracts and events, not direct database access.
- **§33:** real-world changes emit versioned facts; the outbox is the current mechanism.
- **§34:** `docs/ontology/README.md` is the canonical vocabulary; new entities must map to it or extend it explicitly.
- **§39:** work is decomposed into atomic, independently acceptable packages.
- **§41:** technology choices require a recorded requirement → options → tradeoff → decision; no fashion-driven stack changes.
- **§42:** services split only for a stated reason; do not inflate service count.

These seven sections may now be cited to justify scope or architecture. Their gaps are known and do not suspend the governing rule.

## 4. Unresolved sections — what would adopt them

| § | To adopt, produce |
|---|---|
| 35 | A decision that either conforms the repo to the prescribed layout or explicitly accepts the current layout with named deviations |
| 36 | `AGENTS.md` encoding the 21 rules, referenced by the status brief; enforcement is review, not tooling |
| 37 | A definition-of-done file plus a CI gate that blocks merges without tests/contracts |
| 38 | A reconciled sequence that places the MVP under §74 and states which phase new work belongs to |
| 40 | An adopted development loop, or an explicit decision that the coordination plan replaces it |
| 43 | An invariant register mapping each of the 15 invariants to an owner, test or review check |

Unresolved sections may be read for context but cannot be cited to justify scope, architecture or spend.

## 5. Consequences

- `SECTION_REGISTER.md` updated: **10 adopted, 67 unresolved** (was 6/71).
- §35 was previously marked adopted on the strength of "a repository exists"; this adjudication reverses that. A repository is not the repository structure the blueprint prescribes.
- The adopted set is now the governing software baseline. The unresolved set is the backlog for the next governance package.

## 6. Proposed decision — D-022

> Adjudicate §§31–43: adopt §31, §32, §33, §34, §39, §41, §42; leave §35, §36, §37, §38, §40, §43 unresolved. Adopted sections govern implementation. Unresolved sections cannot govern until their stated artefact exists. Follow-ups: `AGENTS.md` + DoD, repository-layout decision, sequence reconciliation, invariant register, development-loop decision.

## 7. Not claimed

- No claim that the adopted sections are fully implemented across all domains.
- No claim that the ontology is complete or that code conforms to it.
- No claim that the two services are correctly bounded; only that the boundary rule is the one being followed.

**Status: Accepted 2026-11-30 (D-022).** Adopted sections govern implementation; unresolved sections remain non-governing.

**Update 2026-11-30:** §36 and §37 have since acquired artefacts (`AGENTS.md`, `DEFINITION_OF_DONE.md`, CI workflow); D-023 adopted them. §43 has an invariants register; D-024 adopted it. §35 has ADR-016 accepting the current layout with named deviations; D-025 adopted it. §38 and §40 have reconciled sequence and loop documents; D-026 adopted them on 2026-11-30. The table above records the original §§31–43 adjudication.
