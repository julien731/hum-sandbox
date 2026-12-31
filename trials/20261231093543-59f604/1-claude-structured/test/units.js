import assert from "node:assert/strict";
import { test } from "node:test";
import { toGrams } from "../src/units.js";

test("keeps grams as they are", () => {
  assert.equal(toGrams(250, "g"), 250);
});

test("turns kilograms into grams", () => {
  assert.equal(toGrams(1.5, "kg"), 1500);
});

test("refuses a unit it doesn't know", () => {
  assert.throws(() => toGrams(1, "cup"), /Unknown unit: cup/);
});

test("refuses a unit named like a property every object inherits", () => {
  assert.throws(() => toGrams(1, "constructor"), /Unknown unit: constructor/);
});
