import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds up notes in grams and kilograms", () => {
  assert.equal(total([{ amount: 1, unit: "kg" }, { amount: 250, unit: "g" }]), 1250);
});

test("totals no notes as 0", () => {
  assert.equal(total([]), 0);
});

test("names the unit it doesn't know", () => {
  assert.throws(() => total([{ amount: 1, unit: "cup" }]), /Unknown unit: cup/);
});
