# Process Definitions

Single source of truth for the two workflows that already exist in code.

- `DEFINITIONS` — contract-validated process definitions served by `process-api`.
- `PROBLEM_TRANSITIONS` — consumed by `problem-api`; replaces its local table.
- `PROJECT_TRANSITIONS` — consumed by `project-api` for authorization checks.
- `canTransition(map, from, to)` — small helper; no hidden policy.

## Why a package

The registry must not be a second copy of the state machines. The definitions and transition maps live here, and both the registry service and the workflow services import them. Adding a state means one edit, reviewed once.

## Limits

- Definitions are code, not database rows; no write API. Changes go through PR review and a version bump when behaviour changes.
- Transition maps cover the statuses currently implemented. A new status needs both a map entry and a definition step.
- `problem-api` uses the shared transition map, option-state set and frozen-state set.
- `project-api` uses the shared transition map, `canTransition` for authorization and `isTerminal` for joining.
- The milestone rule (“only ACTIVE projects accept milestones”) remains a state precondition in `project-api`; it is not a transition.
