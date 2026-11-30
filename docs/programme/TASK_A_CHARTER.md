# PolisOS Task A Charter

| Field | Value |
|---|---|
| Status | **Accepted — 2026-11-30** |
| Owner | PolisOS project owner |
| Date | 2026-11-30 |
| Governing references | ADR-015 (blueprint reconciliation), `docs/status/PROJECT_STATUS_BRIEF.md`, `docs/programme/COORDINATION_PLAN.md` |
| Review | After BP-01 follow-ups (blueprint copy, section register) |

## 1. Purpose and mission

PolisOS is a proposed open-source civic coordination platform for Romania. It helps people turn public problems into evidence, options, scoped projects and accountable delivery, while lawful human institutions retain authority. The long-term directive is to evolve it into an evidence-driven socioeconomic operating system, validated first on a community of approximately 150 people and scaled only when the evidence justifies it.

Task A establishes the project baseline: what the programme is, what it will and will not do, who decides, what is assumed, what is unresolved, and what risks are accepted. It produces documents, not software.

## 2. Scope

**In scope**

- Project charter, scope and boundaries.
- Initial functional and non-functional requirements at programme level.
- Assumptions, decisions, unresolved-questions and risk registers, seeded from the blueprint, the existing MVP and the 2026-11-30 directive.
- Requirements traceability from directive Tasks A–G to artefacts.
- An MVP audit against blueprint Section 74 (what exists, what is undocumented, what is claimed but not built).
- A source ledger capable of carrying Task B evidence.

**Out of scope for Task A**

- The 150-person feasibility study and its numbers (Task B).
- Economic-model selection or simulation code (Tasks C–D).
- New product features, UI work or service implementations.
- Rewriting the MVP, the documentation set or either blueprint.
- Any claim of legal authority, adoption, or production readiness.

## 3. Stakeholders and authority

- **Project owner** — final decision-maker for scope, priorities and acceptance.
- **Agent council** — drafting, research, review and implementation capacity under the coordination plan; no decision authority.
- **Future participants and affected people** — not consulted in Task A; their rights, consent and appeal paths are design constraints, not optional features.
- **Lawful institutions** — retain all public authority. Software output is advisory unless a human institution explicitly authorizes an action.

No artefact in Task A grants authority to software, agents, or the project owner over any person.

## 4. Objectives

1. Make the programme auditable: every material claim traceable to a source, an assumption, or an explicit design decision.
2. Remove the blueprint ambiguity that blocks new work (ADR-015).
3. Record what the existing MVP actually does before extending it.
4. Define checkable acceptance for each Task A artefact.
5. Leave a backlog in which every item is one reviewable commit.

No quantitative threshold is set in this charter; thresholds belong to the artefacts that can justify them.

## 5. Deliverables

| # | Artefact | Acceptance |
|---|---|---|
| A1 | Task A charter and scope (this document) | In/out scope explicit; authority stated; no unsourced numeric claim |
| A2 | Assumptions register | Each row has statement, evidence label, source or "unverified", owner |
| A3 | Decisions register | Each decision has date, owner, alternatives, reversibility |
| A4 | Unresolved-questions register | Each question has impact, blocking scope, owner, target |
| A5 | Risk register | Each risk has trigger, impact, mitigation, owner; no invented probabilities |
| A6 | Requirements and traceability | Every directive task A–G maps to at least one requirement with verification |
| A7 | MVP audit note | Maps code, contracts and docs to blueprint claims; flags undocumented or unimplemented items |

## 6. Success criteria

- All seven deliverables exist in git, each linked from the documentation index.
- Every assumption, decision, question and risk has an owner and a status label.
- The MVP audit names concrete paths and separates "implemented", "specified only" and "missing".
- No document claims an implementation that the repository does not contain.
- The next task (Task B frame) can start without reopening Task A questions.

## 7. Non-goals

- Winning a political argument or promoting an economic ideology.
- Producing a complete national blueprint.
- Demonstrating AI capability for its own sake.
- Building a simulation before its data and assumptions exist.
- Treating the existing MVP as validated because it runs.

## 8. Dependencies and blockers

- Blueprint is committed (`docs/blueprint/`); section register populated (14 adopted, 63 unresolved); §§31–43 adjudication accepted (D-022); §35 layout accepted (D-025); §36–§37 adopted (D-023); §43 adopted (D-024).
- Section register is not fully adjudicated; unresolved sections cannot govern work.
- Claude Code and Codex unavailable (billing/usage limits); Qwen is chat-only.
- Task B evidence requires a source ledger before any number is drafted — ledger exists and is in use.

## 9. Review

Accepted by the project owner on 2026-11-30. Task A closes; the branch merges to `main` per D-019. Agents may propose changes but cannot reopen or alter the accepted scope without a new decision.
