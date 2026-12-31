import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds the weights of notes in different units", () => {
  assert.equal(total([{ amount: 1, unit: "kg" }, { amount: 250, unit: "g" }]), 1250);
});

test("sums to zero with no notes", () => {
  assert.equal(total([]), 0);
});

test("refuses a unit it doesn't know", () => {
  assert.throws(() => total([{ amount: 1, unit: "cup" }]), /Unknown unit: cup/);
});
