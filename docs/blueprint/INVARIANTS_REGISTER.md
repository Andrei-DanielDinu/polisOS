# Invariants Register — Blueprint §43

| Field | Value |
|---|---|
| Status | **Adopted — D-024 accepted 2026-11-30; enforcement incomplete** |
| Owner | Project owner (political invariants), architecture/security reviewers (technical invariants) |
| Date | 2026-11-30 |
| Authority | Blueprint §43; D-024; `AGENTS.md`; `DEFINITION_OF_DONE.md` |
| Rule | Every change must state its effect on these invariants. A gap is tracked, not waived. |

## 1. How to read this register

**Enforced** — a mechanism exists and is tested or checked automatically.
**Partial** — a policy, model or review step exists, but no test or automation proves it.
**Not implemented** — only blueprint prose exists.

No invariant is fully enforced today. That is the finding, not a reason to lower the bar.

## 2. Register

| # | Invariant | Operational meaning | Owner | Enforcement point | Evidence | Status | Next step |
|---|---|---|---|---|---|---|---|
| 1 | Human rights | No feature may create a rights violation; rights impact must be stated | Project owner | DoD item 16 review | `docs/security/README.md`; `docs/ontology/README.md` privacy invariants | Partial | Add a rights-impact line to every PR template |
| 2 | Due process | Decisions affecting a person have notice, review and a reasoned outcome | Service owners | Model + review | `Appeal` (`problem-api`), `ProjectAppeal` (`project-api`) | Partial | Add tests for appeal state transitions and timelines |
| 3 | Privacy | Data minimisation, purpose limitation, no compulsory life dossier | Data steward | Review + schema | Ontology privacy column; security README | Partial | Add a data-minimisation checklist to the DoD |
| 4 | Democratic legitimacy | Binding decisions trace to an authorised human process | Project owner | Governance design | Blueprint §§27, 50 only | **Not implemented** | Design decision record before any binding feature |
| 5 | Separation of powers | Proposer, approver and auditor are distinct roles | Project owner | Governance design | Blueprint only | **Not implemented** | Model role separation in the first governance service |
| 6 | Institutional accountability | Every mandate has a source, scope, owner and review path | Project owner | Ontology + review | `Mandate` entity in `docs/ontology/README.md`; no service | **Not implemented** | Build mandate verification before institution features |
| 7 | Auditability | Material actions leave an immutable, exportable record | Service owners | Outbox + decision records | `OutboxEvent`, `ProcessedEvent`, ADRs, decision register | Partial | Add audit export and retention policy |
| 8 | Data provenance | Every evidence item has source, method, time and uncertainty | Domain owners | Contract + ontology | `Evidence` model; `EvidenceItem` ontology | Partial | Enforce provenance fields in the evidence contract |
| 9 | Reversibility | Changes have a rollback path where technically possible | Change authors | DoD review | `DEFINITION_OF_DONE.md` §6; D-019 | Partial | Add rollback verification to release checks |
| 10 | Human appeal | A person can contest an automated or administrative outcome | Service owners | Model + review | `Appeal`, `ProjectAppeal` | Partial | Define independence and response-time requirements |
| 11 | Security | Authn/authz, least privilege, no unauthenticated writes | Security reviewer | ADR + review | ADR-010; `docs/security/README.md` | Partial | Add dependency and secret scans to CI |
| 12 | Scientific honesty | Facts, assumptions and proposals are labelled; no invented numbers | All authors | Review + claim grades | D-021 claim ledger; source ledger; assumptions register | Partial | Reject PRs without evidence labels in the DoD column |
| 13 | Explicit uncertainty | Uncertainty is represented, not hidden behind point estimates | Model owners | Schema + review | Assumption IDs; ontology uncertainty fields | Partial | Add uncertainty fields to every indicator schema |
| 14 | No hidden political authority in software | Software cannot create or conceal authority | Project owner | AGENTS §5 + review | `AGENTS.md`; blueprint §53 | Partial | Add an authority-impact question to the DoD |
| 15 | No autonomous AI sovereignty | Agents cannot grant themselves permissions or bind people | Project owner | AGENTS §5 + review | `AGENTS.md`; D-021 | Partial | Enforce tool-permission scopes in agent harness config |

## 3. Summary

| Status | Count |
|---|---|
| Enforced | **0** |
| Partial | **12** |
| Not implemented | **3** (democratic legitimacy, separation of powers, institutional accountability) |

## 4. Adoption condition

§43 is adopted as a **governing requirement** because this register and DoD item 16 now force every change to address it. Adoption does not mean the system preserves the invariants today; the table shows it does not.

The three not-implemented invariants block any feature that makes binding decisions, allocates authority, or claims institutional accountability. Until they are implemented, such features remain out of scope.

## 5. Review

- Re-run this register at every release and after any governance feature.
- Moving a row to **Enforced** requires a test or automated check, not a document.
- Removing or weakening an invariant requires a decision-register entry and owner acceptance.
