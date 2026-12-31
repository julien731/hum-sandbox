import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds the notes of an ingredient up in grams", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 250, unit: "g" },
  ];
  assert.equal(total(notes), 1250);
});

test("returns zero for no notes", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know", () => {
  const notes = [{ amount: 2, unit: "cup" }];
  assert.throws(() => total(notes), /Unknown unit: cup/);
});
