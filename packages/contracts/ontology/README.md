# Core Ontology Schemas (v1)

**Phase:** 0 — Ontology (schemas complete)
**Owner:** D01/D02/D16/project workflow, per `docs/ontology/README.md`
**Status:** Twenty-six v1 schemas: all 22 ontology entities plus Asset, Location, Process and Metric from §38. Runtime enforcement is not started.
**Validation:** `python -m unittest discover -s tests -v`

These schemas turn the Markdown definitions in [`docs/ontology/README.md`](../../../docs/ontology/README.md) into checkable contracts. They do not create a central database; each domain still owns its records.

## Schemas

| File | Entity | Notes |
|---|---|---|
| `person.v1.schema.json` | Person | Optional minimal profile; no legal identity, rank or inferred traits |
| `organisation.v1.schema.json` | Organisation | Group identity; does not imply public authority |
| `institution.v1.schema.json` | Institution | Organisation + mandate source, scope, dates and accountable body |
| `problem.v1.schema.json` | Problem | Scoped adverse condition with optional evidence; no blame score |
| `project.v1.schema.json` | Project | Time-bounded objective, charter, owner, expiring roles, milestones |
| `domain-event.v1.schema.json` | DomainEvent | Versioned fact envelope; minimal payload |
| `asset.v1.schema.json` | Asset | Organisation-held resource; no personal asset dossier |
| `location.v1.schema.json` | Location | Geographic reference; coordinate requires a centroid; not device tracking |
| `policy.v1.schema.json` | Policy | Proposal distinct from law; `instrument: law` requires a legal basis |
| `process.v1.schema.json` | Process | Ordered steps; `appeal_available: true` requires an appeal step |
| `metric.v1.schema.json` | Metric | Uncertainty and permitted interpretation required; individual sanction use forbidden |
| `account.v1.schema.json` | Account | Authentication status only; not a legal identity |
| `consent-grant.v1.schema.json` | ConsentGrant | One purpose per grant; withdrawal requires a timestamp |
| `mandate.v1.schema.json` | Mandate | Legal source, scope, validity and accountable body; revocation timestamp required |
| `service.v1.schema.json` | Service | Directory entry; `grants_entitlement` is fixed to false |
| `evidence-item.v1.schema.json` | EvidenceItem | Source, method, uncertainty, licence and append-only correction history |
| `option.v1.schema.json` | Option | Proposed response; `creates_authorization` is fixed to false |
| `decision-record.v1.schema.json` | DecisionRecord | Decision-maker, authority source and reasons; cannot create authority |
| `project-role.v1.schema.json` | ProjectRole | Scoped permissions and mandatory expiry |
| `milestone.v1.schema.json` | Milestone | Self-reported vs verified completion; verified requires a timestamp |
| `observation.v1.schema.json` | Observation | Personal data requires a consent grant |
| `indicator.v1.schema.json` | Indicator | Scoped metric; individual sanction use forbidden |
| `appeal.v1.schema.json` | Appeal | Independent reviewer; exception required when independence is unavailable |
| `resource-batch.v1.schema.json` | ResourceBatch | Quantity, origin, custody; no worker personal data |
| `production-step.v1.schema.json` | ProductionStep | Inputs and outputs required; no worker identifiers |
| `budget-line.v1.schema.json` | BudgetLine | Requires an authorizing decision; not redirectable by platform |

## Rules

1. **Additive changes stay in v1.** Removing or renaming a field requires a v2 schema and a migration note.
2. **No compulsory personal data.** `Person` requires only an opaque `id` and `created_at`.
3. **Authority is not data.** `Institution.verified` records that a mandate was checked; it does not grant authority.
4. **Events are facts.** `DomainEvent` has no command verb, no personal narrative and a payload capped at 20 properties.
5. **Unknown fields are rejected.** All schemas use `additionalProperties: false` at the top level so silent drift fails validation.
6. **Schemas are not enforcement.** Services do not yet validate against them; adoption into service contracts is a later package.

## Coverage

All 22 core ontology entities now have v1 schemas, plus Asset, Location, Process and Metric from blueprint §38.

The twelve additional operating-picture entities (DebateTopic, Argument, ArgumentSupport, ClaimReviewFinding, SourceRecord, PriceObservation, CapacityAggregate, OpportunityListing, ChainRecord, VisitorFlowAggregate, ServiceDemandProfile, ScheduleOption) remain Markdown proposals, not core contracts.

## Validate

```bash
cd packages/contracts/ontology
pip install -r requirements.txt
python -m unittest discover -s tests -v
```
