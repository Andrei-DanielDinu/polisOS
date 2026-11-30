# Definition of Done

**Authority:** Blueprint v0.7 §37 (adopted), AGENTS.md, D-023.
**Rule:** A change is complete only when every applicable item below has evidence. "It compiles" is not done.

## 1. Checklist

Copy this into the pull request description and fill the evidence column. Mark `n/a` only with a one-line reason.

| # | Item | Evidence required |
|---|---|---|
| 1 | Requirement defined | Link to requirement ID (`docs/programme/REQUIREMENTS_TRACEABILITY.md`) or decision entry |
| 2 | Domain / bounded context identified | Named service or domain, and its owner |
| 3 | Inputs defined | Contract, schema or function signature |
| 4 | Outputs defined | Contract, schema or function signature |
| 5 | State transitions defined | Diagram, table or code path |
| 6 | Rules defined | Policy/rule reference, not prose only |
| 7 | Failure modes defined | Error table or tests for each failure |
| 8 | Security requirements defined | Threat/control note; no new unauthenticated write path |
| 9 | Privacy requirements defined | Data minimisation note; personal data justified or absent |
| 10 | API/event contract defined | Versioned schema in `packages/contracts/` or OpenAPI |
| 11 | Tests written | New/updated tests; command and result |
| 12 | Metrics defined | Named metric or explicit "not applicable, reason" |
| 13 | Documentation updated | Path changed, or "no doc impact" with reason |
| 14 | Audit requirements defined | Event/audit record, or explicit "no audit impact" |
| 15 | Operational requirements defined | Health check, logs, rollback note |
| 16 | Invariant impact assessed | Link to affected `docs/blueprint/INVARIANTS_REGISTER.md` rows, or "no impact" with reason |

## 2. Evidence standard

- **Tests:** paste the command and the pass/fail count. A test that was not run is not evidence.
- **Contracts:** link the schema file and its version.
- **Decisions:** link the decision-register row or ADR.
- **Numbers:** link the source-ledger ID or assumption ID. No unsourced figures.
- **Claims:** label fact / assumption / proposal. Model output is not feasibility evidence (D-021).

## 3. Exceptions

| Change type | Reduced checklist |
|---|---|
| Documentation only | Items 1, 2, 13, 14; no tests required unless code examples change |
| Throwaway spike | Items 1, 2, 13; must state "spike, not for merge" and stay out of `main` |
| Emergency fix | Items 7, 8, 11, 15; remaining items within two working days, recorded in the PR |

An exception is recorded in the PR, not assumed.

## 4. Review gate

- One reviewer who did not author the change.
- Reviewer checks the evidence column, not just the diff.
- Changes to adopted blueprint sections, authority, scope or spend need the project owner.
- A PR may be merged with failing non-blocking checks only if the failure is named, owned and ticketed.

## 5. Automation floor

`.github/workflows/ci.yml` currently enforces:

- simulation tests (`python -m unittest discover -s tests -v`);
- presence of `AGENTS.md`, `DEFINITION_OF_DONE.md`, the status brief and the section register.

CI does **not** yet run service tests, contract compatibility checks or privacy scans. Until it does, review carries those items. The floor is not the definition.

## 6. Rollback

Every package states how to reverse it: revert the commit, disable the flag, or restore the previous contract version. A change with no rollback path is not done.
