import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import cors from "@fastify/cors";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  InMemoryInstitutionRepository,
  type IngestionRecord,
  type InstitutionRecord,
  type InstitutionRepository
} from "./registry.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020") as new (options?: object) => {
  compile(schema: unknown): ((data: unknown) => boolean) & { errors?: Array<{ instancePath?: string; message?: string }> };
};
const addFormats = require("ajv-formats") as (ajv: unknown) => void;

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const institutionSchema = JSON.parse(
  readFileSync(
    fileURLToPath(
      new URL("../../../packages/contracts/ontology/institution.v1.schema.json", import.meta.url)
    ),
    "utf8"
  )
);
const validateInstitution = ajv.compile(institutionSchema);

const provenanceSchema = {
  type: "object",
  additionalProperties: false,
  required: ["source", "retrieved_at", "method"],
  properties: {
    source: { type: "string", minLength: 3, maxLength: 500 },
    source_uri: { type: "string", format: "uri" },
    retrieved_at: { type: "string", format: "date-time" },
    method: { type: "string", enum: ["official_response", "public_register", "manual_entry"] },
    notes: { type: "string", maxLength: 1000 }
  }
} as const;
const validateProvenance = ajv.compile(provenanceSchema);

type Provenance = {
  source: string;
  source_uri?: string;
  retrieved_at: string;
  method: "official_response" | "public_register" | "manual_entry";
  notes?: string;
};

type IngestBody = {
  institution: InstitutionRecord;
  provenance: Provenance;
  dry_run?: boolean;
};

export type ServerOptions = {
  ingestToken?: string;
};

function problem(
  reply: FastifyReply,
  status: number,
  title: string,
  detail: string,
  extra: Record<string, unknown> = {}
) {
  return reply
    .code(status)
    .type("application/problem+json")
    .send({ type: "about:blank", title, status, detail, ...extra });
}

function authorized(request: FastifyRequest, reply: FastifyReply, token: string): boolean {
  if (!token) {
    problem(reply, 503, "Ingestion disabled", "No ingestion token is configured.");
    return false;
  }
  const header = request.headers.authorization ?? "";
  const match = /^Bearer (.+)$/.exec(header);
  if (!match) {
    problem(reply, 401, "Missing bearer token", "Ingestion requires a bearer token.");
    return false;
  }
  const supplied = Buffer.from(match[1]);
  const expected = Buffer.from(token);
  const ok = supplied.length === expected.length && timingSafeEqual(supplied, expected);
  if (!ok) {
    problem(reply, 401, "Invalid token", "The ingestion token is not valid.");
    return false;
  }
  return true;
}

function validationErrors(validator: { errors?: Array<{ instancePath?: string; message?: string }> }) {
  return (validator.errors ?? []).map((error) => ({
    path: error.instancePath ?? "",
    message: error.message ?? "invalid"
  }));
}

export function buildServer(
  repository: InstitutionRepository = new InMemoryInstitutionRepository(),
  options: ServerOptions = {}
): FastifyInstance {
  const app = Fastify({
    logger: false,
    bodyLimit: 64 * 1024
  });

  void app.register(cors, {
    origin: (process.env.WEB_ORIGIN ?? "http://localhost:5173").split(","),
    methods: ["GET", "POST", "OPTIONS"]
  });

  const ingestToken = options.ingestToken ?? process.env.INGEST_TOKEN ?? "";

  app.get("/health", async () => ({
    status: "ok",
    service: "institution-api",
    phase: 1,
    mode: ingestToken ? "read-only+ingest" : "read-only",
    ingestion: ingestToken ? "token" : "disabled"
  }));

  app.get("/institutions", async () => {
    const items = await repository.list();
    return { items, count: items.length };
  });

  app.get<{ Params: { id: string } }>("/institutions/:id", async (request, reply) => {
    const { id } = request.params;
    if (!UUID.test(id)) {
      return problem(reply, 400, "Invalid institution id", "The id must be a UUID.");
    }

    const record = await repository.get(id);
    if (!record) {
      return problem(reply, 404, "Institution not found", "No institution with that id is registered.");
    }
    return record;
  });

  app.get("/ingestions", async (request, reply) => {
    if (!authorized(request, reply, ingestToken)) {
      return;
    }
    const items = await repository.listIngestions();
    return { items, count: items.length };
  });

  app.post<{ Body: IngestBody; Querystring: { dry_run?: string } }>(
    "/institutions",
    async (request, reply) => {
      if (!authorized(request, reply, ingestToken)) {
        return;
      }

      const body = request.body;
      if (!body || typeof body !== "object" || !body.institution || !body.provenance) {
        return problem(
          reply,
          422,
          "Invalid ingestion payload",
          "A payload must contain institution and provenance objects."
        );
      }

      if (!validateInstitution(body.institution)) {
        return problem(reply, 422, "Institution failed contract validation", "The institution does not match institution.v1.", {
          errors: validationErrors(validateInstitution)
        });
      }

      if (!validateProvenance(body.provenance)) {
        return problem(reply, 422, "Provenance failed validation", "Source, retrieval time and method are required.", {
          errors: validationErrors(validateProvenance)
        });
      }

      if (body.institution.verified && body.provenance.method !== "official_response") {
        return problem(
          reply,
          422,
          "Unverified source cannot verify an institution",
          "A verified institution requires provenance.method = official_response."
        );
      }

      const existing = await repository.get(body.institution.id);
      if (existing) {
        return problem(reply, 409, "Institution already exists", "Ingestion does not overwrite an existing record.");
      }

      const dryRun = body.dry_run === true || request.query.dry_run === "true";
      if (dryRun) {
        return reply.send({ valid: true, duplicate: false, would_ingest: true });
      }

      const added = await repository.add(body.institution);
      if (!added) {
        return problem(reply, 409, "Institution already exists", "A concurrent ingestion added the record.");
      }

      const entry: IngestionRecord = {
        id: randomUUID(),
        institution_id: body.institution.id,
        at: new Date().toISOString(),
        actor: request.headers["x-actor"]?.toString() ?? "unknown",
        source: body.provenance.source,
        ...(body.provenance.source_uri ? { source_uri: body.provenance.source_uri } : {}),
        method: body.provenance.method,
        outcome: "ingested"
      };
      await repository.recordIngestion(entry);

      return reply.code(201).send({ institution: body.institution, ingestion: entry });
    }
  );

  return app;
}
