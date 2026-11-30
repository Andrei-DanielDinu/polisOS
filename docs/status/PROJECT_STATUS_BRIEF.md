# PolisOS — Project Status Brief

**Purpose:** cold-start context for every agent joining the PolisOS programme. Read this before proposing or changing anything.
**As of:** 2026-11-30
**Repository:** `C:\Users\User\Desktop\PolisOS\repo` · remote `github.com/Andrei-DanielDinu/polisOS` · branch `codex/national-operating-picture-v1` · worktree clean · 39 commits, latest `8b2b6cd` (D-05).

---

## 1. What the project is

PolisOS is a proposed open-source civic coordination platform for Romania, designed as a system of civic and public-service systems rather than a ticket queue. The first workflow is citizen-led **problem → evidence → options → project → delivery**, nationally accessible and voluntary, with lawful human institutions retaining authority. Software may observe, explain, coordinate and track; it may not grant itself legal power.

Long-term directive (2026-11-30): evolve toward a socioeconomic operating system validated first on a ~150-person community, then village → city → region → country → continent → global. The immediate work is **Task A (project baseline)** and **Task B (150-person feasibility)**, not more UI features.

---

## 2. Two bodies of prior work (both legitimate, not yet reconciled)

| Body | Location | Status |
|---|---|---|
| **System blueprint** | `PolisOS/CLAUDE.md` (v0.1, 2,187 lines) and `PolisOS/CLAUDE-1.md` (v0.7, 3,056 lines, 74 sections) — outside the git repo | Foundational specification; v0.7 supersedes v0.1 by its own merge note, but no decision record confirms this |
| **Implemented MVP** | `repo/` monorepo | Working scaffold: React/Vite UI, two Fastify/Prisma services, contracts, local compose stack |

Section 74 of CLAUDE-1 explicitly reconciles the model-before-code principle with the existing MVP: audit and extract rather than rewrite.

---

## 3. Repository structure

```
repo/
├── apps/web/                 React 18 + TypeScript + Vite citizen interface
├── services/problem-api/     Fastify + Prisma: problem reports, evidence, options, reviews, appeals
├── services/project-api/     Fastify + Prisma: projects, scoped roles, milestones, appeals
├── packages/contracts/       JSON Schema + TS types for cross-service events
├── docs/                     54 Markdown chapters (Obsidian-compatible vault)
├── infra/                    Local container environment
├── compose.yaml              postgres, kafka, keycloak, kafka-init, both APIs, web
└── package.json              npm workspaces; dev/build/typecheck scripts
```

Docs chapters include: system blueprint, national operating picture, business planning, citizens and household balance, governance, data/measurement, architecture, security, first workflow, ontology, process catalog, technology decisions/ADRs, roadmap, inspiration, source reconciliation, D01–D20 domain map, diagrams.

---

## 4. What actually works today

**Web (`apps/web`)** — Romanian-first prototype:
- National operating picture with searchable D01–D20 directory; every domain has a small browser-local action.
- Domain workbench with local `new → review → recorded` lifecycle; entries deletable.
- Problem-to-project workspace: guest browsing, optional Keycloak sign-in, submission, evidence/options, review, appeals, projects, milestones.
- Household balance canvas (income, benefits, taxes, prices, diet, spending shares; non-cash service values displayed separately).
- Capacity planner and tailoring-shop business planner (premises, equipment, payroll, break-even, conditional approvals checklist).
- **All figures are fictional and stored in `localStorage`.** No national feeds, no AI inference, no official decisions claimed.

**Services:**
- `problem-api`: problem/evidence/option records, review transitions, appeals, Kafka outbox; role-gated reviewer actions; private-before-public visibility.
- `project-api`: project proposals from OPTIONS-state problems, time-bounded project/contributor roles, activation attestation, milestones, appeals, consumes problem status events into a local projection.
- `packages/contracts`: `problem.status-changed.v1`, `project.proposed.v1`, `project.authorized.v1` (JSON Schema + TS).
- Prisma models: Problem, ReviewableProblem, Evidence, SolutionOption, ReviewEntry, Appeal, Project, ProjectRole, Milestone, ProjectAppeal, OutboxEvent, ProcessedEvent (+ enums).

**Infrastructure:** compose stack with PostgreSQL, Kafka, Keycloak, kafka-init, both services and web. `.env.example` present.

---

## 5. What is missing or unverified

- **Tests:** simulation has 20 passing tests. The web app and services still have no test runner and no CI.
- **Simulation exists but is synthetic:** D-02–D-04 cover food/water/energy accounting, six coordination modes, seasonality, storage and shocks. No forecasting or optimization engine; the "debate AI" panel is a static rubric.
- **No real data:** no statistics ingestion, no source registry implementation, no indicators.
- **150-person model is uncalibrated:** parameters are assumptions, not measurements; B-06 must supply land, water, labour, prices and household data.
- **No migrations policy in use:** development container applies the Prisma schema on startup; production migrations unreviewed.
- **No observability, backup/restore drill, accessibility audit, or deployment pipeline.**
- **Registers are now in git:** assumptions, decisions, risks and requirements are tracked under `docs/programme/`.
- **Blueprint not in the repo:** CLAUDE.md/CLAUDE-1.md live beside it, so agents cloning the repo cannot see the governing specification.

---

## 6. Known contradictions and defects (do not silently paper over)

1. **Two blueprint versions.** CLAUDE-1 v0.7 claims to supersede v0.1, but no decision record confirms which is canonical. Resolve explicitly.
2. **Roadmap duplicate row.** `docs/roadmap/README.md` lists "6. Governance research" twice with different wording.
3. **README stack table** says "no prior code was found in this repository" while the repo contains a working MVP; historical artifact, needs correction.
4. **Blueprint says model-before-code**, MVP exists; Section 74 offers audit-and-extract, not yet executed as a work package.
5. **Architecture says Kafka from day one and no shared writable DB**; both services use it, but event schema registry and ACLs are not set up.
6. **Docs describe D01–D20 services**, but only D14 (problem/project workflow) has code. Domain chapters are specifications, not implementations.
7. **The 2026-11-30 directive is broader than the repo** (150-person community, economic mechanisms, simulation, governance research). It must be scoped into atomic packages, not dumped in as a rewrite.

---

## 7. Operating constraints for agents

- **Atomic submissions only.** One distinct capability per commit/PR, with acceptance criteria and rollback. No bulk rewrites, no reformatting sweeps, no giant generated documents replacing existing ones.
- **Preserve prior work.** Read the relevant docs and code before proposing changes; compare replacements with what exists and justify them.
- **Evidence discipline.** Label claims: fact / strong evidence / hypothesis / assumption / speculation. Cite sources for economic and legal claims; state when data is unavailable.
- **Do not invent numbers.** Task B figures must be sourced or explicitly labelled as modelling assumptions.
- **Respect the boundary:** software coordinates; humans and lawful institutions authorize. No AI sovereignty, no citizen scoring.
- **Status labels:** Proposed / Researching / Draft / Under review / Validated / Implemented / Tested / Deployed / Deprecated.
- **Worktree is clean.** Branch before changing anything; never commit generated `node_modules`.

---

## 8. Available execution capacity (2026-11-30)

| Agent | Status | Best use |
|---|---|---|
| DeepSeek Flash (API) | available | bulk reading, digests, boilerplate, docs |
| DeepSeek V4 Pro (API) | available | planning, specs, economic analysis, synthesis |
| Claude Sonnet 4.6 (Antigravity) | available | production code, tests, refactors |
| Claude Opus 4.6 Thinking (Antigravity) | available | architecture review, high-risk sign-off (max 2× per workstream) |
| GPT-OSS 120B (Antigravity) | available | independent critique, failover |
| Hermes | available | orchestration, git, files, browser, schedules, verification |
| Claude Code | blocked | credit balance |
| OpenAI Codex | blocked until 2026-12-02 | usage limit |
| Qwen | chat-only | not an execution agent |

---

## 9. Immediate programme (from the master directive)

- **Task A — baseline:** charter, scope/boundaries, initial requirements, assumptions/decisions/unresolved/risk registers.
- **Task B — 150-person community:** explicit setting(s), population, land, food, water, energy, housing, infrastructure, labour, services, skills, imports/exports, opex/capex; where self-sufficiency is realistic vs uneconomic.
- **Then:** Task C economic baseline (≥3 arrangements), Task D first executable simulation, Task E MVP architecture, Task F staged roadmap, Task G first review.
- Foundational deliverables are POLISOS-001…010; they are not one-session work.

**First coordination question:** which atomic packages deliver Task A and the first slice of Task B without duplicating or contradicting the existing 54 docs and the v0.7 blueprint?
