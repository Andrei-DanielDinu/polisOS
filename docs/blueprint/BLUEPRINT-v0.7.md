# SYSTEM BLUEPRINT — Democratic Socioeconomic Operating System

Version: 0.7
Status: Foundational / partial implementation — see Section 74
Purpose: Define the system before selecting technologies.

Changes in v0.7 (merge): Reconciled this draft with a parallel Claude-session draft (v0.2) built independently from the same v0.1 base. Resolved the day-one-fragmentation contradiction between Section 31 and Section 54 by cross-referencing them instead of leaving them in tension. Hardened Section 49.2 (Recall) against single-complaint and assessor-capture failure modes. Hardened Section 50.1 (Voting) to distinguish what's cryptographically solved today (low-stakes online voting) from what isn't yet (coercion-resistant binding elections at national scale). Added Section 38.1 (Section Priority Tiering) so the size of this document doesn't stall Phase 0. Added a final section reconciling this plan with the founder's existing Fastify/Prisma MVP and a sibling geopolitics-visualization project, neither previously accounted for. Full reasoning for every change is logged in Section 0.1, not silently folded into the sections themselves.

---

## 0. What This Repository Is

This project is not a manifesto, political campaign, ideology repository, or collection of policy essays.

It is a **systems‑engineering project**.

The objective is to model, specify, simulate, implement, measure, and continuously improve a society whose institutions are designed to maximise human flourishing while preserving freedom, pluralism, resilience, ecological sustainability, and democratic control.

The project must be understandable at several levels:

1. Civilization / national system
2. Domain
3. Institution
4. Service
5. Process
6. Function
7. Atomic operation
8. Data structure
9. Rule / invariant

Every high‑level concept must eventually decompose into smaller executable or testable units.

The central engineering question is:

> Given a desired societal outcome, what inputs, institutions, rules, processes, resources, feedback loops, and measurable outputs are required to produce it reliably?

---

## 0.1 Merge Revision Note & Open Decisions (v0.7)

Per Section 29 (Scientific Epistemology) and rule 17/18 in Section 36, judgment calls made while merging are logged here rather than silently resolved inside the sections below.

This document merges two independently-extended drafts of the same v0.1 base: the founder's v0.6 (this file) and a parallel Claude-session v0.2 draft. Both arrived independently at similar conclusions — skills-vetted officials with recall (Section 49 here, an equivalent section there), online voting (Section 50 here, an equivalent section there), broader ownership and surplus distribution (Section 48.3 here, an equivalent section there), microservices from day one (Section 54 here, an amendment to Section 31 there). That two independent extensions converged on the same shape is a reasonable cross-check that these aren't idiosyncratic choices. Where the two drafts disagreed, this section records which version won and why.

RECONCILED — this revision changed existing content:

- Section 31 and Section 54 contradicted each other: one said fragmentation is "not necessary from day one," the other says the project "begins with microservices" to enforce boundaries from day one. Section 54's decision wins; Section 31 now cross-references it instead of disagreeing with it.
- Section 50.1's claim that online voting delivers "resistance to coercion and fraud" states as solved something that isn't, for binding elections at national scale. Receipt-freeness and coercion-resistance under real voting conditions remain open problems, separate from tally-integrity cryptography (homomorphic tallying, zero-knowledge proofs), which is much further along. Section 50.1 now splits by stakes: low-stakes and reversible votes go online first; binding national elections keep a verifiable paper trail until that gap closes.
- Section 49.2's recall trigger ("loss of confidence via citizen petition") had no safeguard against a single coordinated campaign removing someone doing their job correctly but unpopular, or against the assessment body itself being captured by whatever it oversees. Both are now explicit failure modes with a cooling-off period and independent review added.

ADDED — new content neither draft had:

- Section 38.1: this document specs 70+ sections, most of which (Defense, Diplomacy, SSI, differential privacy, red-teaming, the treasury ledger, compute governance...) are years away from being buildable. Without an explicit priority tier, effort — including the multi-assistant workload this note sets up — spreads across all of it instead of the Phase 0-2 work that's actually next. Section 38.1 marks what's near-term versus aspirational.
- The final section: neither draft accounts for the founder's existing 14-week Fastify/Prisma MVP or the separate geopolitics/economics visualization project already in progress. Both are load-bearing facts for what gets built next.

STILL OPEN — not resolved by this merge, flag before building on these:

- Section 48.3 and Section 51 state specific policy defaults (universal social dividends, healthcare with no financial barrier at point of use) as though settled, in tension with Section 1.1's own "outcomes not ideology, mechanism-agnostic" premise. These would read better as the *reference* configuration of a versioned, amendable societal-baseline artifact (health/education floors, ownership mix, redistribution mechanism) than as fixed architecture. Not rewritten here because it touches several sections at once — flagged for the next revision rather than decided unilaterally.
- Section 62's distributed treasury ledger is described as "not a public proof-of-work blockchain" without specifying what it actually is (consensus model, who runs nodes, failure/fork handling). "Distributed, cryptographically verified ledger" is standing in for a substantial amount of unresolved design work. Needs its own writeup before anyone builds against it.

## 0.2 Agent Quickstart (Cold-Start Checklist)

Before writing code or specs in this repository:

1. Read this file in full — not just the section that looks relevant.
2. Read Section 0.1. If your task touches an open decision, resolve it with the founder before proceeding, or clearly mark your output as provisional.
3. Check Section 38.1 before starting new work — confirm it's actually Phase 0-2, not a later-tier section.
4. Identify which domain (Section 4) the task belongs to. If it spans more than one, define the event/command contract between them (Section 32) before writing code.
5. Check the final section before standing up new infrastructure — it may already exist in the current backend or in the sibling geopolitics/economics visualization project.
6. Build to the Definition of Done (Section 37). Compiling is not done.
7. If a requirement conflicts with an existing section, stop and add it to Section 0.1 rather than silently resolving it in code.

---

## 1. System Philosophy

### 1.1 Core principle

The system is judged by **outcomes**, not ideology.

Capitalism, socialism, communism, markets, public ownership, cooperatives, private enterprise, automation, regulation, taxation, and planning are **mechanisms** — they are not objectives.

The system must be able to **model, simulate, and compare** any combination of these mechanisms, allowing evidence‑based selection.

### 1.2 Primary objective

Maximise sustainable human flourishing subject to:

- individual rights
- democratic legitimacy
- ecological constraints
- fiscal/resource constraints
- technological constraints
- institutional resilience
- security constraints
- intergenerational fairness

### 1.3 Secondary objectives

Maximise:

- health
- education
- economic security
- productive capacity
- innovation
- social mobility
- available free time
- meaningful participation
- institutional competence
- energy abundance
- infrastructure quality
- environmental quality
- broad ownership of productive capital

Minimise:

- poverty
- preventable disease
- unnecessary bureaucracy
- corruption
- monopoly rent extraction
- involuntary unemployment
- extreme inequality
- pollution
- wasted resources
- administrative delay
- political concentration of power

### 1.4 Value‑Judgment Framework

Because trade‑offs are inevitable, every policy simulation shall be evaluated under three canonical ethical frames:

1. **Utilitarian** – maximise the total sum of wellbeing (requires interpersonally comparable utility).
2. **Rawlsian** – maximise the wellbeing of the worst‑off citizen (strong equity focus).
3. **Pareto** – only pursue changes that make no one worse off.

Each simulation output must report results under all three frames, making the underlying value‑judgment explicit. Human decision‑makers then choose which frame (or weighted combination) to apply, and that choice is recorded in the audit trail.

---

## 2. The System as a Control Loop

The entire platform can initially be modelled as a feedback‑control system.

```text
REAL WORLD
    |
    v
[OBSERVATION]
    |
    v
[DATA / MEASUREMENTS]
    |
    v
[STATE MODEL]
    |
    v
[ANALYSIS]
    |
    v
[PROBLEM DETECTION]
    |
    v
[POLICY / INTERVENTION OPTIONS]
    |
    v
[SIMULATION]
    |
    v
[DECISION / AUTHORISATION]
    |
    v
[IMPLEMENTATION]
    |
    v
[REAL‑WORLD EFFECT]
    |
    +---------------------> back to OBSERVATION
```

This loop is fundamental.

The platform must never be designed as:

```text
government -> command -> citizen
```

It should instead behave like:

```text
society
  -> observe
  -> understand
  -> decide
  -> act
  -> measure
  -> learn
  -> adapt
```

---

## 3. System Boundary

The platform is initially an information, simulation, coordination, transparency, and accountability system.

It does NOT automatically become the government.

The platform must not become a single institution controlling:

- identity
- voting
- money
- healthcare
- employment
- policing
- media
- taxation
- legal authority

The architecture must preserve institutional separation.

The platform may integrate with these systems through controlled interfaces.

---

## 4. Top‑Level Domains

The system is decomposed into domains.

**D01 – Identity & Access**
Responsible for citizen identity, organisational identity, institutional identity, authentication, authorisation, roles, consent, privacy preferences.

**D02 – Institutions**
Responsible for public institutions, private institutions, cooperatives, NGOs, universities, hospitals, companies, municipalities, agencies.

**D03 – Governance**
Responsible for legislation, policies, mandates, responsibilities, decision processes, accountability, elections, participatory mechanisms, recalls, public consultations.

**D04 – Economy**
Responsible for companies, ownership, labour, capital, income, production, consumption, investment, markets.

**D05 – Public Services**
Responsible for healthcare, education, housing, transport, social protection, utilities, public safety.

**D06 – Infrastructure**
Responsible for roads, railways, ports, airports, energy, telecommunications, water, waste, digital infrastructure.

**D07 – Supply Chains**
Responsible for materials, suppliers, production, logistics, dependencies, strategic vulnerabilities, inventories.

**D08 – Environment**
Responsible for air, water, soil, biodiversity, emissions, energy, resource use, ecological constraints.

**D09 – Human Development**
Responsible for education, skills, employment, health, wellbeing, time, mobility, lifelong learning.

**D10 – Data & Knowledge**
Responsible for data catalogues, provenance, data quality, ontologies, statistics, knowledge graphs, evidence.

**D11 – AI & Decision Support**
Responsible for forecasting, anomaly detection, optimisation, simulation, recommendations, natural‑language interfaces, agent workflows.
AI is advisory unless explicitly authorised by law and subject to safeguards.

**D12 – Measurement & Evaluation**
Responsible for indicators, KPIs, targets, benchmarks, policy evaluation, institutional performance, outcome measurement.

**D13 – Transparency & Audit**
Responsible for public records, procurement transparency, budgets, decision trails, algorithmic audit, conflict‑of‑interest records, institutional reporting.

**D14 – Process & Bureaucracy**
Responsible for procedures, permits, applications, approvals, workflows, deadlines, case management, inter‑institutional coordination.

**D15 – Simulation / Digital Twin**
Responsible for system models, scenario generation, causal models, economic models, infrastructure models, policy simulations, uncertainty.

**D16 – Citizen Interface**
Responsible for dashboards, services, participation, complaints, feedback, applications, information, explanations.

**D17 – Public Finance**
Responsible for treasury, taxation, public expenditure, procurement, social wealth funds, monetary flows, fiscal policy.

**D18 – Justice & Jurisprudence**
Responsible for courts, dispute resolution, legal aid, enforcement, jurisprudence, computational law, rights protection.

**D19 – Defense & National Security**
Responsible for military forces, intelligence, border security, emergency response (coordination with D05 for civil emergencies), classified information handling, and secure communications.
*Constraints:* All intelligence and military activities are subject to independent judicial oversight; the platform stores only unclassified or de‑classified data by default, with a strictly access‑controlled classified subsystem.

**D20 – Diplomacy & Foreign Relations**
Responsible for international treaties, trade agreements, migration policy, foreign embassies, consular services, and cross‑border data exchange.
*Constraints:* Treaties must be codified as versioned legal inputs; the system can simulate the domestic impact of foreign policy changes.

---

## 5. The Atomic Model

Every system feature must ultimately be decomposable into:

```text
ENTITY
ATTRIBUTE
EVENT
STATE
RULE
ACTION
PROCESS
DECISION
RESOURCE
RELATIONSHIP
METRIC
```

Example: Permit

Entity: ConstructionPermit

Attributes:

- applicant
- property
- project_type
- status
- submission_date
- deadline
- required_documents

States:

```text
DRAFT
SUBMITTED
VALIDATING
MISSING_INFORMATION
UNDER_REVIEW
APPROVED
REJECTED
APPEALED
EXPIRED
```

Events:

```text
PermitCreated
PermitSubmitted
DocumentUploaded
ValidationCompleted
ReviewStarted
PermitApproved
PermitRejected
AppealSubmitted
```

Rules:

```text
IF required_documents_missing
THEN status = MISSING_INFORMATION

IF all_requirements_valid
AND legal_constraints_satisfied
THEN status = UNDER_REVIEW

IF approval_conditions_satisfied
THEN status = APPROVED
```

Actions:

```text
create_permit()
submit_permit()
validate_permit()
request_document()
approve_permit()
reject_permit()
appeal_permit()
```

Metrics:

```text
processing_time
cost
rejection_rate
appeal_rate
citizen_satisfaction
```

This level of specification is the target.

---

## 6. Input → Process → Output Model

Every major capability must explicitly declare:

```text
INPUTS
PRECONDITIONS
PROCESS
DECISION LOGIC
STATE CHANGES
OUTPUTS
SIDE EFFECTS
FAILURE MODES
FEEDBACK
METRICS
```

No important functionality should exist as vague prose.

Example: Starting a company

INPUTS:

- identity
- company type
- founders
- registered address
- ownership structure

PRECONDITIONS:

- identity verified
- legal minimum requirements satisfied

PROCESS:

1. validate identity
2. validate proposed name
3. validate ownership
4. calculate registration requirements
5. create legal entity
6. create tax registration
7. create required records

OUTPUTS:

- company identifier
- legal status
- tax status
- ownership record
- compliance schedule

METRICS:

- completion time
- failure rate
- cost
- number of manual interventions

TARGET:
A legally compliant ordinary company should be creatable digitally with minimal human intervention.

---

## 7. State Model

The country itself should be represented as a state vector.

Conceptually:

```text
STATE = {
    population,
    demographics,
    health,
    education,
    employment,
    income_distribution,
    wealth_distribution,
    capital_ownership,
    housing,
    infrastructure,
    energy,
    production,
    consumption,
    government_finance,
    environment,
    technology,
    institutions,
    political_state,
    social_trust,
    security,
    international_dependencies
}
```

A policy is a transformation:

```text
STATE(t+1) = F(STATE(t), POLICY, EXTERNAL_FACTORS, RANDOMNESS)
```

The system must explicitly represent uncertainty.

No serious simulation should produce a single magical number. Prefer:

```text
expected outcome
confidence interval
best case
base case
worst case
key assumptions
```

---

## 8. Policy Model

Every proposed policy must have:

```text
Policy
├── Objective
├── Target population
├── Mechanism
├── Required resources
├── Legal authority
├── Dependencies
├── Expected benefits
├── Expected costs
├── Externalities
├── Risks
├── Alternatives
├── Simulation (with all three value frames)
├── Implementation plan
├── Metrics
├── Review date
└── Termination criteria
```

Example

```text
POLICY: Expand public housing

OBJECTIVE:
Reduce housing insecurity.

INPUTS:
capital
land
construction capacity
planning capacity

MECHANISM:
increase non‑profit housing supply

EXPECTED EFFECT:
lower housing cost pressure

RISKS:
construction inflation
land concentration
poor location
maintenance costs

METRICS:
housing cost/income
homelessness
overcrowding
construction rate
maintenance cost

REVIEW:
every 2 years
```

---

## 9. Institutional Model

Every institution must expose a machine‑readable profile.

```text
Institution
├── identity
├── legal_basis
├── mission
├── authority
├── responsibilities
├── budget
├── personnel
├── inputs
├── outputs
├── processes
├── dependencies
├── KPIs
├── risks
├── contracts
├── procurement
├── decisions
├── complaints
└── audit_history
```

The citizen should be able to answer:

What does this institution do?
Why does it exist?
Who controls it?
How much does it cost?
What does it produce?
How is it performing?
Who is accountable?

---

## 10. Public Institution Performance

Do not measure public institutions solely by popularity.

Use:

```text
INPUT EFFICIENCY
OUTPUT EFFICIENCY
OUTCOME EFFECTIVENESS
QUALITY
EQUITY
RESILIENCE
COST
TIME
CITIZEN EXPERIENCE
LONG‑TERM IMPACT
```

Example:
A hospital should not simply be rewarded for treating more patients.
Measure:

- mortality
- complications
- recovery
- waiting time
- cost
- patient experience
- accessibility
- staff conditions

Avoid Goodhart's Law:

When a measure becomes a target, it can cease to be a good measure.

Therefore every important objective should have multiple complementary indicators.

---

## 11. Economic System

The economy is modelled as interacting agents.

Agents include:

- households
- workers
- companies
- cooperatives
- investors
- banks
- governments
- social wealth funds
- universities
- consumers
- foreign entities

Each agent has:

```text
resources
constraints
preferences
capabilities
relationships
decisions
state
```

The economy is not centrally commanded.
It is modelled as:

```text
LOCAL DECISIONS
+
MARKETS
+
PUBLIC INSTITUTIONS
+
REGULATION
+
SOCIAL OWNERSHIP
+
FEEDBACK
```

---

## 12. Capital Ownership

Ownership must be a first‑class data model.

```text
Asset
├── owner
├── ownership_percentage
├── voting_rights
├── economic_rights
├── jurisdiction
├── acquisition_date
└── restrictions
```

Ownership categories:

```text
PRIVATE_PERSON
PRIVATE_COMPANY
EMPLOYEE_TRUST
COOPERATIVE
MUNICIPAL
STATE
SOCIAL_WEALTH_FUND
NONPROFIT
MIXED
```

The system should be able to calculate:

```text
capital_concentration
employee_ownership
social_ownership
wealth_distribution
ownership_mobility
```

---

## 13. Labour System

A person is not merely a worker.

Model:

```text
PERSON
├── skills
├── education
├── employment
├── income
├── capital
├── health
├── time
├── preferences
└── goals
```

Labour‑market services should support:

- skill matching
- retraining
- apprenticeships
- career transitions
- wage information
- regional demand
- entrepreneurship

AI can recommend pathways but must not silently determine someone's economic future.

---

## 14. Bureaucracy Engine

Government procedures become executable workflows.

```text
PROCESS
├── trigger
├── actors
├── inputs
├── validation
├── decisions
├── dependencies
├── deadlines
├── outputs
├── appeals
└── audit
```

Example

```text
citizen submits application
        |
        v
identity verification
        |
        v
document verification
        |
        v
legal eligibility
        |
        +---- no ---> rejection + reason + appeal
        |
       yes
        |
        v
risk assessment
        |
        v
human/automated review
        |
        v
decision
        |
        v
notification
        |
        v
audit record
```

Goal:

Reduce the administrative burden placed on citizens while increasing institutional accountability.

---

## 15. Supply Chain Graph

Represent the economy as a directed graph.

```text
Node = company / facility / resource / infrastructure
Edge = supply relationship
```

Example

```text
ore
 -> steel plant
 -> component manufacturer
 -> machine manufacturer
 -> factory
 -> distributor
 -> retailer
 -> household
```

The system should calculate:

- dependency
- concentration
- bottlenecks
- substitutability
- geographic risk
- strategic importance
- inventory resilience

This becomes a national economic resilience system.

---

## 16. Infrastructure Model

Every infrastructure asset has:

```text
Asset
├── location
├── owner
├── operator
├── capacity
├── current_load
├── condition
├── maintenance
├── expected_lifetime
├── replacement_cost
├── dependencies
├── risks
└── environmental_impact
```

This allows predictive maintenance and long‑term capital planning.

---

## 17. Energy Model

Energy must be modelled as a network:

```text
generation
 -> transmission
 -> distribution
 -> storage
 -> consumption
```

Represent:

- generation capacity
- demand
- storage
- transmission capacity
- prices
- emissions
- reliability
- imports
- strategic reserves

Policy simulations can then ask:

```text
What happens if we add 2GW nuclear?
What happens if solar doubles?
What happens if storage costs fall 50%?
What happens if industrial demand increases 30%?
```

---

## 18. Environmental Constraint Engine

Environmental variables should be represented as system constraints.

Examples:

```text
air_quality >= threshold
water_quality >= threshold
emissions <= carbon_budget
groundwater_use <= sustainable_rate
biodiversity_loss <= threshold
```

Industrial development becomes an optimisation problem:

```text
maximise economic_output

subject_to:
    ecological_constraints
    resource_constraints
    fiscal_constraints
    safety_constraints
```

---

## 19. Citizen Wellbeing Model

A citizen's wellbeing should not be reduced to income.

Conceptually:

```text
WELLBEING =
    health
  + economic_security
  + housing
  + education
  + relationships
  + autonomy
  + time
  + environment
  + safety
  + life_satisfaction
```

The exact mathematical formulation must be developed empirically.
Avoid pretending that wellbeing can be perfectly reduced to one number.
Maintain a multidimensional profile.

---

## 20. Time as a First‑Class Resource

Every economic model should track time.

For a person:

```text
24 hours
├── sleep
├── work
├── commute
├── childcare
├── household work
├── education
├── exercise
├── leisure
└── other
```

National wellbeing should include:

```text
average_work_hours
average_commute
unpaid_work
leisure_time
vacation
```

The long‑term objective is to increase productive output per unit of necessary human labour.

---

## 21. AI Agent Architecture

AI agents must operate under explicit permissions.

Agent classes:

```text
RESEARCH_AGENT
DATA_AGENT
ANALYSIS_AGENT
SIMULATION_AGENT
POLICY_AGENT
AUDIT_AGENT
CITIZEN_SERVICE_AGENT
ADMINISTRATION_AGENT
ENGINEERING_AGENT
```

Every agent must have:

```text
identity
purpose
permissions
tools
data_access
constraints
audit_log
human_owner
failure_policy
```

Agents must not possess unrestricted authority.

---

## 22. Agent Contract

Every agent should conceptually satisfy:

```text
AGENT.execute(task):

    verify_identity()

    verify_permissions()

    load_context()

    validate_inputs()

    execute()

    validate_output()

    record_reasoning_summary()

    record_actions()

    return result
```

Do not require storage of private chain‑of‑thought.
Store:

- inputs
- outputs
- tools used
- decisions made
- relevant evidence
- policy/rule references
- confidence
- timestamps
- human approvals

---

## 23. Transparency Model

Every consequential public action should produce an audit trail.

```text
WHO
WHAT
WHEN
WHY
UNDER_WHICH_RULE
USING_WHICH_DATA
AUTHORISED_BY_WHOM
RESULT
```

Public records should expose appropriate information while protecting personal privacy.
Transparency must not equal indiscriminate surveillance.

---

## 24. Security Model

Security is a system property.

Requirements:

- least privilege
- zero‑trust principles
- strong authentication
- encryption
- immutable audit trails where appropriate
- data minimisation
- separation of duties
- independent security audits
- disaster recovery
- offline fallback for critical functions

Critical public systems must continue operating when individual services fail.

---

## 25. Failure Philosophy

Assume every subsystem eventually fails.

The system must model:

```text
failure
degradation
recovery
fallback
manual override
disaster recovery
```

No critical process should depend on a single service.

---

## 26. Anti‑Concentration Architecture

The system must explicitly detect concentration of power.

Track concentration in:

- capital
- land
- media
- political office
- infrastructure
- data
- technology
- supply chains
- financial institutions

Potential indicators:

```text
HHI
market_share
ownership_concentration
political_influence
data_concentration
supplier_concentration
```

The system should flag dangerous concentrations without automatically deciding that concentration is illegal.

---

## 27. Democratic Decision Model

Political decisions should be represented as:

```text
PROBLEM
 -> OPTIONS
 -> EVIDENCE
 -> MODELS
 -> SIMULATION
 -> PUBLIC DISCUSSION
 -> DECISION
 -> IMPLEMENTATION
 -> EVALUATION
 -> REVIEW
```

Citizens should be able to inspect the chain.
The platform should make disagreement explicit.
Different models should be allowed to produce different forecasts.

---

## 28. Policy Evaluation

Every major intervention must answer:

```text
What problem are we solving?

What would happen without intervention?

What alternatives exist?

What will it cost?

Who benefits?

Who loses?

What are the risks?

What are the unintended effects?

How will success be measured?

When will we review it?

What evidence would cause us to terminate it?
```

This is mandatory.

---

## 29. Scientific Epistemology

The system must distinguish:

```text
FACT
ESTIMATE
ASSUMPTION
MODEL
PREDICTION
VALUE JUDGMENT
POLITICAL CHOICE
```

These must never be mixed.

Example:

```text
FACT:
Unemployment is X%.

ESTIMATE:
Policy may create Y jobs.

ASSUMPTION:
Demand remains constant.

MODEL:
Economic simulation version 3.

VALUE JUDGMENT:
We consider employment worth the fiscal cost.

POLITICAL DECISION:
Implement policy.
```

This distinction is essential for intellectual honesty.

---

## 30. Continuous Improvement

The system is never "finished."
Use:

```text
OBSERVE
MEASURE
COMPARE
HYPOTHESISE
SIMULATE
IMPLEMENT
EVALUATE
LEARN
REVISE
```

Policies are experiments at societal scale.
Where possible, use:

- pilot programmes
- randomised trials
- natural experiments
- controlled comparisons
- longitudinal studies
- causal inference

Do not change entire systems blindly when smaller experiments are possible.

---

## 31. Software Architecture Principle

> Merge note (Section 0.1): this section's original framing below ("not necessarily physically fragmented") is superseded by Section 54's explicit decision to fragment along domain boundaries from day one. Read them together, not as alternatives — Section 54 carries the decision and the rationale; the domain-boundary discipline below still governs how each service is scoped.

The conceptual architecture should be microservice‑ready from day one, but not necessarily physically fragmented from day one.
The first architectural boundary should be domain boundaries, not individual CRUD tables.

Recommended conceptual structure:

```text
platform/
├── identity/
├── institutions/
├── governance/
├── economy/
├── public-services/
├── infrastructure/
├── supply-chain/
├── environment/
├── human-development/
├── public-finance/
├── justice/
├── defense/
├── diplomacy/
├── data/
├── ai/
├── measurement/
├── audit/
├── workflows/
├── simulation/
└── citizen-interface/
```

Each domain owns its:

- models
- rules
- processes
- APIs
- events
- tests
- documentation

Avoid a shared database that turns "microservices" into distributed monoliths.

---

## 32. Domain Communication

Prefer:

```text
commands
queries
events
```

over direct database coupling.

Example:

```text
CompanyRegistered
    |
    +--> Tax Service
    |
    +--> Employment Service
    |
    +--> Statistics Service
    |
    +--> Ownership Registry
```

This allows domains to evolve independently.

---

## 33. Event Model

Important real‑world changes become events.

Examples:

```text
CitizenRegistered
CompanyCreated
EmployeeHired
CompanyClosed
PropertyTransferred
PermitSubmitted
PermitApproved
HospitalAdmissionCreated
SchoolEnrolmentCreated
InfrastructureFailureDetected
PolicyApproved
PolicyImplemented
PolicyEvaluated
BudgetAllocated
ProcurementAwarded
TreatyRatified
TroopDeployed
```

Events create the historical record needed for analytics and audit.

---

## 34. Data Architecture

Use a canonical ontology.

Important entities should have globally consistent definitions.

Example:

```text
Person
Organisation
Institution
Company
Asset
Property
Location
Resource
Product
Service
Transaction
Policy
Law
Court
Dispute
Tax
Treasury
Procurement
Procedure
Process
Decision
Budget
Metric
Event
Capability
Skill
Job
Infrastructure
SupplyChain
Environment
Treaty
MilitaryUnit
```

Never allow five services to define "company" five different ways without an explicit mapping.

---

## 35. Repository Structure

Initial repository:

```text
/
├── CLAUDE.md
├── AGENTS.md
├── README.md
├── LICENSE
│
├── docs/
│   ├── system/
│   ├── domains/
│   ├── architecture/
│   ├── ontology/
│   ├── policies/
│   ├── simulations/
│   └── decisions/
│
├── specs/
│   ├── entities/
│   ├── events/
│   ├── commands/
│   ├── queries/
│   ├── workflows/
│   ├── rules/
│   └── metrics/
│
├── services/
│   ├── identity/
│   ├── institutions/
│   ├── governance/
│   ├── economy/
│   ├── public-services/
│   ├── infrastructure/
│   ├── supply-chain/
│   ├── environment/
│   ├── human-development/
│   ├── public-finance/
│   ├── justice/
│   ├── defense/
│   ├── diplomacy/
│   ├── data/
│   ├── ai/
│   ├── measurement/
│   ├── audit/
│   ├── workflows/
│   └── simulation/
│
├── agents/
│   ├── research/
│   ├── engineering/
│   ├── data/
│   ├── policy/
│   ├── simulation/
│   └── audit/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── contract/
│   ├── simulation/
│   └── system/
│
└── infrastructure/
    ├── deployment/
    ├── observability/
    ├── security/
    └── disaster-recovery/
```

---

## 36. Agent Development Rules

Any AI agent working on this repository must:

1. Read CLAUDE.md.
2. Read relevant domain documentation.
3. Identify the bounded context before changing code.
4. Never invent domain requirements.
5. Never silently change system rules.
6. Update specifications when behaviour changes.
7. Add tests for new behaviour.
8. Preserve backward compatibility where possible.
9. Record architectural decisions.
10. Treat security/privacy as requirements, not afterthoughts.
11. Never introduce technology merely because it is fashionable.
12. Prefer the simplest technology satisfying the requirement.
13. Never bypass domain boundaries for convenience.
14. Never create hidden global state.
15. Never couple services through direct database access.
16. Never allow an AI agent to grant itself permissions.
17. Clearly distinguish facts, assumptions, and proposed designs.
18. When requirements conflict, stop and document the conflict.
19. Every new capability must have explicit inputs, outputs, failure modes, and metrics.
20. Every major feature must be decomposable into atomic testable units.
21. **Validate all generated code and schemas against the canonical Ontology before committing.**

---

## 37. Definition of Done

A feature is not complete when code compiles.

A feature is complete when:

```text
[ ] Requirement defined
[ ] Domain identified
[ ] Inputs defined
[ ] Outputs defined
[ ] State transitions defined
[ ] Rules defined
[ ] Failure modes defined
[ ] Security requirements defined
[ ] Privacy requirements defined
[ ] API/event contract defined
[ ] Tests written
[ ] Metrics defined
[ ] Documentation updated
[ ] Audit requirements defined
[ ] Operational requirements defined
```

---

## 38. Development Sequence

Do NOT start by implementing the entire country.

Start with the smallest useful vertical slice.

Recommended progression

**Phase 0 – Ontology**
Define: Person, Organisation, Institution, Asset, Location, Event, Policy, Process, Metric.
*Output:* Machine-readable YAML/JSON schemas for all core entities (see Section 47).

**Phase 1 – Institution Registry**
Build: institutions, responsibilities, budgets, personnel, outputs, relationships.

**Phase 2 – Process Registry**
Map: permits, applications, approvals, obligations, appeals.

**Phase 3 – Public Transparency**
Build: budgets, procurement, KPIs, decisions, audit trails.

**Phase 4 – Citizen Interface**
Allow citizens to: discover services, understand procedures, submit requests, track cases, provide feedback.

**Phase 5 – Economic Graph**
Map: companies, ownership, employment, supply chains, capital.

**Phase 6 – Measurement**
Create national and institutional metrics.

**Phase 7 – AI**
Add: search, summarisation, anomaly detection, recommendations, workflow automation.

**Phase 8 – Simulation**
Create policy sandbox.

**Phase 9 – Digital Twin**
Integrate domains.

**Phase 10 – Real‑world pilots**
Test individual institutions/processes before attempting national‑scale deployment.

---

## 38.1 Section Priority Tiering (Merge Note)

This document specs a very large surface area. Not all of it is next. Tiered against Section 38's own phases:

```text
NOW (Phase 0-2, blocks everything else):
    Section 47 Core Ontology -- only 3 of ~30 named entities have schemas
    Section 9 / Section 49 Institution + Officeholder model
    Section 14 Process & Bureaucracy (permits)
    Section 0.2 checklist, Section 38.1 (this section) -- process, not product

NEXT (Phase 3-6, buildable once NOW ships):
    Section 13 Public Transparency, Section 16 Citizen Interface,
    Section 48 Economic Graph, Section 51 Basic Services baselines
    (as configuration -- see Section 0.1), Section 50 Voting
    (low-stakes tier only, per 50.1)

LATER (Phase 7-10, genuinely useful but not urgent):
    Section 60 Edge AI / Simulation, Section 61 Computational Law,
    Section 66 Adoption Path pilots

DEFER (no near-term dependency on these; spec them when something else
needs them, not before):
    D19/D20 (Defense, Diplomacy), Sections 57-59 (Split-plane, SSI,
    Sagas -- real architecture, but for a scale this project isn't at
    yet), Section 62 Treasury ledger, Sections 71-73 (red-teaming,
    differential privacy, compute governance)
```

Anyone picking a task -- human or AI -- should default to NOW, only take NEXT with a stated reason, and treat LATER/DEFER work as speculative until something in NOW or NEXT actually requires it.

---

## 39. Atomic Decomposition Rule

Whenever someone says:

"We need a healthcare system."

Reject the statement as an implementation requirement.

Decompose:

```text
Healthcare
├── provider registry
├── patient identity
├── appointment
├── referral
├── diagnosis
├── prescription
├── medication
├── hospital
├── insurance/payment
├── emergency
├── laboratory
├── imaging
├── medical record
├── public health
├── workforce
├── procurement
├── capacity
├── outcomes
└── audit
```

Then decompose again.

Example:

```text
Appointment
├── patient
├── provider
├── location
├── specialty
├── availability
├── booking
├── cancellation
├── confirmation
├── reminder
└── attendance
```

Then:

```text
Booking
├── authenticate
├── search availability
├── select slot
├── validate eligibility
├── reserve slot
├── emit AppointmentBooked
└── notify participants
```

Eventually:

```text
validateEligibility()
```

becomes an atomic function with:

```text
inputs
preconditions
rules
outputs
errors
tests
```

This is the desired decomposition strategy.

---

## 40. The System Development Algorithm

The entire project can itself be developed algorithmically.

```text
while system_is_incomplete:

    identify_problem()

    define_desired_outcome()

    define_constraints()

    identify_actors()

    identify_resources()

    identify_inputs()

    identify_outputs()

    define_state()

    define_process()

    define_rules()

    define_events()

    define_failure_modes()

    define_metrics()

    define_security()

    define_privacy()

    decompose_if_not_atomic()

    implement_smallest_unit()

    test()

    simulate()

    integrate()

    observe()

    evaluate()

    update_model()
```

This loop applies to both software development and institutional design.

---

## 41. Technology Selection Rule

Technology comes after the system model.

For every technology choice:

```text
REQUIREMENT
    ↓
CONSTRAINTS
    ↓
ARCHITECTURAL OPTIONS
    ↓
TRADEOFF ANALYSIS
    ↓
TECHNOLOGY SELECTION
```

Never:

```text
"I like Kubernetes, therefore we need Kubernetes."
```

or:

```text
"AI agents are popular, therefore every service should be an agent."
```

Technology must serve the system.

---

## 42. Microservice Rule

Microservices are an architectural implementation detail.

The conceptual system must be modular regardless of deployment strategy.

A domain may begin as:

```text
one deployable service
```

while preserving:

```text
domain boundary
API boundary
data ownership
event contracts
```

Later it can become:

```text
multiple independently deployed services
```

without rewriting the domain.

Do not split services merely to obtain a high service count.

Split when there is a real reason:

- independent scaling
- independent deployment
- strong ownership boundary
- security boundary
- failure isolation
- distinct lifecycle
- distinct data responsibility

---

## 43. Non‑Negotiable Invariants

The system must preserve:

1. Human rights
2. Due process
3. Privacy
4. Democratic legitimacy
5. Separation of powers
6. Institutional accountability
7. Auditability
8. Data provenance
9. Reversibility where possible
10. Human appeal
11. Security
12. Scientific honesty
13. Explicit uncertainty
14. No hidden political authority in software
15. No autonomous AI sovereignty

---

## 44. Project North Star

The final system should allow a citizen, researcher, administrator, journalist, engineer, or policymaker to ask:

What is happening?
Why is it happening?
What caused it?
Who is responsible?
What resources are being consumed?
What alternatives exist?
What would happen if we changed the policy?
What does the evidence say?
How confident are we?
What can I personally do?

And receive an answer that is:

- traceable
- evidence‑backed
- explainable
- reproducible
- auditable
- privacy‑preserving

---

## 45. First Engineering Deliverable

Before writing application code, create:

```text
SYSTEM_SPEC.md
DOMAIN_MAP.md
ONTOLOGY.md
EVENT_CATALOG.md
PROCESS_CATALOG.md
METRIC_CATALOG.md
SECURITY_MODEL.md
DATA_GOVERNANCE.md
ARCHITECTURE.md
ADR/
```

Then select the technology stack.

The first software is therefore not the website.
The first software is the formal model of the system.

---

## 46. Guiding Principle

Build the system the same way an engineer would build a bridge.

Do not start with:

"I want a bridge."

Start with:

```text
What load?
What distance?
What materials?
What environment?
What safety factor?
What failure modes?
What maintenance?
What constraints?
What tolerances?
What testing?
What cost?
```

Then build.

For society:

```text
What outcome?
What resources?
What constraints?
What actors?
What incentives?
What institutions?
What feedback?
What failure modes?
What measurements?
What safeguards?
What implementation?
```

Then build.

Do not confuse a desirable vision with an executable system specification.

---

## 47. Immediate Next Step: The Core Ontology

The next artifact is the System Ontology. Before choosing databases or writing APIs, define the nouns and relationships that the entire system understands.

### 47.1 The Ontology Schema Language

The ontology is defined using a strict, machine-readable schema (YAML/JSON Schema). Every entity must declare its properties, relationships, states, and invariants.

### 47.2 Core Ontology Examples

**Entity: Institution**
```yaml
Entity: Institution
Version: 1.0.0
Description: A legally recognized public, private, or social organization with defined authorities and responsibilities.
Properties:
  identity:
    type: DID (Decentralized Identifier)
    required: true
    description: "The cryptographic trust anchor for the institution."
  legal_basis:
    type: Array<StatuteReference>
    description: "The versioned law or charter granting authority."
  ownership_type:
    enum: [ STATE, MUNICIPAL, COOPERATIVE, NONPROFIT, PRIVATE, MIXED ]
  responsibilities:
    type: Array<DomainEvent>
    description: "The events this institution is authorized to emit."
  status:
    enum: [ ACTIVE, SUSPENDED, DEPRECATED, DISSOLVED ]
Relationships:
  parent_authority: DID
  audited_by: DID
  jurisdiction: Location
Invariants:
  - "An institution cannot emit an event outside its declared responsibilities."
  - "An institution must have at least one valid legal_basis."
```

**Entity: Person**
```yaml
Entity: Person
Version: 1.0.0
Description: A living human being recognized by the system.
Properties:
  identity:
    type: DID
    required: true
  biometric_commitment:
    type: Hash
    description: "Zero-knowledge commitment for Sybil resistance."
  status:
    enum: [ ALIVE, DECEASED, EMIGRATED ]
Relationships:
  household: Household
  legal_guardian: Person (conditional)
Invariants:
  - "A Person cannot be deleted, only transitioned to DECEASED or EMIGRATED."
```

**Entity: Policy**
```yaml
Entity: Policy
Version: 1.0.0
Description: A rule or intervention designed to transform the State vector.
Properties:
  identity: UUID
  objective: String
  value_frames:
    type: Array<Enum>
    enum: [ UTILITARIAN, RAWLSIAN, PARETO ]
    required: true
  mechanism: ExecutableLogic
  status:
    enum: [ DRAFT, SIMULATING, APPROVED, ACTIVE, SUNSET, REPEALED ]
Relationships:
  authored_by: Institution
  affects_domains: Array<Domain>
Invariants:
  - "A Policy cannot transition to ACTIVE without passing simulation under all three value_frames."
```

Once this ontology exists and is validated, the architecture becomes substantially easier to reason about.

---

## 48. Economic System Design – Explicit Mechanisms

The platform must be able to model, simulate, and compare any mix of economic mechanisms.

### 48.1 Ownership Forms

The system natively supports:

- Private ownership – individuals or corporations.
- Social ownership – state, municipal, or social wealth funds.
- Cooperative ownership – worker‑owned or consumer‑owned.
- Mixed ownership – joint ventures, public‑private partnerships.

Each ownership form has a defined set of rights and obligations that can be adjusted through policy.

### 48.2 Coordination Mechanisms

- Markets – price signals, voluntary exchange.
- Central planning – direct allocation of resources.
- Indicative planning – targets with market implementation.
- Participatory budgeting – citizens allocate portions of public funds.

All are treated as tools to achieve outcomes. The system does not prescribe one as "correct"; it evaluates each combination against the objective function.

### 48.3 Wealth Distribution and Social Dividends

- All citizens may receive a universal basic dividend from social wealth funds (e.g., sovereign wealth, natural resource rents).
- The platform tracks capital ownership concentration and can simulate policies such as:
  - employee stock ownership plans (ESOPs)
  - sovereign wealth funds
  - worker cooperatives
  - inheritance taxes
  - public investment funds

### 48.4 Simulation Use Case

"What if we transitioned 30% of large‑cap companies to worker‑owned cooperatives over 10 years?"
The system simulates effects on productivity, income distribution, innovation, and employment under all three value frames.

---

## 49. Political Structure and Official Accountability

### 49.1 Elected Officials – Skills and Performance

While democratic elections remain the foundation for legitimacy, eligibility for public office should require demonstrated competence in relevant domains (e.g., economics, law, public administration, environmental science). This can be assessed via:

- formal education
- professional experience
- public examinations
- peer review

Performance obligations:

- Each official publishes a quarterly activity report detailing decisions, actions, resources used, and outcomes.
- Reports are machine‑readable and auditable.
- Citizens can submit performance reviews and initiate recall procedures if predefined thresholds are met (e.g., signature petition + evidence of failure).

### 49.2 Recall and Removal

- Recall triggers can be:
  - demonstrated misconduct
  - persistent failure to meet measurable targets
  - loss of confidence (via citizen petition)
- The process is transparent and includes a hearing and appeals mechanism.
- If removed, a replacement is selected through an expedited election or appointment process.

Failure modes this trigger design must guard against explicitly (Section 0.1):

```text
threshold too low (a single petition, or "loss of confidence" alone)
    -> instability; removal goes to whoever can mobilize a campaign fastest,
       which is not necessarily "the people" -- it can just as easily be a
       well-funded opponent or a coordinated harassment campaign
threshold too high
    -> recreates the unaccountable-official problem this mechanism exists
       to fix
assessment/review body captured by the institution it oversees
    -> the whole mechanism is defeated regardless of the threshold
```

The trigger should require both a signature/petition threshold and independent verification that the underlying claim (misconduct, missed targets) actually holds, plus a cooling-off period before removal takes effect, so a single bad news cycle or a single well-organized campaign is not sufficient on its own. The officeholder retains a right to respond before the decision is final (Section 43, invariant 10: human appeal).

### 49.3 Separation of Powers

The system enforces a strict separation:

- Legislative – sets policies and laws.
- Executive – implements and administers.
- Judicial – interprets and enforces.
- Audit – independent oversight.

No single role or institution can dominate.

---

## 50. Online Voting and Democratic Participation

### 50.1 Secure Digital Voting

- Online voting is the primary mode immediately for low-stakes, reversible decisions (participatory budgeting, non-binding consultations, platform/institutional governance, Section 49-scale recalls). For binding national and local elections, online voting is the primary *convenience* layer (registration, information, ballot marking) backed by a voter-verified paper trail or equivalent until the coercion-resistance gap described in 50.1.1 is closed. See Section 0.1.
- Security requirements:
  - end‑to‑end verifiability
  - voter anonymity via cryptographic techniques (e.g., homomorphic encryption or zero‑knowledge proofs)
  - audit trails for every vote (without revealing voter‑choice linkage)
  - resistance to coercion and fraud

#### 50.1.1 What's Actually Solved Today

A voting system needs, simultaneously: secrecy, integrity, voter-eligibility verification, coercion-resistance, availability, and public auditability. As of this writing, pure online voting has not solved all six at once for nation-scale binding elections. The open gap is specifically coercion-resistance and receipt-freeness under real conditions -- someone voting over your shoulder, or for payment -- separate from whether the cryptographic tally itself can be made correct and verifiable, which is much further along (homomorphic tallying and zero-knowledge proofs, both mentioned above, are real and largely do work for integrity and anonymity). This is why 50.1 splits the rollout by stakes instead of declaring the whole problem solved uniformly.

- Accessibility: mobile‑friendly, multi‑language, assistive technology support.

### 50.2 Participatory Mechanisms

- Participatory budgeting: citizens directly allocate a percentage of public funds to local projects.
- Deliberative polls: randomly selected citizens discuss issues and provide input.
- Referendums on major policy changes.

All participation is logged (with privacy) and feeds back into the state model.

### 50.3 Lower Costs, Higher Turnout

- Online voting drastically reduces logistical overhead.
- Early pilots show increased turnout, especially among younger and mobility‑constrained demographics.

---

## 51. Basic Services – Education and Healthcare

The system defines minimum universal standards for essential services, with the goal of guaranteeing a dignified life for every citizen.

### 51.1 Education

Core objectives:

- Literacy, numeracy, and critical thinking.
- Digital and media literacy.
- Civic education (understanding of rights, institutions, and democratic processes).
- Physical and mental health education.
- Basic financial and economic literacy.

Standards:

- Universal access from pre‑primary through tertiary (or vocational) education.
- Curriculum is periodically reviewed by independent experts and updated based on evidence.
- Measurable outcomes:
  - standardised test scores (with contextualisation for equity)
  - graduation rates
  - student wellbeing surveys
  - labour market integration rates

### 51.2 Healthcare

Core objectives:

- Preventive care, primary care, emergency care, chronic disease management, and mental health.
- Universal access with no financial barrier at point of use.
- Evidence‑based protocols and continuous quality improvement.

Standards:

- Minimum service levels defined for each region (urban/rural).
- Public health surveillance and outbreak response.
- Measurable outcomes:
  - life expectancy
  - infant mortality
  - disease incidence
  - patient satisfaction
  - wait times
  - cost efficiency

---

## 52. Environmental–Industrial Balance

### 52.1 Constraint‑Based Optimisation

The system treats environmental limits as hard constraints in all economic and infrastructure planning.

Key constraints:

- Carbon budget (aligned with Paris Agreement / science‑based targets)
- Air and water quality thresholds
- Biodiversity preservation indices
- Land use and soil health
- Resource depletion rates (non‑renewable)

### 52.2 Industrial Policy

- Industrial development is optimised to maximise economic output within those constraints.
- The simulation engine can evaluate trade‑offs:
  - "What is the optimal energy mix that meets demand while minimising emissions and cost?"
  - "Which industrial sectors offer the highest employment per unit of carbon?"
- Policies can include carbon pricing, emission trading, green subsidies, and R&D incentives.

### 52.3 Dynamic Adjustment

- Constraints are periodically updated as scientific understanding improves and technologies evolve.
- The system supports adaptive management – policies are adjusted based on real‑time environmental data.

---

## 53. Empowerment and Anti‑Authoritarian Safeguards

### 53.1 Decentralisation

- Power is distributed across multiple levels:
  - national
  - regional
  - municipal
  - local communities
- No single level can unilaterally override fundamental rights.

### 53.2 Human Oversight of Automation

- All AI‑generated recommendations or decisions that affect individuals or public policy must be:
  - reviewed by a human with appropriate authority
  - explainable in plain language
  - appealable through a judicial or administrative process

### 53.3 Checks and Balances

- The platform enforces the four‑eyes principle for sensitive actions (e.g., budget allocations, permits, surveillance access).
- Independent ombudsman and audit institutions have unrestricted read‑only access to all relevant data (with privacy protections).

### 53.4 Privacy as a Right

- Data minimisation: collect only what is strictly necessary.
- Purpose limitation: data cannot be repurposed without explicit consent or a court order.
- Citizens can access, correct, and delete their data (subject to legal retention requirements).

---

## 54. Microservices‑First Architecture (Reinforced)

Contrary to the common advice of starting monolithic, this project begins with microservices to enforce domain boundaries from day one.

> This is the decision referenced from Section 31's merge note — treat this section, not Section 31's original paragraph, as authoritative on when to fragment.

### 54.1 Why Microservices First

- Forces clear domain boundaries and data ownership.
- Prevents accidental tight coupling.
- Enables independent scaling, deployment, and team ownership.
- Facilitates plug‑and‑play replacement of components as technology evolves.
- Supports gradual decentralisation without massive rewrites.

### 54.2 Implementation Guidelines

- Each domain is a separate service (or set of services) with its own database.
- Communication strictly through well‑defined APIs (REST/gRPC) and asynchronous events (Kafka/RabbitMQ).
- Use API gateways and service discovery for external access.
- Event sourcing and CQRS are preferred for domains with complex state (e.g., governance, economy).

### 54.3 Start Small, Scale Later

- Phase 0 – ontology is shared across services.
- Phase 1 – implement the Institution Registry service first.
- Phase 2 – add Process Registry, etc.
- Each service is independently deployable from the beginning.

---

## 55. AI Code Generation and Expansion

### 55.1 Role of AI Agents in Development

This repository is designed to be AI‑friendly – an AI agent (like Claude) can read CLAUDE.md and automatically generate or extend the platform.

Allowed AI activities:

- Generate new service skeletons following domain boundaries.
- Write entity definitions, event schemas, and API contracts.
- Implement atomic functions with tests.
- Simulate policies and generate reports.
- Refactor code while preserving behaviour.

Prohibited AI activities:

- Inventing new domain requirements without human approval.
- Bypassing security or privacy constraints.
- Deploying without passing all tests and compliance checks.
- Altering the system ontology without updating all dependent services.

### 55.2 How AI Agents Use This File

1. Read CLAUDE.md to understand the system philosophy, structure, and rules.
2. Locate the relevant domain and service in the repository.
3. Identify the current task (e.g., add a new permit type) and decompose it into atomic units.
4. Generate code, tests, and documentation.
5. Update the relevant specification files (e.g., EVENT_CATALOG.md).
6. Submit a pull request for human review.

### 55.3 Continuous Documentation

- Every change must be reflected in the specification documents.
- AI agents are responsible for updating documentation alongside code.
- The system always has an up‑to‑date, machine‑readable blueprint.

---

## 56. Vision for the Final System

When complete, the platform will allow a citizen, researcher, or policymaker to explore the entire socioeconomic system as an interactive, transparent, and evidence‑based simulation – and then gradually implement improvements in the real world.

The ultimate measure of success:

Does the system consistently produce better outcomes for human flourishing than the alternative, while respecting liberty, democracy, and sustainability?

If yes, it becomes a reference implementation for a new generation of governance.

---

## 57. Split‑Plane Architecture (Anti‑Fragility & Local Autonomy)

To prevent the platform from becoming a single point of failure or a centralised authoritarian control surface, every domain must implement a strict **Control Plane / Runtime Plane** separation.

### 57.1 Control / Management Plane

Responsible for:

- global policy definition and rule distribution
- ontology and schema versioning
- cryptographic key distribution and trust anchors
- aggregate analytics, digital twin, and macro‑simulation
- national‑level measurement and evaluation
- inter‑domain coordination contracts

The Control Plane never executes citizen‑facing or institution‑facing transactions. It only defines, validates, and distributes rules and models.

### 57.2 Runtime / Execution Plane

Responsible for actual transactional processing at the edge (municipalities, hospitals, courts, local agencies, cooperatives, private institutions).

- Each Runtime node hosts containerised instances of the required domain microservices.
- Runtime nodes hold the last known valid policy snapshot and ontology.
- All local state (permits, admissions, payroll, case files, etc.) lives primarily on the Runtime node that owns the jurisdiction or institution.

#### 57.2.1 Hardware & Container Constraints (NEW in v0.6)
To prevent hardware monopolies and minimize the attack surface on distributed municipal or institutional nodes, the Runtime execution environment enforces strict physical and logical constraints:
- **Rootless Containerization**: Runtime nodes must use rootless, daemonless container architectures (e.g., Podman). A compromised local service cannot escalate to host-level control, preserving the integrity of the local policy snapshot.
- **CPU-Optimized Edge Inference**: Relying on GPU clusters creates a massive supply chain vulnerability and centralization risk. Municipal edge nodes are strictly specified for high-core-count CPU inference with high memory capacity (e.g., 12+ core processors, 64GB+ RAM). This ensures Runtime nodes can run quantized, open-weight models entirely locally.
- **Topology Emulation**: Before physical deployment, the split-plane design must be validated using standard infrastructure-as-code (IaC) topologies (e.g., Docker Compose, Ansible, Terraform) to emulate control-to-runtime synchronization and network partitioning.

### 57.3 Offline Survivability (Hard Requirement)

If the Control Plane is unreachable, compromised, or under maintenance:

- Runtime nodes continue to operate using the last cryptographically signed policy snapshot.
- Critical processes (hospital admission, emergency permits, local payments, identity verification against local credentials) remain available.
- New events are queued locally with a `PENDING_SYNC` state.
- When connectivity is restored, events are replayed under the Saga pattern (Section 59) and reconciled.

Failure mode: A Runtime node that cannot obtain a fresh signed policy after a defined grace period must enter a degraded but still functional mode and surface a public warning. It must never silently accept unsigned rules.

### 57.4 Trust Root and Policy Snapshots

The trust root consists of a quorum of 7 independent institutions:

1. Supreme Court
2. Parliament / Legislature
3. National Audit Office
4. Ombudsman
5. Council of Regional Representatives
6. Civil Society Council (elected by NGOs)
7. Technical Committee (independent experts)

Requirement: Any policy snapshot must be signed by at least 5 of these 7 institutions to be valid.

Snapshot format: (canonical)

```yaml
Snapshot:
  version: "2024-03-15T10:30:00Z"
  ontology_hash: sha256(ontology.json)
  policy_hashes: [sha256(policy1), sha256(policy2), ...]
  trust_root_hash: sha256(trust_root_manifest)
  expiry: "2024-03-22T10:30:00Z"   # max 7 days unless renewed
  signatures: [sig1, sig2, sig3, sig4, sig5]  # at least 5
```

### 57.5 Invariants

- No Runtime node may accept a policy update that fails cryptographic verification against the current trust root.
- No Control Plane component may hold the authoritative transactional state of any local institution.
- Local institutions retain the legal and technical ability to operate under last‑known‑good rules.

This architecture models the real world: the centre writes the law; the periphery executes it and survives when the centre is temporarily unavailable.

---

## 58. Self‑Sovereign Identity (SSI) & Zero‑Knowledge Verification

A central database of all citizen attributes is a surveillance apparatus. Identity must be held by the individual.

### 58.1 Decentralised Identifiers (DIDs)

- Every person, organisation, and institution holds a self‑sovereign digital identity in a secure wallet under their control.
- Domain D01 (Identity & Access) acts as a **credential issuer and verifier**, not as a central store of all citizen activity.
- The platform never becomes the sole holder of identity data.

### 58.2 Zero‑Knowledge Proofs (ZKPs)

Services request proofs of predicates, never raw attributes, whenever possible.

Example:
A citizen applies for a local housing programme that requires “age ≥ 18 AND resident of County X”.

- The citizen’s wallet produces a zero‑knowledge proof that the predicates are true.
- The service receives only TRUE/FALSE (plus a validity period and issuer signature).
- Exact birth date and exact address are never transmitted.

### 58.3 Data Minimisation by Cryptography

- Purpose limitation and data minimisation are enforced at the protocol level, not merely by policy.
- When a raw attribute is required by law (e.g., for taxation or criminal justice), the request must be logged, justified, and subject to audit and appeal.
- Citizens can selectively disclose credentials and revoke them.

### 58.4 Initial Identity Issuance

A person's first credential is issued through a distributed trust process:

1. Multiple institutions (birth registry, tax authority, health service) cross‑validate the person's physical existence and issue partial credentials.
2. The person assembles these partial credentials into a full SSI wallet.
3. No single institution holds the full identity record.

### 58.5 Sybil Resistance

To prevent one person from creating multiple identities, the system uses a zero‑knowledge uniqueness proof:

- The citizen's wallet produces a proof that a cryptographic commitment (e.g., to a biometric hash) is unique within the entire credential space, without revealing the underlying data.
- This proof is computed against a public accumulator maintained by the Identity domain.

### 58.6 Coercion Protection

Citizens can maintain a panic wallet – a secondary wallet that appears valid but, when used, silently alerts an ombudsman and triggers a review. This helps protect against coercion.

### 58.7 Failure & Recovery

- Loss of a wallet is treated as a recoverable identity event with multi‑factor recovery paths defined by the citizen and backed by institutional attestations.
- Compromised issuers are revoked via the Control Plane trust anchors; Runtime nodes refuse credentials from revoked issuers.

This design makes mass surveillance technically expensive and legally visible.

---

## 59. Distributed Transactions — Saga Pattern & Eventual Consistency

Because domains are independent microservices with separate databases, no single ACID transaction can span Identity, Economy, Bureaucracy, and Public Services.

### 59.1 Saga Pattern (Mandatory for Multi‑Domain Workflows)

Complex workflows (company formation, permit issuance with fee payment, benefit eligibility + payment, etc.) are implemented as Sagas.

- Each local step executes its own transaction and publishes a domain event (`IdentityVerified`, `TaxRecordCreated`, `PermitApproved`, …).
- On success the Saga advances; on failure the Saga emits compensating events that reverse prior steps.
- Compensating actions are first‑class, idempotent, and themselves audited.

Example (simplified company registration):

```text
IdentityVerified
  → OwnershipRecordCreated
    → TaxRegistrationCreated
      → CompanyRegistered
        → (on any failure) emit compensating events in reverse order
```

### 59.2 Idempotency and Duplicate Handling

Every event MUST include:

```text
event_id: UUID (immutable)
event_timestamp: ISO 8601
sequence_number: Monotonically increasing per Saga
retry_count: 0..N
```

Receivers MUST store processed event_ids for at least 90 days and reject duplicates.

### 59.3 Orchestration vs Choreography

- Prefer choreography (event‑driven) for loosely coupled domains.
- Use a lightweight orchestrator only when the business process requires explicit coordination and visibility.
- The orchestrator itself must be a Runtime‑plane service that can continue under last‑known rules.

### 59.4 Eventual Consistency & Citizen Experience

- The Citizen Interface must surface intermediate states (`PENDING_NETWORK_CONSENSUS`, `COMPENSATING`, `PARTIALLY_APPLIED`) rather than pretending every operation is instantaneous and atomic.
- Timeouts, retries, and dead‑letter queues are mandatory.
- Every Saga has a defined maximum duration and an escalation path to human review.

### 59.5 Invariants

- No domain may leave another domain in an inconsistent state without a compensating path.
- All Saga steps and compensations are recorded in the immutable audit trail (Section 23).
- Runtime nodes that are offline queue Saga steps and reconcile on reconnection.

Without Sagas the microservices architecture will eventually produce corrupted cross‑domain state (permit approved, fee unpaid; company registered, tax record missing).

---

## 60. Edge AI & Algorithmic Pluralism

Centralised AI creates both a single point of failure and a concentration of power. Intelligence must be distributed.

### 60.1 Local / Edge Computation

- Simulation agents, anomaly detectors, policy analysers, and recommendation engines are designed to run on the hardware available to municipalities and institutions (quantised open‑weights models, CPU‑friendly inference).
- Runtime nodes can execute decision‑support workloads without continuous dependence on central cloud compute.
- Only aggregate, privacy‑preserving results (or explicit authorised queries) flow upward to the Control Plane.

### 60.2 Algorithmic Pluralism (Hard Requirement for D15)

Domain D15 (Simulation / Digital Twin) must never rely on a single model or a single training paradigm.

- Multiple independent models (different assumptions, different economic paradigms, different training data, different architectures) run the same policy scenario.
- Results are reported as an ensemble with explicit disagreement metrics.
- High agreement increases confidence; material disagreement is surfaced as uncertainty and triggers deeper human review.

Example:
A housing‑supply policy is evaluated by both a market‑optimisation model and a cooperative‑ownership model. Convergence on positive outcomes raises confidence; divergence highlights the assumptions that matter.

### 60.3 Model Arbitration

When models disagree:

1. If ≥3 models agree AND confidence > 80% → proceed.
2. If 2 models agree but 1 strongly disagrees → flag for human review.
3. If all 3 disagree → human decision required; models only provide inputs.
4. Any model that consistently disagrees with the ensemble is quarantined and audited.

### 60.4 Model Governance

- Every new model must be accompanied by a model card (training data provenance, bias analysis, intended use, limitations).
- Models are reviewed by an independent audit team for bias, fairness, and security.
- High‑impact models undergo a public consultation period.
- Models with poor real‑world performance are deprecated.

### 60.5 Human Oversight & Explainability

- Every material AI recommendation that affects an individual or a public decision must be reviewable by a human with authority, explainable in plain language, and appealable.
- Model cards, training data provenance, and version history are first‑class artefacts.
- Agents remain advisory unless a specific legal authorisation and safeguard regime is in force (see Section 21 and 43).

### 60.6 Failure Modes

- If edge models become unavailable, the system falls back to the last validated rules and human processes.
- Model drift and adversarial inputs are continuously monitored; degraded models are quarantined.

This design democratises decision support and prevents any single technical authority from becoming the de‑facto sovereign.

---

## 61. Computational Law & Jurisprudence Engine

The legal system must be computable without reducing justice to mere algorithmic execution.

### 61.1 Rules as Code (RaC)

Laws and regulations are not just natural language text; they are versioned, machine‑readable logic.

Every legal rule is classified:

- **Deterministic Rules**: (e.g., "Citizens over 18 may vote", "Income over X is taxed at Y%"). These are fully executable and enforced by the system.
- **Evaluative Rules**: (e.g., "Reasonable care", "Public interest", "Undue hardship"). These cannot be executed by machines. The system provides structured evidence, precedents, and checklists to human decision‑makers (judges, officials).

### 61.2 Legal Versioning and Diffing

Laws are treated as code repositories.

- Every statute has a semantic version.
- Amendments are explicit diffs.
- The system can instantly calculate the exact legal state at any point in time (crucial for retroactive justice, tax audits, and contract disputes).

### 61.3 Legal Hierarchy

```text
1. Constitutional Law (immutable invariants, Section 43)
2. International Treaties (can be ratified, supersedes lower law)
3. Statutory Law (Acts of Parliament/Legislature)
4. Regulations (detailed rules from executive agencies)
5. Jurisprudence (precedent, persuasive authority)
6. Local Bylaws (municipal-level)
```

### 61.4 Novel Situation Protocol

When a case arises that is not covered by existing deterministic rules:

1. Judge identifies that no deterministic rule applies.
2. Judge prepares a "reasoned judgment" (human‑ and machine‑readable).
3. Judgment is published as a new precedent.
4. If 5+ similar judgments are issued within 2 years, the system auto‑proposes a statutory change.

### 61.5 Dispute Resolution State Machine

Legal disputes follow a strict, auditable state machine:

```text
DISPUTE_FILED
  → EVIDENCE_EXCHANGE (Discovery)
    → MEDIATION / ARBITRATION (Optional)
      → ADJUDICATION (Human Judge)
        → JUDGMENT_ISSUED
          → APPEAL (Higher Court)
            → ENFORCEMENT
```

AI may assist in legal research or drafting, but the transition from `ADJUDICATION` to `JUDGMENT_ISSUED` requires a cryptographically signed human authority.

---

## 62. Fiscal, Monetary, and Public Finance Engine

Public finance is the circulatory system of the state. It must be transparent, automated where possible, and strictly constrained.

### 62.1 The Distributed Treasury

The national treasury is not a single bank account, but a distributed, cryptographically verified internal ledger. *(Note: This is a permissioned, low-energy cryptographic ledger, not a public proof-of-work blockchain, to satisfy ecological constraints in Section 18).*

- All public revenues (taxes, fees, resource rents) flow into the Treasury ledger.
- All public expenditures are executed as smart transactions against this ledger.
- The ledger is publicly auditable in real‑time (with privacy protections for individual taxpayers).

### 62.2 Automated Taxation and Social Dividends

- **Taxation**: Calculated deterministically based on the Economic Graph (D04) and Identity (D01). Minimises manual filing; maximises automatic withholding and real‑time assessment.
- **Social Dividends**: Universal basic dividends (from social wealth funds) are automatically distributed to citizens' Self‑Sovereign Identity (SSI) wallets (Section 58) on a regular cadence.

### 62.3 Public Procurement as a Reverse Engine

Procurement is a high‑risk area for corruption. The system enforces:

- **Blind Bidding**: Technical proposals are evaluated without knowledge of the bidder's identity.
- **Automated Conflict Checks**: The system cross‑references bidders, evaluation committee members, and politicians to flag conflicts of interest.
- **Milestone Escrow**: Payments are not made upfront. Funds are locked in smart escrow and released only upon cryptographic or human verification of delivered milestones.

---

## 63. Epistemic Commons & Information Integrity

A democratic system requires a shared baseline of reality. The platform must not manipulate public opinion, nor allow its infrastructure to be used for mass deception.

### 63.1 Cryptographic Provenance for Official Communications

- All official government statements, data releases, and alerts are cryptographically signed (e.g., C2PA / content credentials).
- Citizens can verify the exact origin and integrity of any official document or media release.
- Deepfakes or impersonations of state institutions are technically identifiable and legally actionable.

### 63.2 Algorithmic Neutrality in Civic Interfaces

- Any public forum, consultation platform, or civic feed provided by the state must **not** use engagement‑optimisation algorithms.
- Feeds are strictly chronological, or explicitly sorted by user‑defined parameters (e.g., "most endorsed", "nearest to me").
- The system must never amplify outrage or polarisation for the sake of platform metrics.

### 63.3 Open Data by Default

- All non-private data generated by the state is public by default.
- Data is published in machine-readable, standardised formats (JSON-LD, RDF) with clear licensing.
- Researchers, journalists, and citizens can build independent analyses without requesting permission.

### 63.4 Third‑Party Misinformation Handling

- The system allows users to flag content for review.
- An independent fact‑checking body (modelled after D13) reviews flagged content.
- If flagged as false, content is tagged with a "disputed" marker.
- No content is removed (except illegal speech).
- All fact‑check reports are public and auditable.

### 63.5 Information Tiers

```text
1. Emergency Alert: Red (immediate action required)
2. Official Notice: Orange (requires acknowledgement)
3. Public Information: Yellow (informational, no action)
4. Research/Data Release: Green (optional reading)
```

---

## 64. Emergency State & Continuity of Government (CoG)

The system must survive and function during crises (pandemics, natural disasters, cyberattacks, war) without collapsing into authoritarianism.

### 64.1 State Machine for Crises

The system operates in distinct modes:

```text
NORMAL
  → ALERT (Elevated monitoring, resource pre-positioning)
    → EMERGENCY (Activated by legislative supermajority or executive decree subject to immediate legislative review)
      → RECOVERY (Phased return to normal)
```

### 64.2 Invariants Under Stress

During an `EMERGENCY` state, certain operational parameters may change (e.g., resource rationing, restricted movement), but **core non-negotiable invariants (Section 43) cannot be suspended**.

- Human rights and due process remain intact.
- Democratic oversight is not dissolved; emergency decrees require continuous legislative ratification.
- Privacy protections are not removed; if data collection is expanded for contact tracing or disaster response, it is strictly time-boxed and automatically purged.

### 64.3 Automatic Sunset and Fail-Safes

- Emergency powers have a cryptographic expiration (e.g., 72 hours).
- Extension requires a new, explicit authorisation.
- If the Control Plane is destroyed, Runtime nodes default to the `NORMAL` state's last-known-good rules, preserving local autonomy and preventing a centralised power grab during chaos.

---

## 65. Meta-Governance & Repository Constitution

The blueprint itself is a constitutional document. Its evolution must be governed with the same rigor as the system it describes.

### 65.1 Classification of Changes

Changes to the repository are classified into three tiers:

1. **Constitutional**: Core philosophy, non-negotiable invariants, split-plane architecture, SSI, and meta-governance rules (e.g., Sections 1-3, 43, 57-60, 65).
2. **Statutory**: Domain definitions, policy models, process workflows, and metric definitions (e.g., Sections 4-20, 48-53).
3. **Implementation**: Code, tests, infrastructure configurations, and agent prompts.

### 65.2 Commit and Merge Rules

- **Implementation**: AI agents can generate PRs. Human engineers review and merge.
- **Statutory**: Requires review by domain experts and human oversight. AI agents cannot merge statutory changes autonomously.
- **Constitutional**: Requires multi-signature approval from a predefined human governance body (e.g., a constitutional council or supermajority of maintainers). AI agents are strictly prohibited from initiating or merging constitutional changes.

### 65.3 Immutability of Core Invariants

The system's anti‑authoritarian guarantees (Sections 43, 53, 57) are protected by the repository's branch protection rules. Any attempt to alter these sections triggers an automatic block and alerts the governance body.

---

## 66. Adoption Path & Political Transition

The system is not a coup – it is an upgrade path. Deployment must be gradual, consensual, and reversible.

### 66.1 Co‑Existence First

- The platform is initially deployed alongside existing institutions, not as a replacement.
- It provides transparency, audit, and simulation capabilities without taking over execution.
- Institutions may voluntarily "plug in" to use the platform's services.

### 66.2 Voluntary Opt‑In

- Citizens and institutions are never forced to use the platform.
- Over time, as trust builds and efficiency gains become apparent, adoption may become the default.

### 66.3 Pilot Jurisdiction

- Select a small jurisdiction (city, region, or a specific institution) for a controlled pilot.
- Run the pilot for a minimum of 2 years, with independent evaluation.
- Scale only after demonstrated success and public consent.

### 66.4 Off‑Ramps

- Any institution or citizen may revert to legacy systems at any time (subject to data portability).
- The system is designed to be as non‑disruptive as possible.

---

## 67. Funding & Resource Model

The platform must be financed in a way that does not create dependence on a single donor or create a conflict of interest.

### 67.1 Sources of Funding

1. Public Budget Allocation: A small percentage of the national budget (e.g., 0.1‑0.5%) allocated specifically for the platform's development and operation.
2. International Development Grants: For pilot phases, non‑binding grants from international bodies (e.g., UNDP, EU) may be accepted, but with full transparency.
3. Open Source Contributions: In‑kind contributions from the global open‑source community.

### 67.2 Fiscal Transparency

- All platform expenditures are published in real‑time.
- No single donor may provide >10% of the platform's annual budget without triggering a public review.

### 67.3 Sustainability Model

- The platform should be designed to be lightweight enough to be sustained by a small recurring public allocation.
- Cloud costs are minimised through edge/on‑premise deployments where possible.

---

## 68. Legacy Integration

No country starts from zero. The platform must interoperate with existing systems.

### 68.1 Data Migration & Synchronisation

- Existing databases (population registers, tax records, land registries) can be synchronised with the platform via secure ETL pipelines.
- Legacy data is mapped to the canonical ontology.
- The platform never overwrites legacy systems; it reads and augments.

### 68.2 Hybrid Workflows

- Some processes may start in legacy systems and complete in the platform, or vice versa.
- Explicit state mapping ensures consistent tracking.

### 68.3 Legacy System Retirement

- Retirement of legacy systems is driven by institutional readiness, not by platform fiat.
- A "sunset" period of at least 2 years is provided for each replaced system.

---

## 69. International Interoperability

The platform must not become a technological island.

### 69.1 Trade and Data Exchange

- The system supports standard international data formats (e.g., UN/EDIFACT, GS1, ISO 20022) for trade, customs, and financial flows.
- Cross‑border data transfers comply with the EU GDPR or equivalent frameworks.

### 69.2 Treaty Incorporation

- International treaties are modelled as first‑class legal inputs (Section 61).
- The platform can simulate the domestic impact of treaty obligations.

### 69.3 Diplomatic Communication

- D20 (Diplomacy) provides secure, auditable channels for diplomatic communication, while respecting confidentiality for sensitive negotiations.

---

## 70. Public Adoption Strategy

The best system is worthless if unused. Adoption must be actively cultivated.

### 70.1 Trust‑Building Measures

- Independent security audits published publicly.
- Open‑source code (with exceptions for classified modules) to allow public verification.
- Transparent bug‑bounty programmes.

### 70.2 User Education

- Comprehensive, multi‑language, accessible guides and tutorials.
- Community‑led workshops and local champions.
- Simplified interfaces for low‑digital‑literacy users.

### 70.3 Citizen Feedback Loops

- Continuous feedback collection through the Citizen Interface.
- Regular public town halls and online Q&A sessions.
- Feedback is treated as a first‑class input to the continuous improvement loop.

### 70.4 Incentives for Early Adoption

- Early adopters (institutions, municipalities) receive priority support and recognition.
- Demonstration projects showcase tangible efficiency gains.

---

## 71. Continuous Adversarial Resilience (Red Teaming) (NEW in v0.6)

A democratic operating system will be under constant attack from external nation-states, internal malicious actors, and opportunistic exploiters. Passive security audits are insufficient.

### 71.1 AI & Logic Red Teaming
Domain D11 (AI & Decision Support) and D15 (Simulation) must undergo continuous automated and human-led red teaming. Adversarial agents must attempt to:
- Bypass the canonical value-judgment frameworks (Utilitarian, Rawlsian, Pareto).
- Hallucinate legal precedents or inject biased data into the knowledge graph.
- Exploit prompt injection vectors in citizen-facing interfaces.

### 71.2 Economic Exploit Testing
Before any policy is signed by the Trust Root (Section 57.4), dedicated simulation agents must actively attempt to "game" the policy. They will search for:
- Tax loopholes and arbitrage opportunities.
- Supply chain exploits and bureaucratic deadlocks.
- Welfare fraud vectors.
A policy is not validated until its failure modes are empirically tested against adversarial agents.

### 71.3 Infrastructure Penetration
The Control Plane and Runtime nodes are subject to continuous, automated penetration testing. Vulnerabilities must be patched within defined SLAs based on severity.

---

## 72. Differential Privacy & Synthetic Data for Simulation (NEW in v0.6)

The Digital Twin (D15) requires massive datasets to simulate societal outcomes, but it must never expose or train on raw Personally Identifiable Information (PII).

### 72.1 Differential Privacy (DP) Guarantees
All queries that aggregate citizen-level data for simulation or analytics must satisfy strict differential privacy bounds (epsilon/delta). The system must mathematically guarantee that the inclusion or exclusion of a single individual's data does not significantly alter the output.

### 72.2 Synthetic Data Generation
For public research, open-source development, and non-critical simulations, the system generates high-fidelity synthetic datasets that preserve the statistical properties of the real economy without containing any actual citizen records.

### 72.3 Secure Multi-Party Computation (SMPC)
For highly sensitive cross-institutional analytics (e.g., matching health outcomes with tax records), SMPC or homomorphic encryption is used so that the computation occurs without any single node ever seeing the unencrypted raw data.

---

## 73. Compute & Infrastructure Governance (NEW in v0.6)

The physical infrastructure running the Control Plane and supporting the Runtime nodes must be procured and managed transparently to prevent hardware-level centralization.

### 73.1 Hardware Procurement
Server and networking hardware for the Control Plane is procured via the transparent, blind-bidding public procurement engine (Section 62.3).

### 73.2 Edge Node Provisioning
Municipalities and institutions procure their own Runtime edge hardware using standardized, open specifications (Section 57.2.1). The Control Plane provides reference architectures but does not mandate specific vendors, preventing supply-chain monopolies.

### 73.3 Compute Budgeting
The platform itself consumes compute and storage. Its own resource consumption is metered, published, and optimized. The system must not consume more than a defined percentage of the national energy budget allocated for IT, ensuring the digital infrastructure does not violate the environmental constraints (Section 18).

---

## 74. Reconciling Prior Implementation Work

This document prescribes model-before-code (Sections 41, 45, 47). A working MVP already exists outside that sequence: a React 18/Vite frontend (scaffolding stage), a complete Fastify backend, PostgreSQL via Supabase with Prisma, targeting Vercel/Render, built over a 14-week solo plan tracked across 36 GitHub issues.

This is not treated as something to undo. Per Section 30 (Continuous Improvement) and Section 41 (technology follows requirements, not the reverse), the existing backend is prior evidence, not prior debt -- provided it gets audited rather than assumed compatible.

Recommended (Section 0.1 -- not yet confirmed):

```text
1. Extract the existing Prisma schema as a first-draft candidate for the
   Section 47 ontology.
2. Map each existing table/route to a Section 4 domain. Anything that
   doesn't map cleanly is a signal -- either the domain model is
   incomplete, or the existing schema conflated two domains, which is a
   common early-MVP shortcut.
3. Keep what maps cleanly. Treat the rest as unfinished Section 38
   Phase 0/1 work, not as done.
4. Given Section 54's day-one-fragmentation decision, decide whether the
   existing Fastify backend becomes the first extracted service (likely
   Institutions, Section 38 Phase 1) or is retired for a clean split. A
   full rewrite is expensive -- confirm before choosing it over
   audit-and-extract.
```

Separately: there is a related, earlier-stage exploration -- a public-facing interactive visualization of geopolitics and economics (trade flows, corporate ownership networks, resource flows; candidate stack FastAPI, PostgreSQL/PostGIS, Neo4j; data sources including UN Comtrade and OpenCorporates). This overlaps substantially with D07 (Supply Chains) and Section 15 (Supply Chain Graph) -- both need a corporate-ownership and trade-flow graph. Decide whether that project's data pipeline gets absorbed into D07/D10, or the two stay independent and federate later. Undecided -- do not build a second, separate trade-flow ingestion pipeline without checking this first.

---

## Out of Scope (Explicit)

To prevent scope creep, the following are not part of the initial platform:

- Replacing existing legal tender or creating a new cryptocurrency.
- Directly controlling the military or police operations (only oversight and audit).
- Enforcing laws (the platform assists but does not replace judicial enforcement).
- Mandatory identity or mandatory participation.
- Determining the "correct" economic system; the platform merely simulates.

---

## Closing Note

This blueprint remains a living document. Version 0.6 closes the final gaps in physical execution constraints, adversarial resilience, privacy-preserving simulation, and infrastructure governance.

Together with the foundational domains, the split-plane architecture, SSI, Sagas, Edge AI, and the transition strategies, this forms a complete, executable, and resilient specification. It is designed to be built, tested, and continuously improved by both human engineers and AI agents, always subordinate to the democratic and humanistic invariants defined herein.

The immediate next step remains the formalization of the System Ontology (Section 47), which will serve as the immutable bedrock for all subsequent code, simulation, and institutional design.
