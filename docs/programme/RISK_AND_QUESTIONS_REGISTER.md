# PolisOS Risk and Unresolved-Questions Register

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | DeepSeek Flash (maintenance), project owner (acceptance) |
| Date | 2026-11-30 |
| Rule | No invented probabilities. Each risk names a trigger and a mitigation; each question names what it blocks. |

## 1. Risk register

| ID | Risk | Category | Trigger | Impact | Mitigation | Owner | Status |
|---|---|---|---|---|---|---|---|
| R-01 | **Scope creep beyond the validated scale.** The directive is continental in ambition; the repo is a first workflow. | Programme | New features or domains started before Task B is accepted | Programme diffuses; nothing reaches evidence | Task A/B gate; atomic backlog; explicit non-goals in charter | Project owner | Open |
| R-02 | **Key-person dependency.** One human owner plus agent capacity, no hired staff. | Operational | Owner unavailable or context lost between sessions | Work stalls; decisions unexplained | Status brief + registers; atomic commits; session-independent docs | Project owner | Open |
| R-03 | **Unvalidated economic assumptions presented as feasibility.** Food/energy/housing numbers look authoritative but are estimates. | Scientific | Task B numbers drafted without source ledger | Misleading conclusions; loss of credibility | Assumption labels; SRC-01 gate; review by Opus | DeepSeek V4 Pro | Open |
| R-04 | **Legal and regulatory exposure.** Romanian/EU law constrains pilots, data use, procurement and public claims. | Legal | Any pilot or public-service claim | Invalid design; liability; reputational harm | Legal review before pilot; A-021; no authority claims | Project owner | Open |
| R-05 | **Consent and privacy failure.** Aggregate modelling can re-identify small communities. | Ethical/Legal | Individual-level data in a 150-person model | Harm to participants; GDPR breach | Opt-in; aggregation thresholds; DPIA before pilot; A-013/A-022 | Claude Sonnet 4.6 | Open |
| R-06 | **Agent output errors and silent drift.** Hallucinated citations, contradictory docs, unsourced numbers. | Engineering | Agent writes without review or source | Registers and docs become unreliable | Evidence labels; one-commit review; Opus sign-off; source ledger | Hermes | Open |
| R-07 | **Quota and cost exhaustion.** Antigravity/DeepSeek limits stop execution mid-package. | Operational | Long multi-agent cycles | Delivery delay; half-finished work | Cheapest-first routing; small packages; resumable state | Hermes | Open |
| R-08 | **Blueprint authority drift.** v0.1 and v0.7 cited interchangeably; sections assumed adopted. | Governance | Contributor skips ADR-015/register | Contradictory requirements | ADR-015; unresolved-by-default rule; section register | Claude Opus 4.6 | Mitigated, monitor |
| R-09 | **Unverified MVP.** Zero tests; schema applied on startup; no CI. | Engineering | Code treated as trustworthy | Regressions; false claims of readiness | MVP audit; add tests before extending services | Claude Sonnet 4.6 | Open |
| R-10 | **Data availability and quality.** Public statistics may be coarse, delayed or incompatible at community scale. | Scientific | Task B parameter sourcing | Feasibility cannot be evidenced | SRC-01; document gaps; primary survey fallback | DeepSeek V4 Pro | Open |
| R-11 | **Automation bias and authority creep.** Agents or scores treated as decision-makers. | Governance | AI recommendation implemented without human authorization | Illegitimate decisions; loss of trust | Advisory-only rule; decision objects; human sign-off | Project owner | Open |
| R-12 | **Participation failure.** A 150-person community may not consent, join or remain. | Social | Recruitment before trust and legal basis exist | No pilot; model unvalidated | Pre-pilot social/legal study; exit criteria | Project owner | Future |

## 2. Unresolved questions

| ID | Question | Blocks | Options | Owner | Target | Status |
|---|---|---|---|---|---|---|
| U-01 | Which geographic and environmental setting defines the 150-person reference community? | B-01 and all Task B parameters | Resolved: rural; Alba vs Ialomița compared in B-01 (D-020) | DeepSeek V4 Pro | 2026-11-30 | **Decided (D-020)** |
| U-02 | How are economic mechanisms weighted in Task C (wellbeing, resilience, cost, feasibility)? | Task C design | Pre-registered criteria; deliberative weighting | Claude Opus 4.6 | Before C | Open |
| U-03 | What legal entity and authority basis could host a pilot? | Any real-world pilot | NGO; municipal partnership; research programme | Project owner + legal review | Before pilot | Open |
| U-04 | Is the blueprint copied into `docs/blueprint/` or vendored at a stable path? | ADR-015 follow-up 1; contributor access | Resolved: v0.7 imported, v0.1 archived (commit 4c24aaf) | Hermes | 2026-11-30 | **Decided / done** |
| U-05 | Does programme work live on `main` or a long-lived branch? | Branch strategy; review flow | Resolved: trunk-based, `main` integration, package branches (D-019) | Project owner | 2026-11-30 | **Decided (D-019)** |
| U-06 | What Prisma migration policy applies before production? | Service changes; deploy | Reviewed migrations; expand/contract; schema review gate | Claude Sonnet 4.6 | Before first deploy | Open |
| U-07 | What evidence threshold counts as a "validated" simulation? | Task D acceptance | Out-of-sample backtest; sensitivity suite; independent review | Claude Opus 4.6 | Before D | Open |
| U-08 | What accessibility baseline must Stage 1 meet? | Public release; legal compliance | WCAG 2.2 AA; national accessibility law; audit | Claude Sonnet 4.6 | Before Stage 1 | Open |

## 3. Review cadence

- Risks reviewed at every Task A artefact merge and before each Task B package.
- No unresolved question blocks the Task B frame; U-02, U-03 and U-06–U-08 remain open. U-01, U-04 and U-05 are decided.
- A risk that materialises becomes a decision record and, if it invalidates an assumption, an update to the assumptions register.
