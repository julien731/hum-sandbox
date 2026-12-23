import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds up notes in grams", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 250, unit: "g" },
  ];
  assert.equal(total(notes), 1250);
});

test("totals no notes as 0", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know and names the unit", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 2, unit: "cup" },
  ];
  assert.throws(() => total(notes), /Unknown unit: cup/);
  // A name every object inherits is no more a unit than any other.
  assert.throws(() => total([{ amount: 1, unit: "toString" }]), /Unknown unit: toString/);
});
