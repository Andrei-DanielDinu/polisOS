import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { InstitutionRecord, InstitutionRepository } from "./registry.js";

const fixturePath = fileURLToPath(
  new URL("../fixtures/placeholder-institutions.json", import.meta.url)
);

export function loadPlaceholderInstitutions(): InstitutionRecord[] {
  return JSON.parse(readFileSync(fixturePath, "utf8")) as InstitutionRecord[];
}

export async function seedPlaceholder(repository: InstitutionRepository): Promise<number> {
  if (process.env.ALLOW_SYNTHETIC_SEED !== "1") {
    throw new Error("Refusing to seed synthetic data: set ALLOW_SYNTHETIC_SEED=1 explicitly.");
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to seed synthetic data in production.");
  }

  let added = 0;
  for (const institution of loadPlaceholderInstitutions()) {
    if (!(await repository.add(institution))) {
      continue;
    }
    added += 1;
    await repository.recordIngestion({
      id: randomUUID(),
      institution_id: institution.id,
      at: new Date().toISOString(),
      actor: "placeholder-seed",
      source: "SYNTHETIC FIXTURE — Comuna-model Alba-00",
      method: "manual_entry",
      outcome: "ingested"
    });
  }
  return added;
}
