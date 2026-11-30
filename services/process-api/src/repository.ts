import { DEFINITIONS, type ProcessDefinition } from "./definitions.js";

export interface ProcessRepository {
  listLatest(): Promise<ProcessDefinition[]>;
  get(id: string, version?: number): Promise<ProcessDefinition | undefined>;
  versions(id: string): Promise<ProcessDefinition[]>;
}

export class InMemoryProcessRepository implements ProcessRepository {
  private readonly definitions: ProcessDefinition[];

  constructor(definitions: ProcessDefinition[] = DEFINITIONS) {
    this.definitions = definitions.map((definition) => structuredClone(definition));
  }

  async listLatest(): Promise<ProcessDefinition[]> {
    const latest = new Map<string, ProcessDefinition>();
    for (const definition of this.definitions) {
      const current = latest.get(definition.id);
      if (!current || definition.version > current.version) {
        latest.set(definition.id, definition);
      }
    }
    return [...latest.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((definition) => structuredClone(definition));
  }

  async get(id: string, version?: number): Promise<ProcessDefinition | undefined> {
    const matches = this.definitions.filter((definition) => definition.id === id);
    if (matches.length === 0) {
      return undefined;
    }
    const chosen = version
      ? matches.find((definition) => definition.version === version)
      : matches.reduce((latest, definition) =>
          definition.version > latest.version ? definition : latest
        );
    return chosen ? structuredClone(chosen) : undefined;
  }

  async versions(id: string): Promise<ProcessDefinition[]> {
    return this.definitions
      .filter((definition) => definition.id === id)
      .sort((a, b) => b.version - a.version)
      .map((definition) => structuredClone(definition));
  }
}
