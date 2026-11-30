import { createRequire } from "node:module";
import { PrismaInstitutionRepository, type PrismaLike } from "./repository-prisma.js";

export async function createPrismaRepository(): Promise<PrismaInstitutionRepository> {
  const require = createRequire(import.meta.url);
  let PrismaClient: new () => unknown;
  try {
    ({ PrismaClient } = require("./generated/prisma/index.js") as { PrismaClient: new () => unknown });
  } catch {
    throw new Error(
      "Prisma client not generated. Run `npm run db:generate --workspace=@polisos/institution-api` first."
    );
  }

  const client = new PrismaClient() as PrismaLike;
  return new PrismaInstitutionRepository(client);
}
