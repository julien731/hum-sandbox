import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds the notes of an ingredient up in grams", () => {
  assert.equal(total([{ amount: 1, unit: "kg" }, { amount: 250, unit: "g" }]), 1250);
});

test("adds up to nothing when there are no notes", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know", () => {
  assert.throws(() => total([{ amount: 1, unit: "cup" }]), /Unknown unit: cup/);
});
