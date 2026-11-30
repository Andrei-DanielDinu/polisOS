# C-01 — Comparative Economic Architecture Study

| Field | Value |
|---|---|
| Status | **Draft — structured judgment, not measurement** |
| Owner | Claude Opus 4.6 (analysis), DeepSeek V4 Pro (review) |
| Date | 2026-11-30 |
| Depends on | B-01…B-06, `docs/blueprint/BLUEPRINT-v0.7.md` §§6, 11, 48 |
| Rule | Criteria and weights are fixed before scoring. Scores are explicit judgments with reasons; they are not empirical measurements. |

## 1. Question

Which coordination mechanisms should PolisOS use at the 150-person scale, and under what conditions? The study compares five architectures, tests them against shocks, and states what evidence would change the conclusion.

**Not in scope:** selecting a national economic system, writing policy, or claiming that a simulation proves an alternative history.

## 2. Pre-registered criteria and weights

| Criterion | Weight | Why it matters | Scoring rule (1–5) |
|---|---|---|---|
| Wellbeing and distribution | 15 | Ultimate objective; averages can hide harm | 5 = broad gains, no group worse off; 1 = gains concentrated, vulnerable groups harmed |
| Resilience | 15 | Community must survive shocks | 5 = core needs met under stress; 1 = cascading failure |
| Information feasibility | 10 | Plans fail when data is unavailable or gamed | 5 = decisions need only local, observable data; 1 = requires central omniscience |
| Incentives and innovation | 10 | Static allocation is not enough | 5 = rewards effort, experimentation, learning; 1 = punishes both |
| Administrative burden (5 = low) | 10 | Small community has limited admin capacity | 5 = light paperwork; 1 = heavy reporting apparatus |
| Power dispersion | 10 | Anti-concentration is a design goal | 5 = dispersed with countervailing power; 1 = concentrated and unaccountable |
| Ecological outcomes | 10 | Physical limits are binding | 5 = internalises resource/emission limits; 1 = externalises them |
| Political feasibility (Romania) | 10 | A design that cannot be adopted is not a design | 5 = compatible with existing law/politics; 1 = requires rupture |
| Failure recovery | 5 | Systems fail; recovery matters | 5 = fast detection, rollback, alternatives; 1 = brittle |
| Scale fit (150 people) | 5 | The MVP is small | 5 = works at small scale without overhead; 1 = needs scale to function |

Weights sum to **100**. They were fixed before the scores below and should not be adjusted to produce a preferred winner.

## 3. The five models

| Model | Who decides allocation | Information flow | Ownership | Authority |
|---|---|---|---|---|
| **A. Market-led** | Prices and voluntary exchange; PolisOS regulates and provides public goods | Decentralised, price signals | Mostly private, some public | Minimal direction; regulation and antitrust |
| **B. Negotiated coordination** | Enterprises and community negotiate targets, shared infrastructure and supply | Shared dashboards, contracts | Mixed | Voluntary agreements, with fallback rules |
| **C. Democratic indicative planning** | Citizens/institutions set priorities and investment envelopes; enterprises respond | Central priorities + local plans | Mixed | Indicative, not binding |
| **D. Binding sectoral planning** | Authorized body sets quotas and allocations in essential sectors | Central data collection and enforcement | Public/controlled in selected sectors | Legally binding |
| **E. Adaptive hybrid** | Mechanism chosen per sector by evidence and legal authority; least intrusive tool that meets the objective | Tiered: local data first, central only where needed | Mixed by sector | Escalating levels 0–3 with authorization |

## 4. Evidence base (cases, not proof)

| Case | What it suggests | Limits / failure modes | Confidence |
|---|---|---|---|
| **Mondragon** (worker-cooperative federation) | Federated cooperatives can combine participation with scale, and can reallocate labour during downturns | Fagor's 2013 collapse showed governance and market exposure can overwhelm solidarity; capital access is hard | Moderate |
| **Emilia-Romagna** (cooperative industrial districts) | Dense SME/co-op networks coordinate without central command; social capital lowers transaction costs | Export dependence; replicating the civic culture is not a policy lever | Moderate |
| **German codetermination** | Works councils and board representation can support industrial peace and long-termism | Productivity effects are mixed and context-dependent; does not by itself disperse ownership | Moderate |
| **Nordic social-democratic institutions** | High-quality universal services plus open markets can deliver strong wellbeing | Requires high state capacity, trust and tax compliance; not a plug-in model | Strong on outcomes, weak on transferability |
| **Singapore housing/development** | State land and planning can deliver housing at scale | Depends on exceptional administrative capacity and political insulation | Strong case, weak transferability |
| **Porto Alegre participatory budgeting** | Participation can redirect investment toward underserved areas | Outcomes contested; participation declined; vulnerable to political turnover | Moderate |
| **Yugoslav self-management** | Worker councils without price/macro discipline can end in inflation and disintegration | Not a clean test of participation; macro failure dominated | Moderate (negative case) |
| **Wartime mobilisation (US/UK)** | Binding allocation can deliver under emergency | High cost, rationing, suppressed consumption; not a peacetime default | Strong for emergencies |
| **East Asian industrial policy** | State coordination with export discipline can accelerate upgrading | Causality debated; requires capable bureaucracy and feedback | Moderate |
| **Open-source / commons production** | Commons can produce complex goods where modularity and reputation work | Governance and funding fragile; not general-purpose | Moderate |

**What the evidence supports:** no single mechanism dominates across all criteria; hybrid arrangements are common in successful cases; the failure modes are specific (information, incentives, power, macro discipline), not ideological.

## 5. Scores

Scores are 1–5 per criterion, with the reasons below the table. Weighted total = Σ(score × weight) ÷ 5, maximum 100.

| Criterion (weight) | A Market | B Negotiated | C Indicative | D Binding | E Adaptive |
|---|---|---|---|---|---|
| Wellbeing/distribution (15) | 3 | 4 | 4 | 3 | 4 |
| Resilience (15) | 2 | 3 | 4 | 4 | 4 |
| Information feasibility (10) | 5 | 4 | 3 | 2 | 3 |
| Incentives/innovation (10) | 5 | 4 | 3 | 2 | 4 |
| Administrative burden (10) | 4 | 3 | 2 | 1 | 2 |
| Power dispersion (10) | 2 | 3 | 3 | 2 | 3 |
| Ecological outcomes (10) | 2 | 3 | 4 | 3 | 4 |
| Political feasibility RO (10) | 5 | 4 | 3 | 2 | 3 |
| Failure recovery (5) | 3 | 3 | 3 | 2 | 4 |
| Scale fit 150 (5) | 4 | 4 | 3 | 2 | 4 |
| **Weighted total** | **68.0** | **70.0** | **66.0** | **49.0** | **70.0** |

**Why the scores:**

- **A loses on resilience and power.** Prices coordinate information well and reward innovation, but essential needs and concentrated market power are exactly where unregulated markets fail. The community would import fragility.
- **B and E tie.** Negotiated coordination uses local information and preserves autonomy; the adaptive hybrid adds explicit escalation and sector differentiation. E's advantage is failure recovery and ecology; its cost is administrative complexity, which is why it does not clearly beat B.
- **C is coherent but information-hungry.** Indicative planning needs priorities and data that a 150-person community may not have, and it can drift into bargaining without accountability.
- **D is the weakest overall.** Binding sectoral planning can work in emergencies or for a few essential goods, but it scores lowest on information, incentives, burden and political feasibility. It should not be the default.
- **No model scores 5 on power dispersion.** That is a warning: every architecture needs countervailing institutions, not just a better allocation rule.

## 6. Stress tests (qualitative)

| Scenario | A Market | B Negotiated | C Indicative | D Binding | E Adaptive |
|---|---|---|---|---|---|
| Normal conditions | Strong | Strong | Adequate | Adequate | Strong |
| Recession | Weak (unemployment) | Mixed | Adequate | Mixed | Adequate |
| Inflation / energy shock | Weak | Mixed | Adequate | Mixed | Adequate |
| Supply-chain disruption | Mixed | Strong | Mixed | Strong | Strong |
| Natural disaster | Weak | Adequate | Adequate | Strong | Strong |
| War / emergency | Weak | Mixed | Adequate | Strong | Strong |
| Technological disruption | Strong | Adequate | Mixed | Weak | Adequate |
| Rapid demographic change | Weak | Mixed | Adequate | Mixed | Adequate |
| Financial crisis | Weak | Mixed | Mixed | Mixed | Adequate |

Reading: market-led is strong in normal times and weak in emergencies; binding planning is the reverse; negotiated and adaptive hybrids are the only ones that avoid a hard failure in every row, at the cost of coordination effort.

## 7. Findings

1. **No universal winner.** The best mechanism depends on the sector, the shock and the information available. This is the central finding, not a compromise.
2. **Market-led is the best information processor and the worst resilience provider.** It should remain the default for ordinary goods and services, bounded by competition policy and public goods.
3. **Binding planning is an emergency and essential-sector tool, not a default.** Its legitimate uses are narrow: life-safety, scarcity allocation, mobilisation, and legally authorized essential services.
4. **Negotiated coordination fits the 150-person scale.** It uses local knowledge, keeps autonomy, and does not require a central data apparatus.
5. **The adaptive hybrid is the most defensible framework, but the least evidenced.** No large-scale case validates it end-to-end; it must be treated as a design hypothesis and tested in simulation before adoption.
6. **Power dispersion is the weakest dimension across all models.** PolisOS needs independent oversight, antitrust, transparency and appeal regardless of the allocation mechanism chosen.

## 8. Recommendation for PolisOS

Adopt **adaptive hybrid coordination as the framework**, with these defaults:

- **Market/voluntary exchange** for ordinary goods, services and innovation.
- **Negotiated coordination** for shared infrastructure, supply chains, investment and community enterprises.
- **Indicative planning** for priorities, budgets and long-term investment, with published assumptions.
- **Binding sectoral allocation** only for essential goods under declared emergency or explicit legal authorization, with sunset clauses and review.
- **No mechanism is permanent.** Each sector records why its mechanism was chosen, what evidence supports it, and what would trigger a change.

**Red lines:** no allocation without a named human authorizer; no citizen scoring; no AI authority; no mechanism that cannot be reversed or audited.

## 9. What would change this conclusion

- Evidence that negotiated coordination fails at 150 people (free-riding, elite capture) would shift weight to rules-based market or indicative planning.
- A binding-planning pilot that outperforms on wellbeing without coercion would raise D's score; none exists yet.
- A simulation showing the adaptive hybrid's administrative burden exceeds local capacity would favour B or A.

## 10. Limitations

- Scores are judgments, not measurements; another analyst could score differently.
- Case evidence comes from other scales, countries and institutions; transfer is not automatic.
- No PolisOS simulation exists yet; Task D must test these hypotheses.
- Political feasibility is assessed for Romania in 2026, not for a future crisis.
- The study does not price administrative capacity, which is the binding constraint at 150 people.

**C-01 status: Draft.** The framework is recommended for testing, not adopted as proven.
