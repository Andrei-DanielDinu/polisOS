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

export interface InstitutionRepository {
  list(): Promise<InstitutionRecord[]>;
  get(id: string): Promise<InstitutionRecord | undefined>;
}

/**
 * Read-only in-memory repository. Production starts empty on purpose:
 * no institution record may be invented. Ingestion is a later package.
 */
export class InMemoryInstitutionRepository implements InstitutionRepository {
  private readonly records: InstitutionRecord[];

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
}
