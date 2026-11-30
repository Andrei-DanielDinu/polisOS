import test from "node:test";
import assert from "node:assert/strict";
import { PrismaInstitutionRepository, type PrismaInstitutionRow, type PrismaIngestionRow, type PrismaLike } from "../src/repository-prisma.js";

const ROW: PrismaInstitutionRow = {
  id: "33333333-3333-4333-8333-333333333333",
  organisationId: "22222222-2222-4222-8222-222222222222",
  name: "Example Water Institution",
  mandateSource: "Law 1/2026",
  mandateSourceUri: null,
  mandateScope: "Water service coordination",
  mandateValidFrom: new Date("2026-01-01T00:00:00Z"),
  mandateValidTo: null,
  responsibleBody: "Local council",
  verified: true,
  verifiedAt: new Date("2026-11-30T12:00:00Z"),
  createdAt: new Date("2026-11-30T12:00:00Z"),
  updatedAt: new Date("2026-11-30T12:00:00Z")
};

class FakePrisma implements PrismaLike {
  institutions: PrismaInstitutionRow[] = [ROW];
  ingestions: PrismaIngestionRow[] = [];

  institution = {
    findMany: async () => this.institutions,
    findUnique: async ({ where }: { where: { id: string } }) =>
      this.institutions.find((row) => row.id === where.id) ?? null,
    create: async ({ data }: { data: Record<string, unknown> }) => {
      if (this.institutions.some((row) => row.id === data.id)) {
        const error = new Error("unique constraint") as Error & { code?: string };
        error.code = "P2002";
        throw error;
      }
      const row = {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      } as unknown as PrismaInstitutionRow;
      this.institutions.push(row);
      return row;
    }
  };

  ingestion = {
    create: async ({ data }: { data: Record<string, unknown> }) => {
      const row = { ...data } as unknown as PrismaIngestionRow;
      this.ingestions.push(row);
      return row;
    },
    findMany: async () => this.ingestions
  };
}

test("maps a database row to the API contract", async () => {
  const repo = new PrismaInstitutionRepository(new FakePrisma());
  const record = await repo.get(ROW.id);
  assert.ok(record);
  assert.equal(record.organisation_id, ROW.organisationId);
  assert.equal(record.mandate.source, ROW.mandateSource);
  assert.equal(record.mandate.valid_from, "2026-01-01");
  assert.equal(record.verified_at, "2026-11-30T12:00:00.000Z");
  assert.equal(record.created_at, "2026-11-30T12:00:00.000Z");
});

test("lists institutions in the mapped form", async () => {
  const repo = new PrismaInstitutionRepository(new FakePrisma());
  const items = await repo.list();
  assert.equal(items.length, 1);
  assert.equal(items[0].name, ROW.name);
});

test("add maps contract fields and rejects duplicates", async () => {
  const client = new FakePrisma();
  const repo = new PrismaInstitutionRepository(client);
  const record = {
    id: "44444444-4444-4444-8444-444444444444",
    organisation_id: ROW.organisationId,
    name: "Second institution",
    mandate: {
      source: "Law 2/2026",
      scope: "Waste coordination",
      valid_from: "2026-02-01",
      responsible_body: "Local council"
    },
    verified: false,
    created_at: "2026-11-30T12:00:00Z"
  };
  assert.equal(await repo.add(record), true);
  assert.equal(client.institutions.length, 2);
  assert.equal(await repo.add(record), false);
});

test("ingestion audit round-trips", async () => {
  const repo = new PrismaInstitutionRepository(new FakePrisma());
  await repo.recordIngestion({
    id: "55555555-5555-4555-8555-555555555555",
    institution_id: ROW.id,
    at: "2026-11-30T12:00:00Z",
    actor: "research-agent",
    source: "Official response",
    method: "official_response",
    outcome: "ingested"
  });
  const items = await repo.listIngestions();
  assert.equal(items.length, 1);
  assert.equal(items[0].institution_id, ROW.id);
  assert.equal(items[0].actor, "research-agent");
});
