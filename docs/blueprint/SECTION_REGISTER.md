# Blueprint Section Register

| Field | Value |
|---|---|
| Status | **Accepted — §§31–43 adjudicated 2026-11-30** |
| Owner | DeepSeek V4 Pro |
| Date | 2026-11-30 |
| Authority | ADR-015 (`docs/technology/decisions/ADR-015-blueprint-reconciliation/`) |
| Scope | Every numbered section of v0.7 (0–74) and every section of v0.1 (32) |
| Default | **Unresolved** — an unclassified or unresolved section cannot govern work |

This register implements ADR-015 follow-up 2. It records what each blueprint section governs **today**, not what it aspires to govern. Adoption requires a matching artefact in the repository; aspiration is not evidence.

## 1. Buckets

| Bucket | Meaning |
|---|---|
| **Adopted** | A matching repo artefact exists, or v0.7 explicitly supersedes v0.1 with no open conflict. |
| **Superseded** | v0.1 content replaced by v0.7; retained for history, carries no authority. |
| **Unresolved** | Applicability not determined, or no artefact exists. Cannot govern work. |

## 2. v0.7 sections

| § | Section | Bucket | Evidence / reason |
|---|---|---|---|
| 0 | What This Repository Is | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 0.1 | Merge Revision Note & Open Decisions (v0.7) | **Adopted** | ADR-015 designates v0.7 canonical; merge note is the basis of the decision. |
| 0.2 | Agent Quickstart (Cold-Start Checklist) | **Adopted** | `docs/status/PROJECT_STATUS_BRIEF.md` and `docs/programme/COORDINATION_PLAN.md` provide the cold-start checklist. |
| 1 | System Philosophy | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 2 | The System as a Control Loop | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 3 | System Boundary | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 4 | Top‑Level Domains | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 5 | The Atomic Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 6 | Input → Process → Output Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 7 | State Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 8 | Policy Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 9 | Institutional Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 10 | Public Institution Performance | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 11 | Economic System | **Unresolved** | D-03/D-04 simulation is research, not an implementation of the economic system. |
| 12 | Capital Ownership | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 13 | Labour System | **Unresolved** | B-05 supplies a labour taxonomy and schema stub; no operational labour system. |
| 14 | Bureaucracy Engine | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 15 | Supply Chain Graph | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 16 | Infrastructure Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 17 | Energy Model | **Unresolved** | B-04 supplies an energy baseline only. |
| 18 | Environmental Constraint Engine | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 19 | Citizen Wellbeing Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 20 | Time as a First‑Class Resource | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 21 | AI Agent Architecture | **Unresolved** | Agent scripts live outside the repo; no agent architecture implemented. |
| 22 | Agent Contract | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 23 | Transparency Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 24 | Security Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 25 | Failure Philosophy | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 26 | Anti‑Concentration Architecture | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 27 | Democratic Decision Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 28 | Policy Evaluation | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 29 | Scientific Epistemology | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 30 | Continuous Improvement | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 31 | Software Architecture Principle | **Adopted** | `docs/architecture/README.md` mandates independently deployable domain services; four services exist (problem, project, institution, process). Gap: 4 of 20 domains built; §54 reconciliation pending. |
| 32 | Domain Communication | **Adopted** | `docs/architecture/README.md` boundary rules plus versioned contracts; no direct cross-service database writes. Gap: command/query separation not formalised. |
| 33 | Event Model | **Adopted** | `packages/contracts/src/*.schema.json` and the problem-api outbox dispatcher implement versioned facts (ADR-005). Gap: only problem/project events; no schema registry. |
| 34 | Data Architecture | **Adopted** | `docs/ontology/README.md` defines 22 entities; all 22 plus Asset, Location, Process and Metric have v1 JSON Schemas in `packages/contracts/ontology/`. Gap: code conformity unaudited; 12 operating-picture entities remain proposals. |
| 35 | Repository Structure | **Adopted** | ADR-016 accepts the current layout with named deviations and a path mapping; §35's intent governs, its literal tree does not. Gap: no `LICENSE`; problem/project services lack tests. |
| 36 | Agent Development Rules | **Adopted** | `AGENTS.md` encodes the 21 rules and the review workflow. Gap: enforcement is review plus a file guard, not per-rule tests. |
| 37 | Definition of Done | **Adopted** | `DEFINITION_OF_DONE.md` checklist and `.github/workflows/ci.yml` simulation + governance jobs. Gap: service tests and contract checks remain manual. |
| 38 | Development Sequence | **Adopted** | `docs/programme/DEVELOPMENT_SEQUENCE.md` reconciles the ten phases with the MVP under §74 and states the current position. Gap: capability order only; no calendar or staffing. |
| 39 | Atomic Decomposition Rule | **Adopted** | `COORDINATION_PLAN.md` atomic backlog and D-019 package branches enforce decomposition with acceptance criteria. |
| 40 | The System Development Algorithm | **Adopted** | `docs/programme/DEVELOPMENT_LOOP.md` maps every loop step to an artefact (DoD, contracts, tests, decisions). Gap: review-enforced, not automated. |
| 41 | Technology Selection Rule | **Adopted** | ADR-001…ADR-014 record requirement, options and tradeoffs for runtime, events, data, contracts, security and build. |
| 42 | Microservice Rule | **Adopted** | `docs/architecture/README.md`, two Fastify/Prisma services and shared contracts implement the rule; split rationale is implicit, not recorded. |
| 43 | Non-Negotiable Invariants | **Adopted** | `docs/blueprint/INVARIANTS_REGISTER.md` maps all 15 invariants to owner and enforcement; DoD item 16 requires an impact statement. Gap: 0 enforced, 12 partial, 3 not implemented. |
| 44 | Project North Star | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 45 | First Engineering Deliverable | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 46 | Guiding Principle | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 47 | Immediate Next Step: The Core Ontology | **Unresolved** | No ontology artefact. |
| 48 | Economic System Design – Explicit Mechanisms | **Unresolved** | D-03 models mechanisms synthetically; not a blueprint implementation. |
| 49 | Political Structure and Official Accountability | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 50 | Online Voting and Democratic Participation | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 51 | Basic Services – Education and Healthcare | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 52 | Environmental–Industrial Balance | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 53 | Empowerment and Anti‑Authoritarian Safeguards | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 54 | Microservices‑First Architecture (Reinforced) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 55 | AI Code Generation and Expansion | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 56 | Vision for the Final System | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 57 | Split‑Plane Architecture (Anti‑Fragility & Local Autonomy) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 58 | Self‑Sovereign Identity (SSI) & Zero‑Knowledge Verification | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 59 | Distributed Transactions — Saga Pattern & Eventual Consistency | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 60 | Edge AI & Algorithmic Pluralism | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 61 | Computational Law & Jurisprudence Engine | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 62 | Fiscal, Monetary, and Public Finance Engine | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 63 | Epistemic Commons & Information Integrity | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 64 | Emergency State & Continuity of Government (CoG) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 65 | Meta-Governance & Repository Constitution | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 66 | Adoption Path & Political Transition | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 67 | Funding & Resource Model | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 68 | Legacy Integration | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 69 | International Interoperability | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 70 | Public Adoption Strategy | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 71 | Continuous Adversarial Resilience (Red Teaming) (NEW in v0.6) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 72 | Differential Privacy & Synthetic Data for Simulation (NEW in v0.6) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 73 | Compute & Infrastructure Governance (NEW in v0.6) | **Unresolved** | No matching artefact; not evaluated against the codebase. |
| 74 | Reconciling Prior Implementation Work | **Adopted** | `docs/programme/MVP_AUDIT.md` applies audit-and-extract to the existing MVP. |

**Counts:** 77 entries (0, 0.1, 0.2, 1–74) — **16 adopted**, **61 unresolved**. All §§31–43 are now adopted; §38/§40 via D-026. The remaining unresolved sections are outside the software/governance block. §38.1 is treated as a subsection of §38; the unnumbered closing sections are excluded.

## 3. v0.1 sections

All 32 v0.1 sections are **Superseded** by ADR-015. The archived copy is historical reference only; none of these sections may be cited as governing.

| § | v0.1 section | Bucket |
|---|---|---|
| 1 | 0. What This Repository Is | **Superseded** |
| 2 | 1.1 Core principle | **Superseded** |
| 3 | 1.2 Primary objective | **Superseded** |
| 4 | 1.3 Secondary objectives | **Superseded** |
| 5 | D01 — Identity & Access | **Superseded** |
| 6 | D02 — Institutions | **Superseded** |
| 7 | D03 — Governance | **Superseded** |
| 8 | D04 — Economy | **Superseded** |
| 9 | D05 — Public Services | **Superseded** |
| 10 | D06 — Infrastructure | **Superseded** |
| 11 | D07 — Supply Chains | **Superseded** |
| 12 | D08 — Environment | **Superseded** |
| 13 | D09 — Human Development | **Superseded** |
| 14 | D10 — Data & Knowledge | **Superseded** |
| 15 | D11 — AI & Decision Support | **Superseded** |
| 16 | D12 — Measurement & Evaluation | **Superseded** |
| 17 | D13 — Transparency & Audit | **Superseded** |
| 18 | D14 — Process & Bureaucracy | **Superseded** |
| 19 | D15 — Simulation / Digital Twin | **Superseded** |
| 20 | D16 — Citizen Interface | **Superseded** |
| 21 | Starting a company | **Superseded** |
| 22 | Phase 0 — Ontology | **Superseded** |
| 23 | Phase 1 — Institution Registry | **Superseded** |
| 24 | Phase 2 — Process Registry | **Superseded** |
| 25 | Phase 3 — Public Transparency | **Superseded** |
| 26 | Phase 4 — Citizen Interface | **Superseded** |
| 27 | Phase 5 — Economic Graph | **Superseded** |
| 28 | Phase 6 — Measurement | **Superseded** |
| 29 | Phase 7 — AI | **Superseded** |
| 30 | Phase 8 — Simulation | **Superseded** |
| 31 | Phase 9 — Digital Twin | **Superseded** |
| 32 | Phase 10 — Real-world pilots | **Superseded** |

## 4. Resolution protocol

1. To adopt a section, add a row-level evidence link to a merged artefact and change the bucket in a PR reviewed by the decision owner.
2. To resolve a v0.1 section, record the v0.7 section that replaces it; do not edit the archived text.
3. Unresolved sections may be read for context but cannot be used to justify scope, architecture or spend.
4. New blueprint edits require an ADR or a decision-register entry naming the section (blueprint README rule 2).

## 5. Priority for resolution

1. §§35–38, 40, 43 (remaining software gaps) — each needs an artefact, not a review.
2. §§11–19 (economy, labour, energy, environment, wellbeing) — they gate Task B/C calibration.
3. §§48–74 (mechanisms, institutions, transition) — they gate any pilot design.
4. Front matter (0–10) — already cited; adjudicate after the operational sections.

## 6. Open follow-ups

- MVP audit cross-references per adopted section (§74 has the audit; §31/§42 need per-section links).
- §§31–43 adjudicated 2026-11-30 (7 adopted, 6 unresolved); D-022 awaits owner acceptance.
- Next artefacts: `AGENTS.md`, definition of done, repository-layout decision, invariant register.
- Re-run this register after B-06 calibration, when evidence may change several buckets.

**Status: Draft.** §§31–43 are adjudicated; D-022 is pending. Task A follow-up 2 is complete; full adjudication is not.