import Fastify, { type FastifyInstance, type FastifyReply } from "fastify";
import cors from "@fastify/cors";
import { InMemoryProcessRepository, type ProcessRepository } from "./repository.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function problem(reply: FastifyReply, status: number, title: string, detail: string) {
  return reply
    .code(status)
    .type("application/problem+json")
    .send({ type: "about:blank", title, status, detail });
}

export function buildServer(
  repository: ProcessRepository = new InMemoryProcessRepository()
): FastifyInstance {
  const app = Fastify({ logger: false, bodyLimit: 32 * 1024 });

  void app.register(cors, {
    origin: (process.env.WEB_ORIGIN ?? "http://localhost:5173").split(","),
    methods: ["GET", "OPTIONS"]
  });

  app.get("/health", async () => ({
    status: "ok",
    service: "process-api",
    phase: 2,
    mode: "read-only-definitions"
  }));

  app.get("/processes", async () => {
    const items = await repository.listLatest();
    return { items, count: items.length };
  });

  app.get<{ Params: { id: string }; Querystring: { version?: string } }>(
    "/processes/:id",
    async (request, reply) => {
      const { id } = request.params;
      if (!UUID.test(id)) {
        return problem(reply, 400, "Invalid process id", "The id must be a UUID.");
      }

      let version: number | undefined;
      if (request.query.version !== undefined) {
        version = Number(request.query.version);
        if (!Number.isInteger(version) || version < 1) {
          return problem(reply, 400, "Invalid version", "Version must be a positive integer.");
        }
      }

      const definition = await repository.get(id, version);
      if (!definition) {
        return problem(reply, 404, "Process not found", "No process matches that id and version.");
      }
      return definition;
    }
  );

  app.get<{ Params: { id: string } }>("/processes/:id/versions", async (request, reply) => {
    const { id } = request.params;
    if (!UUID.test(id)) {
      return problem(reply, 400, "Invalid process id", "The id must be a UUID.");
    }
    const items = await repository.versions(id);
    if (items.length === 0) {
      return problem(reply, 404, "Process not found", "No versions exist for that process id.");
    }
    return { items, count: items.length };
  });

  return app;
}
