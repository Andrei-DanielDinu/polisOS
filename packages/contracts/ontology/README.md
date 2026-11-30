# Core Ontology Schemas (v1)

**Phase:** 0 — Ontology (partial)
**Owner:** D01/D02/D16/project workflow, per `docs/ontology/README.md`
**Status:** Six core schemas; the remaining entities are not yet machine-readable.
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

## Rules

1. **Additive changes stay in v1.** Removing or renaming a field requires a v2 schema and a migration note.
2. **No compulsory personal data.** `Person` requires only an opaque `id` and `created_at`.
3. **Authority is not data.** `Institution.verified` records that a mandate was checked; it does not grant authority.
4. **Events are facts.** `DomainEvent` has no command verb, no personal narrative and a payload capped at 20 properties.
5. **Unknown fields are rejected.** All schemas use `additionalProperties: false` at the top level so silent drift fails validation.
6. **Schemas are not enforcement.** Services do not yet validate against them; adoption into service contracts is a later package.

## Not yet covered

The ontology README defines 22 core entities. These six cover the Phase 0 starting set named in `DEVELOPMENT_SEQUENCE.md`. Still to model: Account, ConsentGrant, Mandate (separate record), Service, EvidenceItem, Option, DecisionRecord, ProjectRole (embedded for now), Milestone (embedded), Observation, Indicator, Appeal, ResourceBatch, ProductionStep, BudgetLine, Policy.

## Validate

```bash
cd packages/contracts/ontology
pip install -r requirements.txt
python -m unittest discover -s tests -v
```
