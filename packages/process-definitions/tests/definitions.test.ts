import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFINITIONS,
  PROBLEM_TRANSITIONS,
  PROJECT_TRANSITIONS,
  canTransition
} from "../src/index.js";

test("problem transitions are closed over known states", () => {
  const states = Object.keys(PROBLEM_TRANSITIONS);
  for (const [from, targets] of Object.entries(PROBLEM_TRANSITIONS)) {
    for (const to of targets) {
      assert.ok(states.includes(to), `${from} -> ${to} targets an unknown state`);
    }
  }
});

test("project transitions are closed over known states", () => {
  const states = Object.keys(PROJECT_TRANSITIONS);
  for (const [from, targets] of Object.entries(PROJECT_TRANSITIONS)) {
    for (const to of targets) {
      assert.ok(states.includes(to), `${from} -> ${to} targets an unknown state`);
    }
  }
});

test("terminal states cannot transition further", () => {
  assert.equal(canTransition(PROBLEM_TRANSITIONS, "CLOSED", "TRIAGE"), false);
  assert.equal(canTransition(PROJECT_TRANSITIONS, "COMPLETED", "ACTIVE"), false);
});

test("definitions carry appeal steps when appeals are available", () => {
  assert.equal(DEFINITIONS.length, 2);
  for (const definition of DEFINITIONS) {
    if (definition.appeal_available) {
      assert.ok(definition.steps.some((step) => step.kind === "appeal"));
    }
  }
});
