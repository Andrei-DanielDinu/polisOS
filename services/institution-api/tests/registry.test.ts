import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { buildServer } from "../src/server.js";
import { InMemoryInstitutionRepository, type InstitutionRecord } from "../src/registry.js";

const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020") as new (options?: object) => {
  compile(schema: unknown): ((data: unknown) => boolean) & { errors?: unknown };
};
const addFormats = require("ajv-formats") as (ajv: unknown) => void;

const schemaPath = fileURLToPath(
  new URL("../../../packages/contracts/ontology/institution.v1.schema.json", import.meta.url)
);
const institutionSchema = JSON.parse(readFileSync(schemaPath, "utf8"));
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validateInstitution = ajv.compile(institutionSchema);

const SAMPLE: InstitutionRecord = {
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
  verified_at: "2026-11-30T12:00:00Z",
  created_at: "2026-11-30T12:00:00Z"
};

test("health reports read-only phase 1", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    status: "ok",
    service: "institution-api",
    phase: 1,
    mode: "read-only",
    ingestion: "disabled"
  });
});

test("registry starts empty — no invented institutions", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/institutions" });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), { items: [], count: 0 });
});

test("injected institution is returned and matches the ontology schema", async (t) => {
  const app = buildServer(new InMemoryInstitutionRepository([SAMPLE]));
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/institutions" });
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.equal(body.count, 1);
  assert.equal(body.items.length, 1);
  assert.equal(validateInstitution(body.items[0]), true, JSON.stringify(validateInstitution.errors));
});

test("get by id returns the institution", async (t) => {
  const app = buildServer(new InMemoryInstitutionRepository([SAMPLE]));
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: `/institutions/${SAMPLE.id}` });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().name, SAMPLE.name);
});

test("unknown id returns problem+json 404", async (t) => {
  const app = buildServer(new InMemoryInstitutionRepository([SAMPLE]));
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/institutions/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"
  });
  assert.equal(response.statusCode, 404);
  assert.match(response.headers["content-type"] ?? "", /application\/problem\+json/);
  assert.equal(response.json().status, 404);
});

test("non-uuid id returns problem+json 400", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/institutions/not-a-uuid" });
  assert.equal(response.statusCode, 400);
  assert.equal(response.json().status, 400);
});
