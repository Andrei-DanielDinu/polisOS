import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020") as new (options?: object) => {
  compile(schema: unknown): ((data: unknown) => boolean) & { errors?: unknown };
};
const addFormats = require("ajv-formats") as (ajv: unknown) => void;

const schema = JSON.parse(
  readFileSync(
    fileURLToPath(
      new URL("../../../packages/contracts/ontology/process.v1.schema.json", import.meta.url)
    ),
    "utf8"
  )
);
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

export type ProcessStep = {
  id: string;
  name: string;
  order: number;
  kind: "submission" | "review" | "approval" | "appeal" | "notification" | "other";
  responsible_role: string;
  sla_days?: number;
};

export type ProcessDefinition = {
  id: string;
  name: string;
  owner_organisation_id: string;
  version: number;
  status: "draft" | "active" | "retired";
  legal_basis?: string;
  appeal_available: boolean;
  steps: ProcessStep[];
  created_at: string;
};

const OWNER = "00000000-0000-4000-8000-000000000001"; // synthetic primărie fixture

export const DEFINITIONS: ProcessDefinition[] = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    name: "Problem intake and review",
    owner_organisation_id: OWNER,
    version: 1,
    status: "active",
    appeal_available: true,
    created_at: "2026-11-30T12:00:00Z",
    steps: [
      {
        id: "00000000-0000-4000-8000-000000000201",
        name: "Submit problem",
        order: 1,
        kind: "submission",
        responsible_role: "reporter",
        sla_days: 0
      },
      {
        id: "00000000-0000-4000-8000-000000000202",
        name: "Triage",
        order: 2,
        kind: "review",
        responsible_role: "triage officer",
        sla_days: 5
      },
      {
        id: "00000000-0000-4000-8000-000000000203",
        name: "Gather evidence",
        order: 3,
        kind: "review",
        responsible_role: "evidence steward",
        sla_days: 15
      },
      {
        id: "00000000-0000-4000-8000-000000000204",
        name: "Public discussion",
        order: 4,
        kind: "review",
        responsible_role: "moderator",
        sla_days: 15
      },
      {
        id: "00000000-0000-4000-8000-000000000205",
        name: "Draft options",
        order: 5,
        kind: "other",
        responsible_role: "working group",
        sla_days: 20
      },
      {
        id: "00000000-0000-4000-8000-000000000206",
        name: "Propose project",
        order: 6,
        kind: "approval",
        responsible_role: "review panel",
        sla_days: 10
      },
      {
        id: "00000000-0000-4000-8000-000000000207",
        name: "Close problem",
        order: 7,
        kind: "approval",
        responsible_role: "workflow owner",
        sla_days: 5
      },
      {
        id: "00000000-0000-4000-8000-000000000208",
        name: "Appeal decision",
        order: 8,
        kind: "appeal",
        responsible_role: "independent reviewer",
        sla_days: 20
      }
    ]
  },
  {
    id: "00000000-0000-4000-8000-000000000102",
    name: "Project proposal and delivery",
    owner_organisation_id: OWNER,
    version: 1,
    status: "active",
    appeal_available: true,
    created_at: "2026-11-30T12:00:00Z",
    steps: [
      {
        id: "00000000-0000-4000-8000-000000000211",
        name: "Propose project",
        order: 1,
        kind: "submission",
        responsible_role: "proponent",
        sla_days: 0
      },
      {
        id: "00000000-0000-4000-8000-000000000212",
        name: "Join project role",
        order: 2,
        kind: "submission",
        responsible_role: "contributor",
        sla_days: 0
      },
      {
        id: "00000000-0000-4000-8000-000000000213",
        name: "Authorize project",
        order: 3,
        kind: "approval",
        responsible_role: "competent authority",
        sla_days: 10
      },
      {
        id: "00000000-0000-4000-8000-000000000214",
        name: "Report milestone",
        order: 4,
        kind: "other",
        responsible_role: "project lead",
        sla_days: 0
      },
      {
        id: "00000000-0000-4000-8000-000000000215",
        name: "Complete or stop project",
        order: 5,
        kind: "approval",
        responsible_role: "project lead",
        sla_days: 5
      },
      {
        id: "00000000-0000-4000-8000-000000000216",
        name: "Appeal project decision",
        order: 6,
        kind: "appeal",
        responsible_role: "independent reviewer",
        sla_days: 20
      }
    ]
  }
];

for (const definition of DEFINITIONS) {
  if (!validate(definition)) {
    throw new Error(
      `Process definition ${definition.id} failed the v1 contract: ${JSON.stringify(validate.errors)}`
    );
  }
}
