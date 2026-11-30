import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { PrismaInstitutionRepository, type PrismaLike } from "../src/repository-prisma.js";
import type { InstitutionRecord } from "../src/registry.js";

const databaseUrl = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL;

const RECORD: InstitutionRecord = {
  id: "33333333-3333-4333-8333-333333333333",
  organisation_id: "22222222-2222-4222-8222-222222222222",
  name: "Live Integration Institution",
  mandate: {
    source: "Law 1/2026",
    scope: "Water service coordination",
    valid_from: "2026-01-01",
    responsible_body: "Local council"
  },
  verified: true,
  verified_at: "2026-11-30T12:00:00Z",
  created_at: "2026-11-30T12:00:00Z"
};

test(
  "live Prisma adapter round-trips against PostgreSQL",
  { skip: databaseUrl ? false : "TEST_DATABASE_URL/DATABASE_URL not set" },
  async () => {
    const require = createRequire(import.meta.url);
    const { PrismaClient } = require("../src/generated/prisma/index.js") as {
      PrismaClient: new (options?: unknown) => {
        ingestion: { deleteMany(): Promise<unknown> };
        institution: { deleteMany(): Promise<unknown> };
        $disconnect(): Promise<void>;
      };
    };

    const client = new PrismaClient({ datasourceUrl: databaseUrl });
    const repo = new PrismaInstitutionRepository(client as unknown as PrismaLike);

    try {
      await client.ingestion.deleteMany();
      await client.institution.deleteMany();

      assert.equal(await repo.add(RECORD), true);
      assert.equal(await repo.add(RECORD), false, "duplicate must be rejected");

      const items = await repo.list();
      assert.equal(items.length, 1);
      assert.equal(items[0].id, RECORD.id);
      assert.equal(items[0].mandate.valid_from, "2026-01-01");
      assert.equal(items[0].verified_at, "2026-11-30T12:00:00.000Z");

      const fetched = await repo.get(RECORD.id);
      assert.equal(fetched?.name, RECORD.name);

      await repo.recordIngestion({
        id: "55555555-5555-4555-8555-555555555555",
        institution_id: RECORD.id,
        at: "2026-11-30T12:00:00Z",
        actor: "integration-test",
        source: "Law 1/2026",
        method: "official_response",
        outcome: "ingested"
      });
      const audit = await repo.listIngestions();
      assert.equal(audit.length, 1);
      assert.equal(audit[0].institution_id, RECORD.id);
      assert.equal(audit[0].actor, "integration-test");
    } finally {
      await client.ingestion.deleteMany();
      await client.institution.deleteMany();
      await client.$disconnect();
    }
  }
);
