import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { buildServer } from "../src/server.js";
import { DEFINITIONS } from "../src/definitions.js";

const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020") as new (options?: object) => {
  compile(schema: unknown): ((data: unknown) => boolean) & { errors?: unknown };
};
const addFormats = require("ajv-formats") as (ajv: unknown) => void;

const schemaPath = fileURLToPath(
  new URL("../../../packages/contracts/ontology/process.v1.schema.json", import.meta.url)
);
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(JSON.parse(readFileSync(schemaPath, "utf8")));

test("definitions match the process contract and include appeal steps", () => {
  assert.equal(DEFINITIONS.length, 2);
  for (const definition of DEFINITIONS) {
    assert.equal(validate(definition), true, JSON.stringify(validate.errors));
    assert.equal(definition.appeal_available, true);
    assert.ok(definition.steps.some((step) => step.kind === "appeal"));
  }
});

test("health reports read-only phase 2", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    status: "ok",
    service: "process-api",
    phase: 2,
    mode: "read-only-definitions"
  });
});

test("lists latest definitions", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/processes" });
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.equal(body.count, 2);
  assert.deepEqual(
    body.items.map((item: { name: string }) => item.name),
    ["Problem intake and review", "Project proposal and delivery"]
  );
});

test("gets one definition and a specific version", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const id = DEFINITIONS[0].id;
  const latest = await app.inject({ method: "GET", url: `/processes/${id}` });
  assert.equal(latest.statusCode, 200);
  assert.equal(latest.json().version, 1);
  const versioned = await app.inject({ method: "GET", url: `/processes/${id}?version=1` });
  assert.equal(versioned.statusCode, 200);
  const badVersion = await app.inject({ method: "GET", url: `/processes/${id}?version=0` });
  assert.equal(badVersion.statusCode, 400);
});

test("lists versions and rejects unknown ids", async (t) => {
  const app = buildServer();
  t.after(() => app.close());
  const id = DEFINITIONS[1].id;
  const versions = await app.inject({ method: "GET", url: `/processes/${id}/versions` });
  assert.equal(versions.statusCode, 200);
  assert.equal(versions.json().count, 1);
  const missing = await app.inject({
    method: "GET",
    url: "/processes/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"
  });
  assert.equal(missing.statusCode, 404);
  const malformed = await app.inject({ method: "GET", url: "/processes/not-a-uuid" });
  assert.equal(malformed.statusCode, 400);
});
