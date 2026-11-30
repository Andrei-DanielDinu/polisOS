# PolisOS coordination plan — 2026-11-30

## 1. State assessment
The most consequential gap is the absence of an in-repo, version-controlled evidence baseline: two external blueprints are unreconciled (v0.7 claims supersession without a decision record), decision/assumption/risk registers are missing, and Task B has no sourced parameter frame. Until this is fixed, Task A/B work is unauditable, evidence labels are unenforceable, and feasibility numbers can drift. README/roadmap defects are minor but must be corrected with the reconciliation. Resolve blueprint authority first, then land Task A registers/charter, then begin sourced Task B profile only.

## 2. Roles and routing
Routing is cheapest-first: `deepseek-flash` → `deepseek-v4-pro` → `claude-sonnet-4-6` → `claude-opus-4-6-thinking`.

- `deepseek-flash` — executes S/M-size Task A docs, charters, register rows; no numeric claims.
- `deepseek-v4-pro` — owns source register and sourced Task B population/land/water/energy baseline; verifies URLs.
- `claude-sonnet-4-6` — blueprint audit, assumption extraction, defect triage, register review.
- `claude-opus-4-6-thinking` — ADR author, charter/merge gate, final evidence-chain sign-off.

## 3. Workflow and gates
- **Plan** — owner writes package, acceptance, rollback note; no work until dependencies merged.
- **Implement** — one atomic commit per package; new files or targeted lines only; no bulk rewrites; no unsourced numbers.
- **Review** — `deepseek-flash` signs S/M docs they author; `deepseek-v4-pro` signs source and B-01..B-04; `claude-sonnet-4-6` signs registers and fixes; `claude-opus-4-6-thinking` signs ADR/charter and final merge.
- **Commit** — coordinator merges only after sign-off; every row includes rollback note.

## 4. Atomic backlog

| ID | Title | Owner | Deliverable | Acceptance | Deps | Size |
|---|---|---|---|---|---|---|
| BP-01 | `docs: add ADR-001 blueprint reconciliation` | claude-opus-4-6-thinking | ADR: v0.7 supersedes v0.1 for Task A/B; section-level classification; external paths/hashes | ADR exists; every section of v0.1 and v0.7 classified adopted/superseded/unresolved; no copied blueprint text | — | M |
| FIX-01 | `fix(docs): correct README stack table claim` | claude-sonnet-4-6 | Remove false “no prior code was found”; accurate code description | Diff touches README stack table only; phrase gone; no reformat | — | S |
| FIX-02 | `fix(docs): deduplicate roadmap stage row` | deepseek-flash | Remove duplicate “6. Governance research” | Exactly one occurrence; diff touches one line | — | S |
| CH-01 | `docs: add task-a charter and scope` | deepseek-flash | Task A charter: mission, in/out scope, 150-person target, success criteria, non-goals | Every scope claim sourced/labelled; no numeric feasibility; one page; no rewrite | BP-01 | S |
| REG-01 | `docs: add assumption register` | claude-sonnet-4-6 | Table with 20+ seeded assumptions from blueprint/code; evidence labels | Parseable; every row has source+label; no invented numbers | BP-01 | M |
| REG-02 | `docs: add decision register` | claude-sonnet-4-6 | 10+ decisions including stack choices, reversibility | Each row has owner/date/reversibility; includes BP-01 | BP-01, REG-01 | M |
| REG-03 | `docs: add risk and unresolved register` | deepseek-flash | 8+ risks, 6+ unresolved items | Known defects appear; each has trigger/owner; no invented probabilities | REG-01, REG-02 | M |
| REQ-01 | `docs: add task-a requirements traceability` | deepseek-flash | Requirement IDs for directives A–G with verification, status, evidence label | Each A–G has ≥1 requirement; no “done” without artefact link | CH-01 | M |
| SRC-01 | `docs: add source ledger` | deepseek-v4-pro | Source ID, citation, date, limits, confidence, label | At least 3 initial entries; every future Task B parameter cites ledger ID or assumption flag; URLs verified | BP-01, REG-01 | M |
| B-01 | `docs: add 150p feasibility frame and parameter map` | deepseek-v4-pro | Setting options, population/land/labour/services/imports/opex-capex parameter map | Every parameter has unit/source-status/owner; no numeric output | REQ-01, SRC-01 | M |
| B-02 | `docs: add sourced 150p setting and population profile` | deepseek-v4-pro | Population, household, skill sketch from INS/Eurostat | All numbers sourced with date/limits; assumptions linked to REG-01 | B-01 | M |
| B-03 | `docs: add land food water baseline` | deepseek-v4-pro | Land/food/water demand equations, source-status table | Equations dimensional; sources ledger-linked; self-sufficiency criteria; no fabricated data | B-02 | M |
| B-04 | `docs: add energy and housing baseline` | deepseek-v4-pro | Energy/housing demand/cost envelopes from ANRE/Eurostat/INS | All figures sourced/labelled; at least one hypothesis label; linked REG-01 | B-02 | M |
| B-05 | `docs: add labour services skills economics schema` | deepseek-flash | Labour taxonomy (COR/ISCO), hour template, service thresholds, economics schema, survey stub | Taxonomy cites source; schema parseable; no actual survey data; no numeric claim | B-02 | S |

## 5. Contradictions to resolve first
- **Blueprint version** — decision: CLAUDE-1.md v0.7 governs new Task A/B work; v0.1 is historical; §74 governs existing MVP; record section-level classification in ADR-001.
- **README stack claim** — remove “no prior code was found”; state existing code accurately.
- **Roadmap duplicate** — keep exactly one “Governance research” row.

## 6. First three commits
1. `docs(programme): add coordination plan and atomic backlog` — this document: roles, gates, backlog, contradiction decisions.
2. `fix(docs): correct README stack-table claim` — removes the false "no prior code was found" statement.
3. `fix(docs): deduplicate roadmap governance stage row` — leaves exactly one stage 6 row.

## 7. Provenance
Synthesised 2026-11-30 from five independent proposals (DeepSeek Flash, DeepSeek V4 Pro, Claude Sonnet 4.6, Claude Opus 4.6 Thinking, GPT-OSS 120B) against `docs/status/PROJECT_STATUS_BRIEF.md`. Raw proposals stay outside git in the coordination workspace; this plan is the reviewed synthesis, not a transcript.
