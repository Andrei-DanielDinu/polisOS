# ADR-015: Canonical Blueprint Designation and Section-Level Governance

| Field    | Value |
|----------|-------|
| Status   | **Accepted** |
| Date     | 2026-11-30 |
| Deciders | Project owner; agent-council review (DeepSeek V4 Pro, Claude Opus 4.6, Claude Sonnet 4.6, GPT-OSS 120B) |

## Context

The PolisOS repository is governed by two blueprint documents authored outside the repo:

- **CLAUDE.md v0.1** — 2,187 lines. The original architectural blueprint.
- **CLAUDE-1.md v0.7** — 3,056 lines across 74 sections. Its own merge note (Section 0.1 and Section 74) claims it reconciles and supersedes v0.1.

Neither document is committed to the repository. No prior decision record establishes which blueprint governs development. Both have been referenced informally during work on the existing codebase: `apps/web` (React/Vite), `services/problem-api` and `services/project-api` (Fastify/Prisma), `packages/contracts`, `docs/` (54 chapters), and the compose stack (Postgres, Kafka, Keycloak).

The repo already contains a working MVP (untested). Section 74 of v0.7 addresses this directly: audit-and-extract, not rewrite.

Coordination artefacts exist at `docs/status/PROJECT_STATUS_BRIEF.md` and `docs/programme/COORDINATION_PLAN.md`, but these reference blueprint content without resolving which version is authoritative. MVP-level and table-level audits against v0.7 remain incomplete.

The ambiguity blocks every contributor picking up new work or modifying existing code.

## Decision

1. **v0.7 (CLAUDE-1.md) is the canonical blueprint for all new Task A and Task B work.** New features, services, contracts, and documentation must conform to v0.7 where it provides applicable guidance.

2. **v0.1 (CLAUDE.md) is historical reference only.** Where v0.1 and v0.7 conflict, v0.7 governs.

3. **Section 74 of v0.7 governs the existing MVP.** The running code is not rewritten to match v0.7. It is audited and incrementally aligned per the audit-and-extract method.

## Section-level classification

v0.7 contains 74 sections. Not all are equally actionable or resolved. Each section is classified into one of three buckets:

| Bucket | Definition | Rule |
|---|---|---|
| **Adopted** | The section actively governs. | A section is adopted only when a corresponding artefact exists in the repo (schema, service, contract, doc chapter) **or** an explicit v0.7 section directly supersedes a v0.1 section with no open conflict. |
| **Superseded** | A v0.1 directive replaced by v0.7. | The v0.1 content is retained for historical reference but carries no authority. |
| **Unresolved** | Applicability not yet determined. | No matching artefact exists, or the section introduces requirements not yet evaluated against the codebase. Explicit resolution is required before work proceeds under it. |

The default for any unclassified section is **unresolved**. Contributors must not treat unresolved sections as adopted.

## Consequences

**Positive**

- Removes ambiguity about which document governs new work.
- Preserves the running MVP and avoids a speculative rewrite.
- The three-bucket rule prevents premature adoption of sections that may not fit the current codebase.
- Creates a traceable register of what is and is not resolved.

**Negative**

- Classification of all 74 sections is incomplete; some remain in limbo until the register is populated.
- Contributors must check the register before touching unresolved areas.
- v0.7 is still external, so the canonical source is not yet versioned with the code.

## Follow-up actions

| # | Action | Owner | Target |
|---|---|---|---|
| 1 | Commit the blueprint into the repository: v0.7 under `docs/blueprint/`, v0.1 under `docs/blueprint/archive/`. | Hermes / project owner | Before Task B numbers |
| 2 | Create `docs/blueprint/SECTION_REGISTER.md` listing all 74 sections with bucket classification; unresolved by default. | DeepSeek V4 Pro | Before Task B numbers |
| 3 | Audit the MVP (`apps/web`, both services, contracts, compose) against Section 74 and record gaps in the status brief. | Claude Sonnet 4.6 | Within Task A |

## Alternatives considered

**Keep v0.1 as canonical** — rejected. v0.1 predates significant architectural decisions in v0.7, and v0.7's merge note explicitly reconciles and supersedes it.

**Treat both blueprints as equally authoritative** — rejected. They conflict in multiple areas; dual authority forces per-decision arbitration with no tiebreaker, which is the problem this ADR resolves.

**Rewrite the MVP to match v0.7 from scratch** — rejected. Section 74 prescribes audit-and-extract over rewrite; a rewrite discards working code (currently untested) and adds regression risk without architectural gain.
