export type InstitutionRecord = {
  id: string;
  organisation_id: string;
  name: string;
  mandate: {
    source: string;
    source_uri?: string;
    scope: string;
    valid_from: string;
    valid_to?: string;
    responsible_body: string;
  };
  verified: boolean;
  verified_at?: string;
  created_at: string;
  updated_at?: string;
};

export type IngestionRecord = {
  id: string;
  institution_id: string;
  at: string;
  actor: string;
  source: string;
  source_uri?: string;
  method: string;
  outcome: "ingested";
};

export interface InstitutionRepository {
  list(): Promise<InstitutionRecord[]>;
  get(id: string): Promise<InstitutionRecord | undefined>;
  add(record: InstitutionRecord): Promise<boolean>;
  recordIngestion(entry: IngestionRecord): Promise<void>;
  listIngestions(): Promise<IngestionRecord[]>;
}

/**
 * In-memory repository. Production starts empty on purpose: no institution
 * record may be invented. Ingestion is explicit, attributed and audited.
 */
export class InMemoryInstitutionRepository implements InstitutionRepository {
  private readonly records: InstitutionRecord[];
  private readonly ingestions: IngestionRecord[] = [];

  constructor(records: InstitutionRecord[] = []) {
    this.records = records.map((record) => structuredClone(record));
  }

  async list(): Promise<InstitutionRecord[]> {
    return this.records.map((record) => structuredClone(record));
  }

  async get(id: string): Promise<InstitutionRecord | undefined> {
    const record = this.records.find((item) => item.id === id);
    return record ? structuredClone(record) : undefined;
  }

  async add(record: InstitutionRecord): Promise<boolean> {
    if (this.records.some((item) => item.id === record.id)) {
      return false;
    }
    this.records.push(structuredClone(record));
    return true;
  }

  async recordIngestion(entry: IngestionRecord): Promise<void> {
    this.ingestions.push(structuredClone(entry));
  }

  async listIngestions(): Promise<IngestionRecord[]> {
    return this.ingestions.map((entry) => structuredClone(entry));
  }
}
