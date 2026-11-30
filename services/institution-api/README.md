# Institution API (Phase 1 scaffold)

**Status:** Read-only scaffold. No institution data is loaded.
**Contract:** `packages/contracts/ontology/institution.v1.schema.json`
**Port:** 3003

## What it does

| Route | Behaviour |
|---|---|
| `GET /health` | `{status, service, phase, mode}`; `mode` is `read-only` |
| `GET /institutions` | `{items, count}`; empty until ingestion exists |
| `GET /institutions/:id` | One institution; `404` problem+json when unknown; `400` for a non-UUID id |

There is **no write route**. A registry that invents institutions is worse than an empty one. Ingestion needs a source (B-06 requests), an authorization rule and an audit trail before it can be added.

## Why the repository is in-memory

The running service uses `InMemoryInstitutionRepository`, seeded empty. The Prisma model in `prisma/schema.prisma` is validated but **not wired** — no database, no generated client, no migration. This is deliberate: the scaffold proves the contract and the read path without pretending the data layer exists.

When ingestion is approved, replace the repository implementation; the route and contract stay.

## Contract alignment

`tests/registry.test.ts` validates a sample institution against `institution.v1.schema.json` with Ajv (2020-12 dialect). The sample is test-only; it is not served in production.

## Run

```bash
npm run dev --workspace=@polisos/institution-api
```

## Verify

```bash
cd services/institution-api
node --import tsx --test tests/*.test.ts
npx tsc --noEmit -p tsconfig.json
DATABASE_URL="postgresql://user:pass@localhost:5432/db" npx prisma validate --schema prisma/schema.prisma
```

## Next

1. B-06 data requests signed and returned.
2. Ingestion path with source attribution and verification status.
3. Prisma adapter plus migrations.
4. Authorization: only a competent body may register or verify an institution.
