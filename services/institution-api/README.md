# Institution API (Phase 1 scaffold)

**Status:** Scaffold with audited ingestion and a Prisma persistence adapter. Defaults to an empty in-memory store.
**Contract:** `packages/contracts/ontology/institution.v1.schema.json`
**Port:** 3003

## What it does

| Route | Behaviour |
|---|---|
| `GET /health` | `{status, service, phase, mode, ingestion}` |
| `GET /institutions` | `{items, count}`; empty until something is ingested |
| `GET /institutions/:id` | One institution; `404` problem+json when unknown; `400` for a non-UUID id |
| `POST /institutions` | Audited ingestion; bearer token required; supports `?dry_run=true` |
| `GET /ingestions` | Audit trail; bearer token required |

There is **no unauthenticated write**. A registry that invents institutions is worse than an empty one.

## Ingestion rules

1. **Token required.** Set `INGEST_TOKEN`; if unset, ingestion returns `503 Ingestion disabled`. There is no default token.
2. **Contract validation.** The `institution` object is validated against the v1 JSON Schema at runtime; failures return `422` with field errors.
3. **Provenance required.** Every payload needs `source`, `retrieved_at` and `method` (`official_response`, `public_register`, `manual_entry`).
4. **Verification rule.** `verified: true` is rejected unless `method` is `official_response`. A manual entry cannot verify itself.
5. **No overwrite.** A duplicate `id` returns `409`.
6. **Dry run.** `?dry_run=true` validates and reports without storing or writing an audit entry.
7. **Audit.** Successful ingestion writes one `IngestionRecord` with source, method, actor (`x-actor` header, default `unknown`) and timestamp.

## Persistence

Default: `InMemoryInstitutionRepository` — empty, and restarting loses ingested records and audit entries.

Set `PERSISTENCE=prisma` (with `DATABASE_URL`) to use `PrismaInstitutionRepository`. Generate the client and apply the migration:

```bash
npm run db:generate --workspace=@polisos/institution-api
npm run db:migrate:deploy --workspace=@polisos/institution-api
PERSISTENCE=prisma DATABASE_URL="postgresql://..." INGEST_TOKEN="..." npm run dev --workspace=@polisos/institution-api
```

`prisma/migrations/20261130000000_init/migration.sql` creates `institutions` and the append-only `institution_ingestions` audit table.

**What is verified:** the adapter is unit-tested against a fake client, and CI starts PostgreSQL, applies the migration and runs `tests/prisma-live.test.ts` against the real database. **What is not:** this machine has no running PostgreSQL/Docker, so the live test executes only in CI, not locally.

## Synthetic placeholder (development only)

`Comuna-model Alba-00` is a fictional setting used to unblock UI, registry and process work. Fixtures live in `fixtures/placeholder-institutions.json`; every name contains `SINTETIC` and every record is `verified: false`.

```bash
ALLOW_SYNTHETIC_SEED=1 SEED_PLACEHOLDER=1 npm run dev --workspace=@polisos/institution-api
```

The seed refuses to run without `ALLOW_SYNTHETIC_SEED=1`, refuses `NODE_ENV=production`, and refuses any non-memory persistence. It is not evidence, not a B-06 recipient, and must not be cited as a real place. See `docs/programme/PLACEHOLDER_SETTING.md`.

## Contract alignment

`tests/registry.test.ts` validates a sample institution against `institution.v1.schema.json` with Ajv (2020-12 dialect). The sample is test-only; it is not served in production.

## Run

```bash
INGEST_TOKEN="choose-a-local-token" npm run dev --workspace=@polisos/institution-api
```

## Verify

```bash
cd services/institution-api
node --import tsx --test tests/*.test.ts
npx tsc --noEmit -p tsconfig.json
DATABASE_URL="postgresql://user:password@localhost:5432/db" npx prisma validate --schema prisma/schema.prisma
```

## Next

1. B-06 data requests signed and returned.
2. Live PostgreSQL end-to-end test for the Prisma adapter (CI applies the migration; the adapter itself is fake-tested).
3. Authorization: only a competent body may register or verify an institution.
4. Human review for `verified: true`; the token is an operator credential, not an authority.
