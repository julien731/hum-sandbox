import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds up notes in different units, in grams", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 250, unit: "g" },
  ];
  assert.equal(total(notes), 1250);
});

test("totals no notes as zero", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know, naming the unit", () => {
  const notes = [
    { amount: 250, unit: "g" },
    { amount: 1, unit: "cup" },
  ];
  assert.throws(() => total(notes), /Unknown unit: cup/);
});

test("refuses a note whose unit is the name of a built-in object property", () => {
  for (const unit of ["constructor", "toString", "__proto__"]) {
    assert.throws(() => total([{ amount: 1, unit }]), { message: `Unknown unit: ${unit}` });
  }
});
