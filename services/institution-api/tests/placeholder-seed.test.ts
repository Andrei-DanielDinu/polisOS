import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { InMemoryInstitutionRepository } from "../src/registry.js";
import { loadPlaceholderInstitutions, seedPlaceholder } from "../src/seed-placeholder.js";

const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020") as new (options?: object) => {
  compile(schema: unknown): ((data: unknown) => boolean) & { errors?: unknown };
};
const addFormats = require("ajv-formats") as (ajv: unknown) => void;

const schemaPath = fileURLToPath(
  new URL("../../../packages/contracts/ontology/institution.v1.schema.json", import.meta.url)
);
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(JSON.parse(readFileSync(schemaPath, "utf8")));

test("placeholder fixtures match the institution contract and are labelled synthetic", () => {
  const records = loadPlaceholderInstitutions();
  assert.equal(records.length, 3);
  for (const record of records) {
    assert.equal(validate(record), true, JSON.stringify(validate.errors));
    assert.match(record.name, /SINTETIC/);
    assert.equal(record.verified, false);
    assert.match(record.mandate.source, /SINTETIC/);
  }
});

test("seeding refuses without an explicit opt-in", async () => {
  const previous = process.env.ALLOW_SYNTHETIC_SEED;
  delete process.env.ALLOW_SYNTHETIC_SEED;
  const repo = new InMemoryInstitutionRepository();
  await assert.rejects(() => seedPlaceholder(repo), /ALLOW_SYNTHETIC_SEED/);
  assert.equal((await repo.list()).length, 0);
  if (previous !== undefined) process.env.ALLOW_SYNTHETIC_SEED = previous;
});

test("seeding is idempotent and audits every inserted record", async () => {
  process.env.ALLOW_SYNTHETIC_SEED = "1";
  const previousNodeEnv = process.env.NODE_ENV;
  delete process.env.NODE_ENV;
  try {
    const repo = new InMemoryInstitutionRepository();
    assert.equal(await seedPlaceholder(repo), 3);
    assert.equal((await repo.list()).length, 3);
    assert.equal((await repo.listIngestions()).length, 3);
    assert.equal(await seedPlaceholder(repo), 0);
    assert.equal((await repo.listIngestions()).length, 3);
  } finally {
    delete process.env.ALLOW_SYNTHETIC_SEED;
    if (previousNodeEnv !== undefined) process.env.NODE_ENV = previousNodeEnv;
  }
});
