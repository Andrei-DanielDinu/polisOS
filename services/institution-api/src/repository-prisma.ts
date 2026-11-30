import type {
  IngestionRecord,
  InstitutionRecord,
  InstitutionRepository
} from "./registry.js";

export type PrismaInstitutionRow = {
  id: string;
  organisationId: string;
  name: string;
  mandateSource: string;
  mandateSourceUri: string | null;
  mandateScope: string;
  mandateValidFrom: Date;
  mandateValidTo: Date | null;
  responsibleBody: string;
  verified: boolean;
  verifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PrismaIngestionRow = {
  id: string;
  institutionId: string;
  at: Date;
  actor: string;
  source: string;
  sourceUri: string | null;
  method: string;
  outcome: string;
};

export type PrismaLike = {
  institution: {
    findMany(args?: unknown): Promise<PrismaInstitutionRow[]>;
    findUnique(args: { where: { id: string } }): Promise<PrismaInstitutionRow | null>;
    create(args: { data: Record<string, unknown> }): Promise<PrismaInstitutionRow>;
  };
  ingestion: {
    create(args: { data: Record<string, unknown> }): Promise<PrismaIngestionRow>;
    findMany(args?: unknown): Promise<PrismaIngestionRow[]>;
  };
};

function dateOnly(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function toRecord(row: PrismaInstitutionRow): InstitutionRecord {
  return {
    id: row.id,
    organisation_id: row.organisationId,
    name: row.name,
    mandate: {
      source: row.mandateSource,
      ...(row.mandateSourceUri ? { source_uri: row.mandateSourceUri } : {}),
      scope: row.mandateScope,
      valid_from: dateOnly(row.mandateValidFrom),
      ...(row.mandateValidTo ? { valid_to: dateOnly(row.mandateValidTo) } : {}),
      responsible_body: row.responsibleBody
    },
    verified: row.verified,
    ...(row.verifiedAt ? { verified_at: row.verifiedAt.toISOString() } : {}),
    created_at: row.createdAt.toISOString(),
    updated_at: row.updatedAt.toISOString()
  };
}

function toIngestion(row: PrismaIngestionRow): IngestionRecord {
  return {
    id: row.id,
    institution_id: row.institutionId,
    at: row.at.toISOString(),
    actor: row.actor,
    source: row.source,
    ...(row.sourceUri ? { source_uri: row.sourceUri } : {}),
    method: row.method,
    outcome: "ingested"
  };
}

export class PrismaInstitutionRepository implements InstitutionRepository {
  constructor(private readonly client: PrismaLike) {}

  async list(): Promise<InstitutionRecord[]> {
    const rows = await this.client.institution.findMany({
      orderBy: { createdAt: "asc" }
    });
    return rows.map(toRecord);
  }

  async get(id: string): Promise<InstitutionRecord | undefined> {
    const row = await this.client.institution.findUnique({ where: { id } });
    return row ? toRecord(row) : undefined;
  }

  async add(record: InstitutionRecord): Promise<boolean> {
    try {
      await this.client.institution.create({
        data: {
          id: record.id,
          organisationId: record.organisation_id,
          name: record.name,
          mandateSource: record.mandate.source,
          mandateSourceUri: record.mandate.source_uri ?? null,
          mandateScope: record.mandate.scope,
          mandateValidFrom: new Date(record.mandate.valid_from),
          mandateValidTo: record.mandate.valid_to ? new Date(record.mandate.valid_to) : null,
          responsibleBody: record.mandate.responsible_body,
          verified: record.verified,
          verifiedAt: record.verified_at ? new Date(record.verified_at) : null
        }
      });
      return true;
    } catch (error) {
      if ((error as { code?: string }).code === "P2002") {
        return false;
      }
      throw error;
    }
  }

  async recordIngestion(entry: IngestionRecord): Promise<void> {
    await this.client.ingestion.create({
      data: {
        id: entry.id,
        institutionId: entry.institution_id,
        at: new Date(entry.at),
        actor: entry.actor,
        source: entry.source,
        sourceUri: entry.source_uri ?? null,
        method: entry.method,
        outcome: entry.outcome
      }
    });
  }

  async listIngestions(): Promise<IngestionRecord[]> {
    const rows = await this.client.ingestion.findMany({
      orderBy: { at: "asc" }
    });
    return rows.map(toIngestion);
  }
}
