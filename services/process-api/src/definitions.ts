import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  DEFINITIONS,
  type ProcessDefinition,
  type ProcessStep
} from "@polisos/process-definitions";

export { DEFINITIONS, type ProcessDefinition, type ProcessStep };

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

for (const definition of DEFINITIONS) {
  if (!validate(definition)) {
    throw new Error(
      `Process definition ${definition.id} failed the v1 contract: ${JSON.stringify(validate.errors)}`
    );
  }
}
