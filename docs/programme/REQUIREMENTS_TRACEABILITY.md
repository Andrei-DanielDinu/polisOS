# PolisOS Requirements and Traceability

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek Flash (drafting), project owner (acceptance) |
| Date | 2026-11-30 |
| Scope | Programme-level requirements for directive Tasks A–G and the POLISOS-001…010 deliverables. System-level SRS remains future work. |
| Rule | A requirement is `Implemented` only when a linked artefact exists in git and its verification has been run. |

## 1. Verification methods

| Code | Method |
|---|---|
| D | Document review against a checklist |
| S | Source check: citation resolves, date/period recorded, label correct |
| T | Automated test or script (none exist yet) |
| R | Reproducible run with recorded configuration/seed |
| M | Manual walkthrough with recorded steps |
| L | Legal review by a qualified reviewer |

## 2. Task A requirements

| ID | Requirement | Source | Verification | Evidence | Status |
|---|---|---|---|---|---|
| REQ-A-01 | A project charter states purpose, scope, authority, objectives, deliverables, success criteria and non-goals. | Directive Task A | D | `docs/programme/TASK_A_CHARTER.md` | Implemented (Draft) |
| REQ-A-02 | Scope boundaries separate platform capability from public authority and list explicit non-goals. | Directive §3/§19 | D | Charter §2–3, §7 | Implemented (Draft) |
| REQ-A-03 | Programme requirements are identified, verifiable and traceable to directive tasks. | Directive Task A | D | This document | Implemented (Draft) |
| REQ-A-04 | An assumptions register labels every assumption and names an owner and review trigger. | Directive Task A | D | `docs/programme/ASSUMPTIONS_REGISTER.md` | Implemented (Draft) |
| REQ-A-05 | A decisions register records alternatives, reversibility and evidence for each decision. | Directive Task A | D | `docs/programme/DECISIONS_REGISTER.md` | Implemented (Draft) |
| REQ-A-06 | An unresolved-questions register names what each question blocks. | Directive Task A | D | `docs/programme/RISK_AND_QUESTIONS_REGISTER.md` §2 | Implemented (Draft) |
| REQ-A-07 | A risk register records trigger, impact, mitigation and owner without invented probabilities. | Directive Task A | D | `docs/programme/RISK_AND_QUESTIONS_REGISTER.md` §1 | Implemented (Draft) |
| REQ-A-08 | An MVP audit maps code, contracts and docs to blueprint claims and flags missing items. | ADR-015 §74 | D | Not yet produced | Planned |

## 3. Task B requirements (150-person feasibility)

| ID | Requirement | Source | Verification | Evidence | Status |
|---|---|---|---|---|---|
| REQ-B-01 | The reference community has one explicit geographic/environmental setting; a second is compared if feasibility materially differs. | Directive Task B; A-006 | D, S | Not yet produced | Planned |
| REQ-B-02 | Population, households, age structure, skills and education are estimated from cited sources or labelled assumptions. | Directive Task B | S, D | Not yet produced | Planned |
| REQ-B-03 | Land, food and water requirements are expressed as dimensional equations with source-status per parameter. | Directive Task B | S, D | Not yet produced | Planned |
| REQ-B-04 | Energy and housing demand/cost envelopes are sourced or labelled. | Directive Task B | S, D | Not yet produced | Planned |
| REQ-B-05 | Labour, services, skills, imports, exports, operating and capital costs are mapped with owners. | Directive Task B | D, S | Not yet produced | Planned |
| REQ-B-06 | Every activity is classified as locally feasible, resilient-but-dependent, or uneconomic locally, with a reason. | Directive Task B | D | Not yet produced | Planned |
| REQ-B-07 | No number enters Task B without a source-ledger entry or an explicit assumption label. | Directive §14; A-020 | S | Source ledger not yet created | Planned |

## 4. Tasks C–G requirements

| ID | Requirement | Source | Verification | Evidence | Status |
|---|---|---|---|---|---|
| REQ-C-01 | At least three economic arrangements are compared on ownership, allocation, incentives, risk and administration. | Directive Task C | D | Not yet produced | Planned |
| REQ-C-02 | Evaluation criteria are pre-registered before comparison; weights are explicit. | U-02 | D | Not yet produced | Planned |
| REQ-D-01 | A reproducible baseline simulation of the community exists with recorded configuration and seed. | Directive Task D | R, T | Not yet produced | Planned |
| REQ-D-02 | Alternative coordination scenarios run on the same baseline without changing unrelated parameters. | Directive Task D | R, T | Not yet produced | Planned |
| REQ-D-03 | Model outputs are validated against a held-out period or independent scenarios; limitations are published. | Directive §7.5 | R, D | Not yet produced | Planned |
| REQ-E-01 | The MVP architecture separates what is implementable now from what requires research. | Directive Task E | D | Not yet produced | Planned |
| REQ-E-02 | The MVP remains useful with all AI components switched off. | Directive §3 | M | Not demonstrated | Planned |
| REQ-F-01 | The staged roadmap defines new capabilities, institutions, mechanisms, risks and validation gates per scale. | Directive Task F | D | Partial in `docs/roadmap/README.md`; programme-scale stages missing | Partial |
| REQ-F-02 | Each stage has explicit criteria for proceeding to the next scale. | Directive Task F | D | Exit conditions exist for platform stages, not programme stages | Partial |
| REQ-G-01 | A first review answers the ten questions in directive Task G with evidence and named unknowns. | Directive Task G | D | Not yet produced | Planned |

## 5. Non-functional requirements

| ID | Requirement | Verification | Evidence | Status |
|---|---|---|---|---|
| NFR-01 | Every material claim carries an evidence label (fact / strong evidence / hypothesis / design assumption / speculation). | D | Registers and charter use labels; not yet universal | Partial |
| NFR-02 | Software never asserts legal or democratic authority; decisions record a human authorizer. | D | Policy stated in charter; no decision-object schema yet | Partial |
| NFR-03 | Each work package is one atomic commit with acceptance and rollback. | Git review | D-016; commits to date comply | Implemented (process) |
| NFR-04 | Citizen-level data is opt-in, purpose-limited and aggregated before publication. | D, L | Design stated; no DPIA yet | Partial |
| NFR-05 | Simulations are reproducible from recorded configuration, data versions and seeds. | R | No simulation engine yet | Planned |
| NFR-06 | Romanian and EU legal review precedes any real-world pilot or public claim. | L | A-021 records the constraint; review not performed | Planned |
| NFR-07 | Public interfaces meet an accessibility baseline before Stage 1 release. | M | U-08 unresolved | Planned |

## 6. POLISOS-001…010 coverage

| Deliverable | Covered by | Status |
|---|---|---|
| POLISOS-001 Charter & requirements | REQ-A-01…A-03 | Draft complete; SRS missing |
| POLISOS-002 Domain model | `docs/ontology/README.md`; existing Prisma schema | Specified; not audited |
| POLISOS-003 Governance & authority | `docs/governance/README.md`; charter §3 | Specified; no decision-object schema |
| POLISOS-004 Comparative economics | REQ-C-01/02 | Not started |
| POLISOS-005 Community MVP feasibility | REQ-B-01…B-07 | Not started |
| POLISOS-006 Simulation & data strategy | REQ-D-01…D-03; SRC-01 | Not started |
| POLISOS-007 Technical architecture | ADR-001…015; architecture chapter | Partial; programme-scale architecture missing |
| POLISOS-008 MVP implementation plan | REQ-E-01/02 | Not started |
| POLISOS-009 Testing & evaluation | NFR-05; no test suite | Missing |
| POLISOS-010 CI/CD & continuous improvement | No pipeline | Missing |

## 7. Gaps exposed by this trace

1. **No system-level SRS.** The 54 doc chapters are specifications per domain, but there is no consolidated functional/non-functional requirement set for the first workflow.
2. **No tests or CI.** REQ-D and NFR-05 cannot be verified; POLISOS-009/010 have no owner.
3. **No decision-object schema.** NFR-02 is policy, not an enforceable structure.
4. **Programme-scale roadmap missing.** REQ-F only covers platform stages (0–7), not community → global stages.
5. **Blueprint external.** Requirements cite sections of a document contributors cannot open from the repo (U-04).

## 8. Change control

New requirements get the next free ID in their family and a row here. A requirement may move to `Implemented` only with a link to the artefact and the verification performed. Requirements are reviewed with the assumptions register at each Task A merge.
