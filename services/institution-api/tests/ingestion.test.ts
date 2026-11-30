import test from "node:test";
import assert from "node:assert/strict";
import { buildServer } from "../src/server.js";
import { InMemoryInstitutionRepository } from "../src/registry.js";

const TOKEN = "test-token";
const NOW = "2026-11-30T12:00:00Z";

function payload(overrides: Record<string, unknown> = {}) {
  return {
    institution: {
      id: "33333333-3333-4333-8333-333333333333",
      organisation_id: "22222222-2222-4222-8222-222222222222",
      name: "Example Water Institution",
      mandate: {
        source: "Law 1/2026",
        scope: "Water service coordination",
        valid_from: "2026-01-01",
        responsible_body: "Local council"
      },
      verified: true,
      verified_at: NOW,
      created_at: NOW
    },
    provenance: {
      source: "Local council official response",
      retrieved_at: NOW,
      method: "official_response"
    },
    ...overrides
  };
}

test("ingestion is disabled when no token is configured", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: payload()
  });
  assert.equal(response.statusCode, 503);
  assert.equal(response.json().title, "Ingestion disabled");
});

test("wrong token is rejected", async (t) => {
  const app = buildServer(new InMemoryInstitutionRepository(), { ingestToken: TOKEN });
  t.after(() => app.close());
  const response = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: "Bearer wrong" },
    payload: payload()
  });
  assert.equal(response.statusCode, 401);
});

test("dry run validates without storing or auditing", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const response = await app.inject({
    method: "POST",
    url: "/institutions?dry_run=true",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: payload()
  });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), { valid: true, duplicate: false, would_ingest: true });
  assert.equal((await repo.list()).length, 0);
  assert.equal((await repo.listIngestions()).length, 0);
});

test("dry run rejects a contract violation with 422", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const bad = payload();
  bad.institution.name = "";
  const response = await app.inject({
    method: "POST",
    url: "/institutions?dry_run=true",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: bad
  });
  assert.equal(response.statusCode, 422);
  assert.ok(Array.isArray(response.json().errors));
  assert.equal((await repo.list()).length, 0);
});

test("valid ingestion stores the record and writes an audit entry", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const response = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}`, "x-actor": "research-agent" },
    payload: payload()
  });
  assert.equal(response.statusCode, 201);
  assert.equal(response.json().ingestion.actor, "research-agent");
  assert.equal((await repo.list()).length, 1);
  const audit = await repo.listIngestions();
  assert.equal(audit.length, 1);
  assert.equal(audit[0].source, "Local council official response");
});

test("duplicate institution is rejected", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const first = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: payload()
  });
  assert.equal(first.statusCode, 201);
  const second = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: payload()
  });
  assert.equal(second.statusCode, 409);
});

test("a verified institution requires official provenance", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const bad = payload();
  bad.provenance.method = "manual_entry";
  const response = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: bad
  });
  assert.equal(response.statusCode, 422);
  assert.match(response.json().title, /verified/i);
});

test("provenance without a source is rejected", async (t) => {
  const repo = new InMemoryInstitutionRepository();
  const app = buildServer(repo, { ingestToken: TOKEN });
  t.after(() => app.close());
  const bad = payload();
  delete (bad.provenance as { source?: string }).source;
  const response = await app.inject({
    method: "POST",
    url: "/institutions",
    headers: { authorization: `Bearer ${TOKEN}` },
    payload: bad
  });
  assert.equal(response.statusCode, 422);
  assert.equal((await repo.list()).length, 0);
});
