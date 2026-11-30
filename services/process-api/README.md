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

1. **Problem intake and review** — submit → triage → evidence → discussion → options → propose project → close; appeal step included.
2. **Project proposal and delivery** — propose → join role → authorize → report milestone → complete/stop; appeal step included.

Both are derived from the states and routes that already exist in `problem-api` and `project-api`. The owner is the synthetic primărie fixture (`00000000-…-0001`), not a real institution.

## What is deliberately absent

- **No write route.** Definitions change by reviewed code or a decision, not by an unauthenticated POST.
- **No persistence.** Definitions are code; version history is the git history plus the version field.
- **No claim that the running services use this registry.** `problem-api` and `project-api` still hold their own transitions. Wiring them to the registry is the next step.

## Run and verify

```bash
npm run dev --workspace=@polisos/process-api
npm run test --workspace=@polisos/process-api
npm run typecheck --workspace=@polisos/process-api
```

## Next

1. Authorized write path with reviewer and audit trail.
2. Map existing service transitions to registry versions; remove duplicated status tables.
3. Replace the synthetic owner when U-01 is decided.
