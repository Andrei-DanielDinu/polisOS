# Process API (Phase 2 scaffold)

**Status:** Read-only process registry with two versioned definitions derived from the existing workflows.
**Contract:** `packages/contracts/ontology/process.v1.schema.json`
**Port:** 3004

## What it does

| Route | Behaviour |
|---|---|
| `GET /health` | `{status, service, phase: 2, mode}` |
| `GET /processes` | Latest version of each process |
| `GET /processes/:id` | Latest definition; `?version=N` selects a version |
| `GET /processes/:id/versions` | All versions, newest first |

Definitions are validated against the v1 contract at module load; an invalid definition stops the service.

## Definitions

Definitions come from `@polisos/process-definitions`, the same package `problem-api` and `project-api` import. The registry is no longer a second copy of the state machines.

1. **Problem intake and review** — submit → triage → evidence → discussion → options → propose project → close; appeal step included.
2. **Project proposal and delivery** — propose → join role → authorize → report milestone → complete/stop; appeal step included.

Both derive from states and routes that already exist in `problem-api` and `project-api`. The owner is the synthetic primărie fixture (`00000000-…-0001`), not a real institution.

## What is deliberately absent

- **No write route.** Definitions change by reviewed code or a decision, not by an unauthenticated POST.
- **No persistence.** Definitions are code; version history is the git history plus the version field.
- **Partial wiring only.** `problem-api` uses the shared transition map, option-state set and frozen-state set; `project-api` uses the map for authorization and `isTerminal` for joining. The milestone active-state precondition remains inline.

## Run and verify

```bash
npm run dev --workspace=@polisos/process-api
npm run test --workspace=@polisos/process-api
npm run test --workspace=@polisos/process-definitions
npm run typecheck --workspace=@polisos/process-api
```

## Next

1. Authorized write path with reviewer and audit trail.
2. Replace the remaining inline status checks with transition helpers.
3. Replace the synthetic owner when U-01 is decided.
