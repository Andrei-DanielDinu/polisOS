import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import { InMemoryInstitutionRepository, type InstitutionRepository } from "./registry.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function buildServer(
  repository: InstitutionRepository = new InMemoryInstitutionRepository()
): FastifyInstance {
  const app = Fastify({
    logger: false,
    bodyLimit: 32 * 1024
  });

  void app.register(cors, {
    origin: (process.env.WEB_ORIGIN ?? "http://localhost:5173").split(","),
    methods: ["GET", "OPTIONS"]
  });

  app.get("/health", async () => ({
    status: "ok",
    service: "institution-api",
    phase: 1,
    mode: "read-only"
  }));

  app.get("/institutions", async () => {
    const items = await repository.list();
    return { items, count: items.length };
  });

  app.get<{ Params: { id: string } }>("/institutions/:id", async (request, reply) => {
    const { id } = request.params;
    if (!UUID.test(id)) {
      return reply
        .code(400)
        .type("application/problem+json")
        .send({
          type: "about:blank",
          title: "Invalid institution id",
          status: 400,
          detail: "The id must be a UUID."
        });
    }

    const record = await repository.get(id);
    if (!record) {
      return reply
        .code(404)
        .type("application/problem+json")
        .send({
          type: "about:blank",
          title: "Institution not found",
          status: 404,
          detail: "No institution with that id is registered."
        });
    }
    return record;
  });

  return app;
}
