import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds up notes in different units, in grams", () => {
  assert.equal(
    total([
      { amount: 1, unit: "kg" },
      { amount: 250, unit: "g" },
    ]),
    1250,
  );
});

test("totals no notes as zero", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know, and names the unit", () => {
  assert.throws(
    () =>
      total([
        { amount: 1, unit: "kg" },
        { amount: 2, unit: "cup" },
      ]),
    /Unknown unit: cup/,
  );
});
