# ADR-016: Repository Layout

| Field | Value |
|---|---|
| Status | **Proposed — D-025 awaiting owner acceptance** |
| Date | 2026-11-30 |
| Deciders | Project owner; architecture review |
| Supersedes | The literal directory prescription of blueprint §35 (not its intent) |
| Related | ADR-015, D-019, D-022, `docs/blueprint/SECTION_REGISTER.md` |

## Context

Blueprint §35 prescribes an initial repository with root `CLAUDE.md`, `AGENTS.md`, `LICENSE`, `docs/` subfolders, `specs/`, twenty `services/<domain>/` folders, `agents/`, root `tests/`, and `infrastructure/`.

The repository that actually exists is:

```
apps/web/                 React/Vite citizen interface
services/problem-api/     Fastify/Prisma problem workflow
services/project-api/     Fastify/Prisma project workflow
packages/contracts/       versioned event schemas
simulation/               deterministic food/water/energy model + tests
docs/                     blueprint, programme, architecture, ontology, ADRs
infra/                    local container environment
compose.yaml
AGENTS.md
DEFINITION_OF_DONE.md
README.md
```

Section §35 was first marked adopted because "a repository exists", then reversed in the §§31–43 adjudication because the prescribed structure is not followed. Leaving it unresolved blocks work that needs a stable layout rule.

## Decision

1. **The current top-level layout is canonical** until a later decision changes it:
   - `apps/<surface>/` — deployable user interfaces;
   - `services/<domain>-<capability>/` — services, one bounded context each;
   - `packages/<shared>/` — contracts and shared code;
   - `simulation/` — models and their tests;
   - `docs/` — blueprint, registers, research, ADRs;
   - `infra/` — local and deployment infrastructure.
2. **The following deviations from §35 are accepted:**
   - no root `specs/` — contracts live in `packages/contracts/` and ontology in `docs/ontology/`;
   - no root `agents/` — agent rules live in `AGENTS.md`; harnesses are external;
   - no root `tests/` — tests are colocated with the code they test;
   - no root `CLAUDE.md` — the governing blueprint is `docs/blueprint/BLUEPRINT-v0.7.md`;
   - `infra/` instead of `infrastructure/`;
   - three deployable units, not twenty domain services.
3. **Rules for new code:**
   - a new service becomes `services/<domain>/` and owns its data;
   - tests live beside the package they test (`simulation/tests/`, `services/*/src/*.test.ts` when added);
   - shared contracts go only in `packages/contracts/`;
   - do not create empty directories to imitate the blueprint;
   - a user-facing surface goes in `apps/`, not `services/`.
4. **§35 is adopted with these deviations.** Its intent — domain boundaries, owned data, discoverable specs — governs; its literal directory names do not.

## Mapping

| Blueprint §35 | Repository | Status |
|---|---|---|
| `CLAUDE.md` | `docs/blueprint/BLUEPRINT-v0.7.md` + `AGENTS.md` | Mapped |
| `docs/` | `docs/` | Mapped |
| `specs/` | `packages/contracts/` + `docs/ontology/` | Partial |
| `services/<20 domains>/` | `services/problem-api`, `services/project-api`, `apps/web` | Partial |
| `agents/` | `AGENTS.md` + external harnesses | Accepted deviation |
| `tests/` | Colocated tests (`simulation/tests/`; services none yet) | Partial |
| `infrastructure/` | `infra/` | Mapped |
| `LICENSE` | **absent** | **Gap** |

## Consequences

**Positive**
- No mass rename or empty scaffolding with no functional gain.
- Existing entry points and tooling keep working.
- New services still follow one predictable path.

**Negative**
- The repo does not match the blueprint's literal tree; readers must use this mapping.
- `specs/` and root `tests/` gaps mean discovery depends on docs and colocated tests.
- No `LICENSE` despite the open-source claim.

## Alternatives rejected

- **Full conformance:** move code, create twenty empty services — large churn, no behaviour change, high regression risk.
- **Dual layout:** keep both trees — guaranteed confusion about which is authoritative.
- **Leave §35 unresolved:** blocks layout-dependent work and invites ad-hoc decisions.

## Follow-ups

1. Choose and add a `LICENSE` (project-owner decision).
2. Add service tests before claiming service-level DoD compliance.
3. Revisit this ADR if the service count exceeds five, external contributors join, or deployment tooling requires the prescribed tree.
