import { buildServer } from "./server.js";
import { InMemoryInstitutionRepository } from "./registry.js";
import { createPrismaRepository } from "./prisma.js";

const port = Number(process.env.PORT ?? 3003);
const host = process.env.HOST ?? "127.0.0.1";
const persistence = process.env.PERSISTENCE ?? "memory";
const repository =
  persistence === "prisma"
    ? await createPrismaRepository()
    : new InMemoryInstitutionRepository();
const app = buildServer(repository);

try {
  await app.listen({ port, host });
  console.log(`institution-api listening on http://${host}:${port} (persistence: ${persistence})`);
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
