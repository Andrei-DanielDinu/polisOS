# Development Loop — Blueprint §40

| Field | Value |
|---|---|
| Status | **Draft — for owner acceptance (D-026)** |
| Owner | DeepSeek V4 Pro (synthesis) |
| Date | 2026-11-30 |
| Authority | Blueprint §40, §36, §37, §39; `AGENTS.md`; `DEFINITION_OF_DONE.md` |
| Rule | One loop pass = one atomic package. A skipped step is recorded, never silent. |

## 1. The loop

Blueprint §40 defines a development loop. This document adopts it as the working method and maps each step to an artefact that already exists, so the loop is checkable rather than aspirational.

```text
frame → specify → decompose → build → validate → learn → repeat
```

## 2. Steps and artefacts

| # | Step | Question | Artefact |
|---|---|---|---|
| 1 | Identify problem | What is wrong, for whom, where? | Problem statement or decision-register entry |
| 2 | Define desired outcome | What changes if this works? | Outcome statement in the package |
| 3 | Define constraints | Budget, law, data, authority, time | Constraints section; assumptions register |
| 4 | Identify actors | Who acts, who is affected, who authorises? | Actor list; ontology entities |
| 5 | Identify resources | What exists, what must be obtained? | Resource list; source ledger for numbers |
| 6 | Identify inputs | What enters the unit? | Contract or signature |
| 7 | Identify outputs | What leaves it? | Contract or signature |
| 8 | Define state | What states and transitions exist? | State table/diagram |
| 9 | Define process | What happens, in what order? | Process description or workflow |
| 10 | Define rules | What is allowed, required, forbidden? | Rule/policy reference |
| 11 | Define events | What facts are emitted? | Versioned event schema in `packages/contracts/` |
| 12 | Define failure modes | How does it fail, and what happens then? | Error table; tests |
| 13 | Define metrics | How will we know it works? | Named metric or explicit "not applicable" |
| 14 | Define security | Who can do what, under which controls? | Threat/control note |
| 15 | Define privacy | What personal data is needed, and why? | Minimisation note |
| 16 | Decompose | Is this atomic yet? If not, split | Package list; D-019 branches |
| 17 | Implement smallest unit | Can it be built and reviewed alone? | One commit/PR |
| 18 | Test | Does it do what the specification says? | Unit/integration tests; command output |
| 19 | Simulate | What happens under stress or scale? | Simulation scenario or explicit "not applicable" |
| 20 | Integrate, observe, evaluate, update | Did reality match the model? | Decision-register update; next package |

Steps 1–15 are the `DEFINITION_OF_DONE.md` checklist. Step 16 is §39 and D-019. Steps 17–20 are the normal PR and review process.

## 3. Exit criteria for one pass

A pass closes only when:

- the DoD checklist is complete with evidence;
- tests pass, or the absence of tests is justified in the PR;
- the decision/assumption registers are updated if the pass changed either;
- the next package is named, or the work is explicitly stopped.

## 4. Applying the loop to institutional design

The same loop applies to policy and institution proposals:

1. Problem and affected population.
2. Desired outcome and measurable indicator.
3. Legal and budgetary constraints.
4. Actors, authority and accountability.
5. Resources and inputs.
6. Rules, events and failure modes.
7. Smallest pilot unit.
8. Evaluation and revision.

Institutional proposals use the same evidence labels as software. A policy document is not evidence that the policy works.

## 5. What the loop does not authorize

- It does not authorize skipping Phase 0–2 of the development sequence.
- It does not make synthetic simulation a substitute for field evidence (D-021).
- It does not let an agent accept its own governance decision.
- It does not require a simulation step where simulation would add no information; "not applicable" with a reason is valid.

**Status: Draft.** Adoption of §40 as this loop is proposed as D-026.
