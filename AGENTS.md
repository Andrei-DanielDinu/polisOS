# AGENTS.md — Working Rules for This Repository

**Audience:** AI agents and humans making changes to PolisOS.
**Authority:** Blueprint v0.7 §36 (adopted), ADR-015, D-019, D-021, D-022.
**Status:** Active on merge; changes require a decision-register entry.

If a rule here conflicts with the blueprint, the adopted blueprint section wins. If it conflicts with a decision register entry, the decision wins. Stop and record the conflict rather than guessing.

## 1. Read before changing anything

1. `docs/status/PROJECT_STATUS_BRIEF.md` — current state and known gaps.
2. `docs/blueprint/SECTION_REGISTER.md` — which blueprint sections govern. **Unresolved sections cannot justify scope, architecture or spend.**
3. `docs/blueprint/BLUEPRINT-v0.7.md` — the section you are working under.
4. `docs/ontology/README.md` — canonical entities and their owners.
5. The relevant ADR under `docs/technology/decisions/`.
6. `docs/programme/DECISIONS_REGISTER.md` and `ASSUMPTIONS_REGISTER.md` for prior decisions and labels.

## 2. Requirements honesty

- **Never invent domain requirements.** If the blueprint, a decision, or the owner has not stated it, it is a proposal, not a requirement.
- Label every material statement as **fact**, **assumption**, or **proposed design**. Facts need a source or artefact link.
- Never invent numbers, coverage figures, costs or dates. Use a source-ledger ID or an explicit assumption ID.
- Distinguish specification from implementation. A document that describes a system is not evidence that the system exists.
- When requirements conflict, stop and document the conflict in the risk register. Do not pick a side silently.

## 3. Architecture boundaries

- Identify the bounded context before changing code. One domain owns each authoritative record.
- Do not add a shared writable database, hidden global state, or direct cross-service table access.
- Cross-domain communication uses versioned contracts, commands, queries or events.
- Do not split a service merely to increase the service count; state the reason (scaling, ownership, security, lifecycle, failure isolation).
- New entities must map to `docs/ontology/README.md` or extend it explicitly.
- Do not introduce technology because it is fashionable. Record requirement → constraints → options → tradeoff → decision (ADR).

## 4. Change discipline

- Work in atomic packages: one capability per branch and commit, with a rollback note (D-019).
- No bulk rewrites, mass reformatting, or unrelated cleanup in the same change.
- Preserve backward compatibility where possible; when breaking it, record the migration path.
- Update specifications and contracts when behaviour changes.
- Add tests for new behaviour. A change without a test needs a stated reason.
- Preserve auditability: do not edit historical decision records; supersede them.

## 5. Security, privacy, authority

- Treat security and privacy as requirements, not afterthoughts.
- Minimise personal data; prefer aggregates and opaque identifiers. Never add a compulsory personal dossier.
- An AI agent may not grant itself permissions, authority, or scope. Software output is advisory unless a human institution authorises the action.
- Do not add autonomous AI sovereignty, hidden ranking, or automated individual sanctions.
- Keep human appeal and due process paths explicit.

## 6. Definition of done

A change is not done when it compiles. Use `DEFINITION_OF_DONE.md`; every checked item needs evidence (file, test, command output or link). CI is a floor, not the definition.

Before finishing, state the change's effect on `docs/blueprint/INVARIANTS_REGISTER.md`. "No impact" is a valid answer only with a reason.

## 7. Review and escalation

- Agents may draft, implement and review, but cannot accept their own governance decisions.
- The project owner accepts decisions that change scope, authority, adopted blueprint sections, or spend.
- If a task cannot meet the definition of done, report the gap; do not lower the bar silently.
- If a tool, credential or dependency is unavailable, say so and use a documented fallback; never fabricate output.

## 8. Repository map

| Path | Contents |
|---|---|
| `apps/web/` | Citizen interface (React/Vite) |
| `services/problem-api/` | Problem workflow service (Fastify/Prisma) |
| `services/project-api/` | Project workflow service (Fastify/Prisma) |
| `packages/contracts/` | Versioned event schemas and shared types |
| `simulation/` | Deterministic food/water/energy model and tests |
| `docs/blueprint/` | Canonical blueprint, section register, adjudications |
| `docs/programme/` | Registers, feasibility research, simulation reports |
| `docs/technology/decisions/` | ADRs |
| `docs/status/` | Cold-start project brief |

## 9. Enforcement

- PR checklist mirrors `DEFINITION_OF_DONE.md`.
- `.github/workflows/ci.yml` runs the simulation tests and a governance-file guard on every PR.
- CI does not replace review: service tests, contract checks and privacy review are manual until automated.
