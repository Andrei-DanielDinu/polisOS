# PolisOS Assumptions Register

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | Claude Sonnet 4.6 (drafting), project owner (acceptance) |
| Date | 2026-11-30 |
| Scope | Task A baseline; every Task B parameter must cite an entry here or in the source ledger |
| Labels | **Fact** · **Strong evidence** · **Hypothesis** · **Design assumption** · **Speculation** |

Rules: an assumption is not a requirement. A "Fact" must be verifiable in the repository or an official source; a "Design assumption" is a deliberate choice that can be reversed; a "Hypothesis" requires a test before it governs work. No numeric feasibility claim may enter Task B without a source-ledger entry or an explicit assumption label.

| ID | Assumption | Label | Basis / source | Impact if wrong | Owner | Review trigger |
|---|---|---|---|---|---|---|
| A-001 | PolisOS is a civic coordination platform, not a government or command system. | Fact | `README.md`; `docs/system/README.md` | Product boundary collapses into e-government claims; legal risk | Project owner | Any scope change |
| A-002 | National access from day one, with voluntary participation. | Design assumption | README "Agreed starting decisions" | Adoption and hosting assumptions change; moderation load changes | Project owner | Before Stage 1 release |
| A-003 | The first useful capability is the problem → evidence → options → project workflow. | Design assumption | README; `docs/first-workflow/README.md` | Wrong wedge wastes the first implementation cycle | Project owner | After first user research |
| A-004 | Software may observe, explain and coordinate; lawful human institutions authorize. | Fact | `docs/system/README.md`; ADR-015 | Authority creep; invalid decision records | Project owner | Any new decision feature |
| A-005 | A ~150-person community is the first validation scale for the socioeconomic programme. | Design assumption | 2026-11-30 master directive | Task B targets the wrong scale; simulation wasted | Project owner | Task B frame acceptance |
| A-006 | The 150-person reference community will have one explicit geographic/environmental setting, with at least one alternative compared if feasibility materially differs. | Design assumption | Directive Task B | Parameters become arbitrary; food/energy conclusions unreliable | DeepSeek V4 Pro | B-01 |
| A-007 | The existing MVP is prior evidence, not a validated product. | Fact | ADR-015; zero tests in repo | Over-trusting the scaffold; shipping unverified behaviour | Claude Sonnet 4.6 | MVP audit complete |
| A-008 | Blueprint v0.7 (CLAUDE-1.md) governs new Task A/B work; v0.1 is historical. | Fact (decision) | ADR-015 | Parallel authorities; contradictory requirements | Project owner | Any blueprint change |
| A-009 | Independently deployable domain services with versioned contracts remain the architecture direction. | Design assumption | README; `docs/architecture/README.md` | Monolith shortcuts accumulate; migration cost rises | Claude Opus 4.6 | Before adding service #3 |
| A-010 | Kafka is the event backbone from the first workflow. | Design assumption | README decisions; `compose.yaml` | Operational overhead without proven need; event schema drift | Claude Sonnet 4.6 | Before first production pilot |
| A-011 | No shared writable database across services; cross-service flows use events/sagas. | Design assumption | `docs/architecture/README.md` | Hidden coupling; data ownership violations | Claude Opus 4.6 | Any new integration |
| A-012 | Keycloak is the identity provider; services store only opaque subject identifiers. | Fact (implemented) | `services/*/README.md`; `compose.yaml` | Privacy claims fail; re-identification risk | Claude Sonnet 4.6 | Identity ADR revision |
| A-013 | Citizen participation is opt-in and purpose-limited; account-security data is separate from civic data. | Design assumption | README; `docs/data-and-measurement/README.md` | Surveillance perception; GDPR exposure | Project owner | Before any new data field |
| A-014 | There is no default linkage of individual government records. | Design assumption | README; system boundary table | Function creep; loss of public trust | Project owner | Any integration proposal |
| A-015 | All figures in the current web prototype are fictional and browser-local. | Fact | `apps/web/README.md` | Demo mistaken for national statistics | Claude Sonnet 4.6 | Any real data connection |
| A-016 | The three current event contracts are sufficient for the first workflow. | Hypothesis | `packages/contracts/README.md` | Missing events force schema churn | Claude Sonnet 4.6 | After first integration test |
| A-017 | A community of ~150 can be materially resilient without full autarky, relying on external trade for some inputs. | Hypothesis | Directive Stage 1 wording | Self-sufficiency targets become unrealistic | DeepSeek V4 Pro | B-03/B-04 |
| A-018 | No single economic mechanism is optimal for every activity; mixed arrangements must be compared. | Design assumption | Directive §1/§6 | Premature ideological lock-in | Claude Opus 4.6 | Task C |
| A-019 | AI is advisory only; no agent receives authority from reasoning capability. | Fact | Directive; `docs/architecture/README.md` | Automation bias; illegitimate decisions | Project owner | Any AI feature |
| A-020 | Public statistical sources (INS, Eurostat, ANRE, etc.) can support first-order Task B estimates at community scale. | Hypothesis | Directive §7.1 | Feasibility work blocked; need primary surveys | DeepSeek V4 Pro | SRC-01 |
| A-021 | Romanian and EU law constrain what any pilot may implement, regardless of software capability. | Fact | Directive Stage 5 warning | Illegal pilot design; wasted engineering | Project owner (legal review) | Before any pilot |
| A-022 | A 150-person community would participate voluntarily and consent to being modelled in aggregate. | Design assumption | Not yet tested | Recruitment and data ethics assumptions fail | Project owner | Before any real pilot |
| A-023 | Current stack (React/Vite, Fastify/Prisma, PostgreSQL, Keycloak, Kafka) remains adequate at MVP and small-community scale. | Hypothesis | README stack table; repo | Premature re-platforming or scaling failure | Claude Sonnet 4.6 | After load test |
| A-024 | Cheapest-first model routing keeps programme cost bounded without unacceptable quality loss. | Hypothesis | `docs/programme/COORDINATION_PLAN.md` | Quality regressions or cost overruns | Hermes | Monthly review |
| A-025 | The community can rely on external suppliers for specialised inputs (medicines, electronics, fuel) at Stage 1. | Design assumption | Directive Stage 1 trade wording | Import-dependency analysis incomplete | DeepSeek V4 Pro | B-03/B-04 |
| A-026 | Digital access and accessibility needs can be met without excluding non-digital participants from essential services. | Hypothesis | Accessibility baseline in roadmap Stage 1 | Exclusion; legal accessibility failure | Claude Sonnet 4.6 | Before Stage 1 release |
| A-027 | A community-scale simulation can be validated against historical and synthetic scenarios without claiming counterfactual proof. | Design assumption | Directive §7.2/§7.5 | Over-claiming model authority | Claude Opus 4.6 | Task D |
| A-028 | The programme can proceed with one human owner and agent capacity, without hired staff, through Task B. | Hypothesis | Current operating reality | Delivery risk; key-person dependency | Project owner | At Task C gate |
| A-029 | The 150-person community mirrors the working county's age structure unless a deliberate recruitment or migration policy is adopted. | Design assumption (baseline for modelling) | B-02; Eurostat 2024 age structure | Age mix, dependency and service demand change materially | DeepSeek V4 Pro | B-02 acceptance |

## Open review items

- A-005/A-006: scale and setting are the two assumptions that most change Task B; confirm before B-01.
- A-020: source availability must be checked, not assumed; SRC-01 carries the verification.
- A-022/A-026: both touch consent and accessibility; neither can be settled by desk research alone.

## Change control

Any change to A-005, A-008, A-018 or A-021 requires an explicit decision record. Other rows may be revised by their owner with a dated note in the commit message.
